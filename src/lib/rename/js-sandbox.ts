import { SANDBOX_WORKER_SOURCE } from "@/lib/rename/js-sandbox-worker-source";
import type { CustomJsOptions } from "@/lib/rename/types";

type SandboxResult = {
	success: boolean;
	result: string;
	error?: string;
};

const activePreviews = new Set<() => void>();
const SANDBOX_WORKER_VERSION = "scope-value-v2";
const SANDBOX_WORKER_URL = `/js-sandbox-worker.js?v=${SANDBOX_WORKER_VERSION}`;

type WorkerHandle = {
	worker: Worker;
	objectUrl?: string;
};

function createSandboxWorker(): WorkerHandle {
	if (
		typeof Blob !== "undefined" &&
		typeof URL !== "undefined" &&
		typeof URL.createObjectURL === "function"
	) {
		const objectUrl = URL.createObjectURL(
			new Blob([SANDBOX_WORKER_SOURCE], { type: "text/javascript" }),
		);
		try {
			return { worker: new Worker(objectUrl), objectUrl };
		} catch {
			URL.revokeObjectURL(objectUrl);
		}
	}

	return { worker: new Worker(SANDBOX_WORKER_URL) };
}

// One worker per script within a preview. A timeout or error retires that worker.
export function createPreviewSandbox(signal?: AbortSignal) {
	const workers = new Map<string, WorkerHandle>();
	let cancelPending: (() => void) | undefined;

	function retire(code: string) {
		const handle = workers.get(code);
		if (!handle) return;
		handle.worker.terminate();
		if (handle.objectUrl) URL.revokeObjectURL(handle.objectUrl);
		workers.delete(code);
	}

	function dispose() {
		cancelPending?.();
		for (const code of workers.keys()) retire(code);
		activePreviews.delete(dispose);
		signal?.removeEventListener("abort", dispose);
	}

	async function run(
		code: string,
		options: CustomJsOptions,
		timeout = 1000,
	): Promise<SandboxResult> {
		if (typeof Worker === "undefined")
			return { success: false, result: options.value, error: "Sandbox worker is not available" };
		try {
			let handle = workers.get(code);
			if (!handle) {
				handle = createSandboxWorker();
				workers.set(code, handle);
			}
			const { worker } = handle;
			return await new Promise<SandboxResult>((resolve) => {
				function fail(error: string) {
					retire(code);
					finish({ success: false, result: options.value, error });
				}
				function finish(result: SandboxResult) {
					clearTimeout(timer);
					worker.onmessage = null;
					worker.onerror = null;
					cancelPending = undefined;
					resolve(result);
				}
				const timer = setTimeout(() => fail("Execution timeout"), timeout);
				cancelPending = () => fail("Cancelled");
				worker.onmessage = (e) => finish(e.data);
				worker.onerror = (e) => fail(e.message || "Worker error");
				try {
					worker.postMessage({ code, options });
				} catch (error) {
					fail(String(error));
				}
			});
		} catch (error) {
			return { success: false, result: options.value, error: String(error) };
		}
	}

	activePreviews.add(dispose);
	signal?.addEventListener("abort", dispose, { once: true });
	return { run, dispose };
}

export async function executeSandboxedRename(
	code: string,
	options: Omit<CustomJsOptions, "value"> & { value?: string },
	timeout = 1000,
) {
	const sandbox = createPreviewSandbox();
	try {
		return await sandbox.run(code, { ...options, value: options.value ?? options.name }, timeout);
	} finally {
		sandbox.dispose();
	}
}

export async function executeSandboxedJs(
	code: string,
	name: string,
	ext: string,
	index: number,
	timeout = 1000,
): Promise<SandboxResult> {
	return executeSandboxedRename(
		code,
		{
			name,
			ext: ext.startsWith(".") ? ext.slice(1) : ext,
			fullName: ext ? `${name}${ext}` : name,
			index,
		},
		timeout,
	);
}

// Validate code syntax without executing
export function validateJsCode(code: string): { valid: boolean; error?: string } {
	try {
		checkJsSyntax(code);
		return { valid: true };
	} catch (e) {
		return { valid: false, error: e instanceof Error ? e.message : String(e) };
	}
}

export function checkJsSyntax(code: string) {
	new Function("options", 'return (() => { "use strict";\n' + code + "\n})();");
}

export function terminateSandbox(): void {
	for (const dispose of activePreviews) dispose();
}
