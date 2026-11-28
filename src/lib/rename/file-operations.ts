import type { FileEntry } from "./types";

export function splitFilename(name: string) {
	const dot = name.lastIndexOf(".");
	return dot > 0
		? { baseName: name.slice(0, dot), extension: name.slice(dot) }
		: { baseName: name, extension: "" };
}

export function directory(file: FileEntry) {
	const path = file.relativePath ?? "";
	return path.slice(0, Math.max(0, path.lastIndexOf("/")));
}

export function pathKey(dir: string | undefined, name: string) {
	return ((dir || "") + "/" + name).normalize("NFC").toLowerCase();
}

type WritableHandle = FileSystemFileHandle & { move: (name: string) => Promise<void> };
export function canMove(handle?: FileSystemFileHandle): handle is WritableHandle {
	return typeof (handle as Partial<WritableHandle> | undefined)?.move === "function";
}

export function renamedFile(file: FileEntry, name: string): FileEntry {
	const path = file.relativePath;
	return {
		...file,
		name,
		...splitFilename(name),
		scrapedBaseName: undefined,
		relativePath: path && path.slice(0, path.lastIndexOf("/") + 1) + name,
	};
}

export async function moveFile(file: FileEntry, name: string) {
	if (!canMove(file.handle)) throw new Error("File cannot be renamed directly");
	if (file.parentHandle) {
		let destination: FileSystemFileHandle | undefined;
		try {
			destination = await file.parentHandle.getFileHandle(name);
		} catch (error) {
			if ((error as DOMException).name !== "NotFoundError") throw error;
		}
		if (destination && !(await file.handle.isSameEntry(destination)))
			throw new Error("Destination already exists");
	}
	await file.handle.move(name);
}

export function entryKey(file: FileEntry, name = file.name) {
	return pathKey(directory(file), name);
}
