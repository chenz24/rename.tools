import type { LandingPageDefinition } from "./types";

export const renamePdfLanding: LandingPageDefinition = {
	slug: "rename-pdf",
	recipeIds: [
		"pdf-scan-sequence",
		"pdf-invoice-prefix",
		"spaces-to-underscores",
		"regex-date",
	] as const,
	sampleFiles: {
		"spaces-to-underscores": [
			"Quarterly Report 2026.pdf",
			"Tax Return  2026.pdf",
			"Signed Contract v2.pdf",
			"Client Proposal.pdf",
		],
		"regex-date": [
			"2026-05-22 invoice client-a.pdf",
			"2026-05-18 receipt hotel.pdf",
			"2026-05-10 contract renewal.pdf",
			"summary.pdf",
		],
	},
	content: {
		en: {
			seoTitle: "How to Rename a PDF (Single & Batch, Zero Uploads) — Rename.Tools",
			seoDescription:
				"Learn how to rename a PDF on Windows, Mac, or phone, or batch rename PDF invoices, scans, and contracts locally in your browser with zero uploads and live preview.",
			breadcrumbLabel: "Rename PDF",
			badge: "100% Local PDF Renamer · Zero Uploads",
			h1: "How to Rename a PDF",
			heroLead:
				"Rename a single PDF in seconds or batch rename dozens of scanned documents, invoices, and contracts directly in your browser. Your PDF files never leave your device.",
			heroPills: ["No Cloud Uploads", "Keeps .pdf Intact", "Batch Scans & Invoices"],
			primaryCta: "Open PDF Renamer",
			secondaryCta: "Quick Single-PDF Steps",
			browserNote:
				"Direct local renaming works in desktop Chrome and Edge. Safari and Firefox can preview rules and export a ready-to-run rename script.",
			quickSectionBadge: "Single File Quick Answer",
			quickSectionTitle: "How to rename a single PDF file on any device",
			quickSectionDesc:
				"If you only need to change one PDF filename, use your operating system first—make sure the PDF is closed in Adobe Acrobat or Preview if Windows reports the file is in use.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "Fastest built-in shortcut in File Explorer without opening the PDF.",
					steps: [
						"Open File Explorer and click the PDF file once to select it.",
						"Press F2 (or right-click and choose Rename).",
						"Type the new name without removing .pdf and press Enter.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Rename any PDF directly in Finder, or from the title bar inside Preview.",
					steps: [
						"Select the PDF in Finder and press the Return key.",
						"Type the new filename—macOS keeps the .pdf extension highlighted safely outside the selection.",
						"Press Return again to save, or click the document title in Preview to rename while reading.",
					],
				},
				{
					platform: "iPhone, iPad & Android",
					shortcut: "Long press",
					summary: "Change PDF names inside Apple Files or Google Drive / Files by Google.",
					steps: [
						"Open the Files app (iOS/iPadOS) or Files by Google (Android) and locate the PDF.",
						"Press and hold the PDF thumbnail (or tap the three-dot menu).",
						"Tap Rename, enter the new document name, and confirm Done.",
					],
				},
			],
			benefitsBadge: "Why Rename PDFs Locally",
			benefitsTitle: "Built for private invoices, contracts, and scanned PDFs",
			benefitsDesc:
				"Cloud PDF tools force you to upload tax returns, bank statements, and legal agreements to remote servers just to change filenames. Rename.Tools processes everything inside your browser.",
			benefits: [
				{
					icon: "shield",
					title: "Zero Uploads for Sensitive PDFs",
					desc: "Contracts, pay stubs, medical records, and tax receipts stay 100% on your machine. Nothing is uploaded, stored, or re-packaged into ZIP archives.",
				},
				{
					icon: "eye",
					title: "Live Diff & Conflict Check",
					desc: "See every before-and-after PDF name side by side before touching disk. Duplicate target names and invalid filesystem characters are flagged automatically.",
				},
				{
					icon: "layers",
					title: "Protect the .pdf Extension",
					desc: "Rules default to Name scope, so prefixes, suffixes, regex, and numbering only edit the filename stem and never accidentally break the .pdf extension.",
				},
				{
					icon: "undo",
					title: "Instant Undo Safety",
					desc: "If a batch of 150 invoices didn't turn out as planned, revert the entire folder in one click or export a reverse undo script before applying.",
				},
				{
					icon: "terminal",
					title: "Works on Safari & Firefox Too",
					desc: "On browsers without direct folder write access, test your PDF naming rules safely and export a clean Bash or PowerShell script to run locally.",
				},
				{
					icon: "sparkles",
					title: "No File Count or Size Caps",
					desc: "Because only filenames are renamed on disk rather than uploading gigabytes of scanned pages, renaming 500 large PDFs takes a fraction of a second.",
				},
			],
			workflowsBadge: "Practical PDF Workflows",
			workflowsTitle: "How to batch rename PDF files cleanly",
			workflowsDesc:
				"Once you have more than a handful of scans, receipts, or client deliverables, manual F2 renaming becomes slow and error-prone. Use these four repeatable rule chains instead.",
			workflows: [
				{
					title: "Rename scanned PDF batches with dates and padded numbers",
					body: [
						"Office scanners and mobile scan apps usually save files as Scan_0001.pdf, Scan_0002.pdf, or cryptic timestamps. When you need to archive a month of receipts or paper forms, replace the generic stem with a consistent date, category label, and zero-padded sequence.",
						"Zero padding (001, 002, 010) ensures your PDFs sort in true numerical order across Windows, macOS, cloud drives, and accounting portals instead of placing 10 before 2.",
					],
					steps: [
						"Open Rename.Tools and select your folder of scanned PDFs (or test with sample names first).",
						"Keep Scope set to Name so .pdf stays untouched.",
						"Add a Sequence rule with a template such as 2026-11_invoice_{n}, Start value 1, and Zero padding 3.",
						"Verify every row in the live preview, then click Apply Rename.",
					],
					examples: [
						{
							before: "Scan_0001.pdf",
							after: "2026-11_invoice_001.pdf",
							note: "Sequence template 2026-11_invoice_{n} with 3-digit zero padding.",
						},
						{
							before: "Scan_0002.pdf",
							after: "2026-11_invoice_002.pdf",
							note: "Renaming only updates the filename—PDF page contents and annotations are never altered.",
						},
					],
				},
				{
					title: "Add client prefixes and status tags to invoices and contracts",
					body: [
						"When preparing tax folders, legal discovery sets, or client handoffs, you often want to keep the original document title readable while tagging every PDF with a fiscal year, client code, or review status.",
						"Stack two Insert rules—one at the start of the name and one at the end before .pdf—to standardize an entire folder without losing context.",
					],
					steps: [
						"Keep Scope set to Name.",
						"Add an Insert rule at Start with your prefix, such as 2026_ or acme_.",
						"Add a second Insert rule at End with a status suffix such as _signed or _final.",
						"Check the preview for long filenames or duplicate labels before applying.",
					],
					examples: [
						{
							before: "client-contract.pdf",
							after: "2026_client-contract_signed.pdf",
							note: "Two Insert rules: prefix 2026_ at Start, suffix _signed at End.",
						},
						{
							before: "invoice-q4.pdf",
							after: "2026_invoice-q4_signed.pdf",
						},
					],
				},
				{
					title: "Clean spaces, duplicate suffixes, and messy browser downloads",
					body: [
						"PDFs exported from web portals, accounting suites, or email attachments often arrive with extra spaces, brackets, or download counters like Report Final (2).pdf. Spaces and symbols can break URLs, upload portals, and automated archiving scripts.",
						"Combine Find & Replace or Regex Replace to normalize separators to underscores or hyphens and strip unwanted download counters in one pass.",
					],
					examples: [
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "Find & Replace: replace spaces with underscores (_) under Name scope.",
						},
						{
							before: "Tax Return  2026.pdf",
							after: "Tax_Return_2026.pdf",
							note: "Regex Replace: pattern \\s+ → _ with flag g collapses consecutive spaces cleanly.",
						},
					],
				},
				{
					title: "Reorder dates in PDF filenames or export a script on Safari and Firefox",
					body: [
						"If your downloaded statements put the date in the wrong place—such as 2026-05-22 invoice client-a.pdf when your team expects client-a_invoice_2026-05-22.pdf—a Regex capture group rearranges every matching PDF while leaving non-matching files untouched.",
						"Using Safari, Firefox, or a locked-down corporate browser? Preview your PDF list in Sample Test Mode, verify every line, and click Export Script to generate a ready-to-run Bash (.sh) or PowerShell (.ps1) file.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "Regex ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1, then replace spaces with _.",
						},
					],
				},
			],
			relatedBadge: "Keep Exploring",
			relatedTitle: "Related renaming guides & workflows",
			relatedLinks: [
				{
					href: "/rename-files",
					label: "How to Rename Files",
					desc: "Complete guide to renaming single and multiple files across Windows, Mac, and your browser.",
				},
				{
					href: "/",
					label: "Online Batch File Renamer",
					desc: "Explore all 7 composable rule types, EXIF/media tags, and local browser workflows.",
				},
				{
					href: "/guides/add-prefix-suffix-to-filenames",
					label: "Add Prefix & Suffix Guide",
					desc: "Step-by-step recipe for tagging project documents without repeating existing labels.",
				},
				{
					href: "/guides/replace-spaces-in-filenames",
					label: "Replace Spaces in Filenames",
					desc: "Compare literal space replacement with regex whitespace cleanup.",
				},
			],
			ctaTitle: "Rename your PDFs locally in seconds.",
			ctaDesc:
				"No uploads, no sign-up, and no file size limits. Preview every PDF rename before applying it directly on disk or exporting a script.",
			ctaButton: "Open PDF Renamer Workbench",
			ctaSubtext: "100% local · Free & open source · Instant undo",
			faqTitle: "PDF renaming FAQ",
			faqSubtitle:
				"Common questions about renaming PDF files safely without uploading sensitive documents.",
			faqs: [
				{
					q: "Are my PDF files uploaded to a server when I rename them here?",
					a: "No. Rename.Tools runs entirely inside your browser using local browser APIs. Your PDFs, invoices, and contracts are never uploaded to any remote server.",
				},
				{
					q: "Does renaming a PDF change its content or damage the file?",
					a: "No. Renaming only changes the filename on your filesystem and leaves the PDF pages, layout, signatures, and embedded metadata untouched. Keeping Scope set to Name ensures the .pdf extension stays intact.",
				},
				{
					q: "Why won't Windows let me rename a PDF file?",
					a: "Windows locks a PDF while it is open in Adobe Acrobat, Edge, Chrome, or the File Explorer Preview Pane. Close the PDF viewer or disable the Preview Pane, then retry the rename.",
				},
				{
					q: "Can I batch rename hundreds of scanned PDFs at once?",
					a: "Yes. In desktop Chrome, Edge, Brave, or Arc, open a folder of hundreds or thousands of PDFs, stack numbering, prefix, cleanup, or regex rules, verify the live diff preview, and apply all changes in one click.",
				},
				{
					q: "Can Rename.Tools read text inside a PDF to auto-name invoices?",
					a: "Currently Rename.Tools renames PDFs using filename rules, sequences, find & replace, regex, custom JavaScript, and file timestamps—it does not run OCR or read body text inside PDFs. This keeps processing instant and 100% private.",
				},
				{
					q: "How do I rename PDF files on Mac Safari or Firefox?",
					a: "For a single PDF, select it in Finder and press Return. For complex batch rules on Safari or Firefox, preview your names in Rename.Tools and export a Bash (.sh) or PowerShell (.ps1) rename script to run locally in your PDF folder.",
				},
			],
			beforeLabel: "Before",
			afterLabel: "After",
			homeLabel: "Home",
		},
		zh: {
			seoTitle: "如何重命名 PDF（单个改名与在线批量重命名，零上传）— Rename.Tools",
			seoDescription:
				"快速了解如何在 Windows、Mac、手机上重命名 PDF，或在浏览器本地批量重命名 PDF 扫描件、发票与合同。100% 本地处理，零上传，支持实时预览与一键撤销。",
			breadcrumbLabel: "PDF 重命名",
			badge: "100% 本地 PDF 重命名 · 零上传",
			h1: "如何重命名 PDF 文件",
			heroLead:
				"几秒钟搞定单个 PDF 改名，或在浏览器里直接批量重命名几十、上百份扫描件、发票与合同。文件全程留在本地，无需上传云端。",
			heroPills: ["敏感 PDF 零上传", "安全保留 .pdf 扩展名", "扫描件与发票批量整理"],
			primaryCta: "打开 PDF 批量重命名",
			secondaryCta: "查看单个 PDF 改名步骤",
			browserNote:
				"桌面版 Chrome、Edge 等浏览器可直接原地重命名本地 PDF；Safari 与 Firefox 可预览规则并一键导出重命名脚本。",
			quickSectionBadge: "单个文件速查",
			quickSectionTitle: "各设备重命名单个 PDF 的最快方法",
			quickSectionDesc:
				"如果只需要改 1 份 PDF 的文件名，直接用系统自带快捷键最快。注意：在 Windows 上如果 PDF 正被阅读器占用，需先关闭预览再改名。",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "无需打开 PDF，在资源管理器里按 F2 即可改名。",
					steps: [
						"打开文件资源管理器，单击选中目标 PDF 文件。",
						"按键盘 F2（或右键选择「重命名」）。",
						"输入新文件名（保留 .pdf 后缀）后按回车确认。",
					],
				},
				{
					platform: "macOS 访达 (Finder)",
					shortcut: "Return",
					summary: "在访达中按回车改名，或在「预览」App 标题栏直接修改。",
					steps: [
						"在访达中单击选中 PDF 文件，按键盘回车键（Return）。",
						"直接输入新名称，macOS 默认不会误选 .pdf 扩展名。",
						"再次按回车保存；若已在「预览」中打开，点击顶部标题也能改名。",
					],
				},
				{
					platform: "iPhone / iPad / 安卓",
					shortcut: "长按文件",
					summary: "在系统「文件」App 或 WPS / 网盘中长按即可修改名称。",
					steps: [
						"打开「文件」App（iOS/iPadOS）或系统文件管理器（安卓）。",
						"长按该 PDF 文件（或点击右侧「…」菜单）。",
						"选择「重命名」，输入新的文档名称并点击完成。",
					],
				},
			],
			benefitsBadge: "为什么用本地工具改 PDF",
			benefitsTitle: "专为涉密发票、合同与扫描件设计",
			benefitsDesc:
				"很多在线 PDF 网站要求把文件上传到远程服务器，对报税发票、银行流水和保密合同来说风险太高。Rename.Tools 完全在浏览器本地执行。",
			benefits: [
				{
					icon: "shield",
					title: "涉密文档 100% 零上传",
					desc: "合同、工资单、税务发票和扫描证件始终留在你的电脑硬盘上，不上传服务器，也不用重新打包下载 ZIP。",
				},
				{
					icon: "eye",
					title: "实时差异预览与冲突检测",
					desc: "每条规则改动即时高亮对比原名与新名，执行前自动拦截重名覆盖和非法文件名字符。",
				},
				{
					icon: "layers",
					title: "默认保护 .pdf 扩展名",
					desc: "作用域默认锁定在「名称」，无论加前缀、后缀、正则还是编号，都不会误改或破坏 .pdf 后缀。",
				},
				{
					icon: "undo",
					title: "一键撤销与安全回滚",
					desc: "批量改完上百份发票后发现规律想调整，可直接一键撤销还原，也能在执行前导出反向回滚脚本。",
				},
				{
					icon: "terminal",
					title: "支持导出脚本，跨浏览器可用",
					desc: "使用 Safari、Firefox 或受限办公环境时，同样可以在线调试 PDF 命名规则并导出 Bash / PowerShell 脚本本地运行。",
				},
				{
					icon: "sparkles",
					title: "不限数量、不限文件体积",
					desc: "由于只修改本地文件名而不上传几百 MB 的高清扫描件，一次重命名 500 份大体积 PDF 也能瞬间完成。",
				},
			],
			workflowsBadge: "高频 PDF 场景实战",
			workflowsTitle: "如何规范批量重命名 PDF 文件",
			workflowsDesc:
				"当文件夹里有几十份扫描件、报销发票或客户合同时，逐个按 F2 既耗时又容易出错。下面 4 组规则可以直接复用。",
			workflows: [
				{
					title: "给扫描件 PDF 批量统一日期与补零序号",
					body: [
						"扫描仪或手机扫描 App 生成的 PDF 往往叫 Scan_0001.pdf、Scan_0002.pdf 或一串无意义时间戳。按月归档报销单据或纸质合同时，用序号模板一次改成统一的「月份 + 标签 + 补零编号」最省心。",
						"补足三位序号（001、002、010）能保证文件在 Windows、Mac、网盘和财务系统里严格按顺序排列，避免 10 排在 2 前面。",
					],
					steps: [
						"打开 Rename.Tools 工作台，导入你的 PDF 文件夹（或先用示例文件名演练）。",
						"确认作用域保持为「名称」，保护 .pdf 扩展名不变。",
						"添加「序号」规则，模板填写 2026-11_invoice_{n}，起始值设为 1，补零位数选 3。",
						"在右侧实时预览核对每一行无误后，点击「执行重命名」。",
					],
					examples: [
						{
							before: "Scan_0001.pdf",
							after: "2026-11_invoice_001.pdf",
							note: "序号模板 2026-11_invoice_{n}，三位补零。",
						},
						{
							before: "Scan_0002.pdf",
							after: "2026-11_invoice_002.pdf",
							note: "只修改文件名，PDF 页面内容与电子签章完全不会变动。",
						},
					],
				},
				{
					title: "给发票、合同批量加年份前缀和状态后缀",
					body: [
						"整理季度报销、项目交付或法务归档时，既想保留原文档标题，又想统一标明所属年份、客户代号或签署状态。",
						"叠加两条「添加/插入」规则——开头加年份或客户前缀、扩展名前加状态后缀，即可零破坏完成标准化。",
					],
					steps: [
						"保持作用域为「名称」。",
						"添加第一条「添加/插入」规则，位置选「开头」，填入 2026_ 或客户名。",
						"添加第二条「添加/插入」规则，位置选「末尾」，填入 _signed 或 _已审阅。",
						"核对预览确认没有重复前缀或超长文件名，执行应用。",
					],
					examples: [
						{
							before: "client-contract.pdf",
							after: "2026_client-contract_signed.pdf",
							note: "叠加两条插入规则：开头 2026_，扩展名前 _signed。",
						},
						{
							before: "invoice-q4.pdf",
							after: "2026_invoice-q4_signed.pdf",
						},
					],
				},
				{
					title: "批量清理 PDF 文件名里的空格与杂乱符号",
					body: [
						"从邮件附件、财务后台或浏览器下载的 PDF 经常带有多余空格、括号或重复编号（如 Quarterly Report 2026.pdf）。在上传报税平台、网盘同步或脚本处理时，空格很容易引发异常。",
						"用「查找替换」或「正则替换」可以一次将单个或多个连续空格规范成下划线或连字符。",
					],
					examples: [
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "查找替换：查找单个空格并全部替换为 _。",
						},
						{
							before: "Tax Return  2026.pdf",
							after: "Tax_Return_2026.pdf",
							note: "正则替换：模式 \\s+ 替换为 _（标志 g），自动合并连续多个空格。",
						},
					],
				},
				{
					title: "用正则调整 PDF 日期顺序，或导出脚本给 Safari / Firefox",
					body: [
						"如果导出的账单把日期放在最前面（如 2026-05-22 invoice client-a.pdf），而团队规范要求日期放在末尾，用正则捕获组就能批量重排，同时自动跳过不符合格式的文件。",
						"如果当前使用的是 Safari、Firefox 或不允许网页读写本地目录的环境，可以先在示例模式下预览确认，再导出 Bash（.sh）或 PowerShell（.ps1）重命名脚本在本地文件夹执行。",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "正则 ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1，再把空格替换为 _。",
						},
					],
				},
			],
			relatedBadge: "继续了解",
			relatedTitle: "相关重命名工具与指南",
			relatedLinks: [
				{
					href: "/rename-files",
					label: "如何重命名文件",
					desc: "涵盖 Windows、Mac 与浏览器批量改名的完整实用手册。",
				},
				{
					href: "/",
					label: "在线批量文件重命名",
					desc: "了解 7 种可组合规则、EXIF/音频标签与本地隐私处理方案。",
				},
				{
					href: "/guides/add-prefix-suffix-to-filenames",
					label: "批量添加前缀与后缀指南",
					desc: "给项目文档统一加标签并避免重复添加的实操步骤。",
				},
				{
					href: "/guides/replace-spaces-in-filenames",
					label: "批量替换文件名空格",
					desc: "对比普通替换与正则合并连续空白的最佳实践。",
				},
			],
			ctaTitle: "在本地几秒搞定 PDF 批量重命名。",
			ctaDesc: "无需上传、无需注册、不限体积。先看实时差异预览，再直接本地改名或导出脚本。",
			ctaButton: "打开 PDF 重命名工作台",
			ctaSubtext: "100% 本地处理 · 免费开源 · 支持撤销",
			faqTitle: "PDF 重命名常见问题",
			faqSubtitle: "关于本地安全重命名 PDF、文件占用与浏览器兼容性的常见解答。",
			faqs: [
				{
					q: "在这里重命名 PDF 会把文件上传到服务器吗？",
					a: "不会。Rename.Tools 完全在你的浏览器本地运行，合同、发票和扫描件绝不会离开你的设备，也不存在云端存储。",
				},
				{
					q: "修改 PDF 文件名会影响里面的内容或电子签章吗？",
					a: "不会。重命名只修改文件系统中的文件名，不会改动 PDF 正文、排版或签章。只要作用域保持「名称」，.pdf 扩展名也会完整保留。",
				},
				{
					q: "为什么 Windows 提示文件正被占用、无法重命名 PDF？",
					a: "如果该 PDF 正在 Adobe Acrobat、浏览器或资源管理器右侧的「预览窗格」中打开，Windows 会锁定文件。关闭阅读器或预览窗格后即可正常改名。",
				},
				{
					q: "一次能批量重命名几百份扫描件 PDF 吗？",
					a: "可以。在桌面版 Chrome、Edge、Brave 或 Arc 中直接导入整个文件夹，叠加序号、前缀、清理或正则规则，确认预览后即可一键批量修改。",
				},
				{
					q: "Rename.Tools 支持自动读取 PDF 里的发票文字来命名吗？",
					a: "目前不支持 OCR 或读取 PDF 正文内容，而是专注于高速、可控的文件名规则链（序号、查找替换、前后缀、正则、自定义 JS 与文件时间）。这样可以保证 100% 离线零等待且不漏隐私。",
				},
				{
					q: "Mac Safari 或 Firefox 用户怎么批量改 PDF 文件名？",
					a: "改单个文件可在访达选中后按回车；若需要复杂批量规则，可以在 Rename.Tools 中配置并预览效果，然后导出 Bash（.sh）脚本在目标文件夹中直接运行。",
				},
			],
			beforeLabel: "修改前",
			afterLabel: "修改后",
			homeLabel: "首页",
		},
		ja: {
			seoTitle: "PDF ファイル名を変更・一括リネームする方法（アップロード不要）— Rename.Tools",
			seoDescription:
				"Windows・Mac・スマホで PDF のファイル名を変更する手順と、請求書やスキャン PDF をブラウザだけで安全に一括リネームする方法を解説。完全ローカル処理でアップロード不要。",
			breadcrumbLabel: "PDF リネーム",
			badge: "100% ローカル PDF リネーム · アップロード不要",
			h1: "PDF ファイル名を変更・一括リネームする方法",
			heroLead:
				"1 つの PDF をすぐ変更したいときも、大量のスキャン PDF・請求書・契約書をまとめて整理したいときも。ファイルは端末から外へ送信せず、ブラウザ内で安全にリネームできます。",
			heroPills: [
				"機密 PDF をアップロード不要",
				".pdf 拡張子を安全に保持",
				"スキャン・請求書を一括整理",
			],
			primaryCta: "PDF リネームを開く",
			secondaryCta: "単体 PDF の変更手順へ",
			browserNote:
				"デスクトップ版 Chrome・Edge ではローカル PDF を直接リネームできます。Safari・Firefox ではプレビュー後に実行用スクリプトを書き出せます。",
			quickSectionBadge: "単体ファイルのクイック手順",
			quickSectionTitle: "端末別：1 つの PDF ファイル名を変更する最短手順",
			quickSectionDesc:
				"PDF が 1 つだけなら OS の標準操作が一番手軽です。Windows で変更できない場合は、PDF ビューアやプレビューウィンドウを閉じてから試してください。",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "エクスプローラー上で PDF を開かずにすぐ名前変更できます。",
					steps: [
						"エクスプローラーで対象の PDF を 1 回クリックして選択します。",
						"キーボードの F2 キーを押す（または右クリック→「名前の変更」）。",
						".pdf を消さずに新しい名前を入力して Enter で確定します。",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Finder で Return を押すか、プレビューのタイトルバーから変更できます。",
					steps: [
						"Finder で PDF を選択し、Return キーを押します。",
						"新しいファイル名を入力します（.pdf 拡張子は自動で保護されます）。",
						"もう一度 Return を押して確定します。",
					],
				},
				{
					platform: "iPhone・iPad・Android",
					shortcut: "長押し",
					summary: "「ファイル」アプリや Files by Google から長押しで変更します。",
					steps: [
						"「ファイル」アプリ（iOS）または Files by Google（Android）で PDF を探します。",
						"PDF を長押し（または「…」メニューをタップ）します。",
						"「名称変更」を選び、新しい名前を入力して完了します。",
					],
				},
			],
			benefitsBadge: "ローカル処理のメリット",
			benefitsTitle: "請求書・契約書・スキャン PDF を安全に一括リネーム",
			benefitsDesc:
				"クラウド型のオンラインツールでは、機密性の高い請求書や契約書を外部サーバーへアップロードする必要があります。Rename.Tools ならすべてブラウザ内で完結します。",
			benefits: [
				{
					icon: "shield",
					title: "機密 PDF を一切アップロードしない",
					desc: "契約書・領収書・確定申告書類は端末内にとどまります。サーバー送信や ZIP の再ダウンロードは不要です。",
				},
				{
					icon: "eye",
					title: "リアルタイム差分プレビューと重複検知",
					desc: "適用前にすべての変更前後を一覧比較でき、重複名や使用できない記号を自動で警告します。",
				},
				{
					icon: "layers",
					title: ".pdf 拡張子を誤って壊さない",
					desc: "標準で「ファイル名のみ」を対象にするため、連番や接頭辞を追加しても .pdf 拡張子は安全に保たれます。",
				},
				{
					icon: "undo",
					title: "ワンクリックで元に戻せる安心設計",
					desc: "一括リネーム後にやり直したくなってもすぐに元へ戻せ、実行前に復元用スクリプトを出力することも可能です。",
				},
				{
					icon: "terminal",
					title: "Safari・Firefox でもスクリプト出力に対応",
					desc: "直接書き込み非対応のブラウザでも、ルールをプレビュー確認して Bash / PowerShell スクリプトを書き出せます。",
				},
				{
					icon: "sparkles",
					title: "件数・ファイルサイズ制限なし",
					desc: "ファイル本体を送信せず名前だけを更新するため、大容量スキャン PDF が数百件あっても一瞬で処理できます。",
				},
			],
			workflowsBadge: "実践ワークフロー",
			workflowsTitle: "スキャン PDF・請求書を一括リネームする定番パターン",
			workflowsDesc:
				"数十件以上の PDF を手作業で F2 変更するのはミスのもとです。よく使われる 4 つのルールチェーンをそのまま応用できます。",
			workflows: [
				{
					title: "スキャン PDF に日付とゼロ埋め連番をまとめて付ける",
					body: [
						"複合機やスキャンアプリが出力する Scan_0001.pdf のような名前は、後から内容を探しにくくなります。年月・ラベル・3 桁連番に統一しておくと、どの OS やクラウドでも正しい順番で並びます。",
					],
					steps: [
						"Rename.Tools を開き、スキャン PDF のフォルダを読み込みます。",
						"適用範囲が「名前」になっていることを確認します。",
						"「連番」ルールを追加し、テンプレートを 2026-11_invoice_{n}、ゼロ埋め 3 桁に設定します。",
						"プレビューで全件を確認し、リネームを実行します。",
					],
					examples: [
						{
							before: "Scan_0001.pdf",
							after: "2026-11_invoice_001.pdf",
							note: "テンプレート 2026-11_invoice_{n}・3 桁ゼロ埋め。",
						},
						{
							before: "Scan_0002.pdf",
							after: "2026-11_invoice_002.pdf",
							note: "ファイル名のみを変更するため、PDF の中身や電子署名は一切変わりません。",
						},
					],
				},
				{
					title: "請求書・契約書に年度プレフィックスやステータスを付与",
					body: [
						"元の文書名を残したまま、先頭に年度や取引先コード、末尾に _signed などのステータスを付けたい場合は「挿入」ルールを 2 つ重ねます。",
					],
					steps: [
						"適用範囲を「名前」のままにします。",
						"1 つ目の「挿入」ルールで先頭に 2026_ を追加します。",
						"2 つ目の「挿入」ルールで末尾（拡張子の前）に _signed を追加します。",
						"プレビューで重複がないか確認して適用します。",
					],
					examples: [
						{
							before: "client-contract.pdf",
							after: "2026_client-contract_signed.pdf",
							note: "先頭に 2026_、拡張子の前に _signed を挿入。",
						},
						{
							before: "invoice-q4.pdf",
							after: "2026_invoice-q4_signed.pdf",
						},
					],
				},
				{
					title: "PDF ファイル名のスペースや余計な記号を整理",
					body: [
						"メール添付や会計ソフトから書き出した PDF には、連続スペースや記号が混ざりがちです。検索置換や正規表現でアンダースコアへ統一できます。",
					],
					examples: [
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "検索と置換でスペースを _ に一括変換。",
						},
						{
							before: "Tax Return  2026.pdf",
							after: "Tax_Return_2026.pdf",
							note: "正規表現 \\s+ → _（フラグ g）で連続する空白を 1 つにまとめます。",
						},
					],
				},
				{
					title: "正規表現で日付位置を入れ替え、またはスクリプト出力",
					body: [
						"先頭にある日付を末尾へ動かしたい場合も正規表現のキャプチャグループで一括変換できます。Safari や Firefox をお使いの場合は、プレビュー後に Bash（.sh）や PowerShell（.ps1）スクリプトを出力してローカル実行できます。",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "正規表現 ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1 のあとスペースを _ に置換。",
						},
					],
				},
			],
			relatedBadge: "関連コンテンツ",
			relatedTitle: "あわせて読みたいリネームガイド",
			relatedLinks: [
				{
					href: "/rename-files",
					label: "ファイル名を変更・一括リネームする方法",
					desc: "Windows・Mac・ブラウザでの単体および一括リネーム手順を網羅。",
				},
				{
					href: "/",
					label: "オンライン一括ファイル名変更",
					desc: "7 種類のルールチェーン、EXIF・音声タグ対応のメインツール。",
				},
				{
					href: "/guides/add-prefix-suffix-to-filenames",
					label: "接頭辞・接尾辞の一括追加ガイド",
					desc: "既存の名前を保ったまま案件名やステータスを付ける手順。",
				},
				{
					href: "/guides/replace-spaces-in-filenames",
					label: "ファイル名のスペース置換ガイド",
					desc: "単純置換と正規表現による空白整理の使い分け。",
				},
			],
			ctaTitle: "PDF ファイル名をローカルで数秒整理。",
			ctaDesc:
				"登録不要・アップロード不要・サイズ制限なし。プレビューで確認してから安全に一括変更できます。",
			ctaButton: "PDF リネームツールを開く",
			ctaSubtext: "100% ローカル · 無料・オープンソース · 元に戻せる",
			faqTitle: "PDF リネームのよくある質問",
			faqSubtitle: "PDF の安全な名前変更、ロック時の対処、ブラウザ対応についての質問。",
			faqs: [
				{
					q: "リネーム時に PDF ファイルはサーバーへアップロードされますか？",
					a: "いいえ。Rename.Tools はすべてブラウザ内でローカル処理を行うため、PDF ファイルが外部サーバーへ送信されることはありません。",
				},
				{
					q: "ファイル名を変更すると PDF の中身や署名は変わりますか？",
					a: "変わりません。ファイル名のみを更新するため、ページ内容や電子署名はそのまま保持されます。適用範囲を「名前」に保てば .pdf 拡張子も維持されます。",
				},
				{
					q: "Windows で PDF の名前が変更できない原因は？",
					a: "Adobe Acrobat やブラウザ、エクスプローラーのプレビューウィンドウで PDF を開いたままだとファイルがロックされます。閉じてから再度お試しください。",
				},
				{
					q: "数百件のスキャン PDF をまとめてリネームできますか？",
					a: "はい。デスクトップ版 Chrome・Edge・Brave・Arc ならフォルダを直接開いて数百〜数千件を一括プレビューし、ワンクリックで変更できます。",
				},
				{
					q: "PDF の本文（請求書番号など）を自動読み取りして命名できますか？",
					a: "現在は OCR や PDF 本文の読み取りには対応しておらず、ファイル名ルール・連番・検索置換・正規表現・カスタム JS による高速かつ完全ローカルなリネームに特化しています。",
				},
				{
					q: "Mac の Safari や Firefox ではどう使えばいいですか？",
					a: "単体なら Finder で Return キーを押して変更できます。一括処理したい場合は Rename.Tools でプレビューを作成し、Bash（.sh）スクリプトを出力して対象フォルダで実行してください。",
				},
			],
			beforeLabel: "変更前",
			afterLabel: "変更後",
			homeLabel: "ホーム",
		},
		ko: {
			seoTitle: "PDF 파일 이름 바꾸기 및 일괄 변경 방법 (업로드 없음) — Rename.Tools",
			seoDescription:
				"Windows, Mac, 모바일에서 PDF 파일 이름을 바꾸는 방법과 스캔본·청구서·계약서 PDF를 브라우저에서 업로드 없이 안전하게 일괄 변경하는 방법을 알아보세요.",
			breadcrumbLabel: "PDF 이름 바꾸기",
			badge: "100% 로컬 PDF 이름 변경 · 업로드 없음",
			h1: "PDF 파일 이름 바꾸기 및 일괄 변경",
			heroLead:
				"PDF 파일 하나를 빠르게 바꾸거나, 수십·수백 개의 스캔본·청구서·계약서 PDF를 브라우저에서 바로 일괄 변경하세요. 파일은 절대 서버로 업로드되지 않습니다.",
			heroPills: ["민감한 PDF 업로드 없음", ".pdf 확장자 안전 보호", "스캔·청구서 일괄 정리"],
			primaryCta: "PDF 이름 변경 열기",
			secondaryCta: "단일 PDF 변경 방법 보기",
			browserNote:
				"데스크톱 Chrome·Edge에서는 로컬 PDF 이름을 직접 변경할 수 있으며, Safari·Firefox에서는 미리보기 후 실행 스크립트를 내보낼 수 있습니다.",
			quickSectionBadge: "단일 파일 빠른 안내",
			quickSectionTitle: "기기별 PDF 파일 1개 이름 바꾸는 가장 빠른 방법",
			quickSectionDesc:
				"PDF 파일 하나만 변경한다면 운영체제 기본 단축키가 가장 빠릅니다. Windows에서 파일이 사용 중이라고 나오면 PDF 뷰어나 미리보기 창을 닫고 다시 시도하세요.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "파일 탐색기에서 PDF를 열지 않고 즉시 이름을 변경합니다.",
					steps: [
						"파일 탐색기에서 대상 PDF 파일을 한 번 클릭해 선택합니다.",
						"키보드 F2를 누르거나 마우스 오른쪽 버튼 클릭 후 [이름 바꾸기]를 선택합니다.",
						".pdf 확장자를 유지한 채 새 이름을 입력하고 Enter를 누릅니다.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Finder에서 Return 키를 누르거나 미리보기 앱 상단 제목에서 변경합니다.",
					steps: [
						"Finder에서 PDF 파일을 선택한 뒤 Return(Enter) 키를 누릅니다.",
						"새 이름을 입력합니다. macOS는 .pdf 확장자를 자동으로 보호합니다.",
						"다시 Return 키를 눌러 저장합니다.",
					],
				},
				{
					platform: "iPhone · iPad · Android",
					shortcut: "길게 누르기",
					summary: "Apple 파일 앱이나 Files by Google에서 길게 눌러 이름을 변경합니다.",
					steps: [
						"iOS [파일] 앱 또는 Android 파일 관리자에서 PDF를 찾습니다.",
						"PDF 파일을 길게 누르거나 점 세 개(…) 메뉴를 탭합니다.",
						"[이름 변경]을 누르고 새 이름을 입력한 뒤 완료합니다.",
					],
				},
			],
			benefitsBadge: "로컬 PDF 변경의 장점",
			benefitsTitle: "청구서·계약서·세금 문서에 맞춘 프라이버시 우선 설계",
			benefitsDesc:
				"클라우드 PDF 도구는 파일명만 바꾸려 해도 민감한 문서를 외부 서버에 업로드해야 합니다. Rename.Tools는 모든 작업을 브라우저 로컬에서 끝냅니다.",
			benefits: [
				{
					icon: "shield",
					title: "민감한 PDF 파일 업로드 제로",
					desc: "계약서, 급여명세서, 세금 영수증, 신분증 스캔본이 기기 밖으로 나가지 않습니다.",
				},
				{
					icon: "eye",
					title: "실시간 비교 미리보기 및 충돌 검사",
					desc: "실제 변경 전 모든 PDF의 변경 전후를 한눈에 확인하고, 중복 파일명이나 금지 문자를 자동으로 표시합니다.",
				},
				{
					icon: "layers",
					title: ".pdf 확장자 자동 보호",
					desc: "기본 적용 범위가 [이름]으로 설정되어 접두사·접미사·순번·정규식을 써도 .pdf 확장자가 손상되지 않습니다.",
				},
				{
					icon: "undo",
					title: "실행 후 원클릭 되돌리기",
					desc: "수백 개 파일 이름을 바꾼 뒤에도 버튼 한 번으로 원래대로 되돌리거나 역실행 스크립트를 내보낼 수 있습니다.",
				},
				{
					icon: "terminal",
					title: "Safari·Firefox 스크립트 내보내기",
					desc: "직접 쓰기를 지원하지 않는 브라우저에서도 미리보기 검증 후 Bash(.sh) 또는 PowerShell(.ps1) 스크립트를 내려받을 수 있습니다.",
				},
				{
					icon: "sparkles",
					title: "파일 개수·용량 제한 없음",
					desc: "대용량 스캔 PDF를 업로드하지 않고 파일명만 즉시 바꾸므로 수백 개 파일도 순식간에 처리됩니다.",
				},
			],
			workflowsBadge: "실전 PDF 워크플로우",
			workflowsTitle: "PDF 파일 이름을 깔끔하게 일괄 변경하는 4가지 방법",
			workflowsDesc:
				"스캔본이나 월별 청구서가 수십 개 이상 쌓였다면 아래 규칙 조합으로 반복 작업을 한 번에 끝낼 수 있습니다.",
			workflows: [
				{
					title: "스캔 PDF 묶음에 날짜와 자릿수 맞춘 순번 붙이기",
					body: [
						"스캐너가 자동으로 만드는 Scan_0001.pdf 같은 이름은 나중에 찾기 어렵습니다. 월별 영수증이나 서류를 정리할 때는 날짜, 분류 태그, 3자리 0 채우기 순번(001, 002)으로 통일하면 모든 운영체제에서 올바른 순서로 정렬됩니다.",
					],
					steps: [
						"Rename.Tools를 열고 스캔 PDF 폴더를 불러옵니다.",
						"범위가 [이름]으로 유지되어 있는지 확인합니다.",
						"[순번] 규칙을 추가하고 템플릿에 2026-11_invoice_{n}, 0 채우기 3자리를 설정합니다.",
						"미리보기를 확인한 뒤 [이름 변경 실행]을 클릭합니다.",
					],
					examples: [
						{
							before: "Scan_0001.pdf",
							after: "2026-11_invoice_001.pdf",
							note: "순번 템플릿 2026-11_invoice_{n}, 3자리 0 채우기.",
						},
						{
							before: "Scan_0002.pdf",
							after: "2026-11_invoice_002.pdf",
							note: "파일 이름만 바뀌며 PDF 본문과 전자서명은 전혀 변하지 않습니다.",
						},
					],
				},
				{
					title: "청구서·계약서에 연도 접두사와 상태 접미사 추가",
					body: [
						"기존 문서 이름을 그대로 유지하면서 앞에 연도나 고객 코드, 확장자 앞에 _signed 같은 상태 태그를 일괄 추가할 수 있습니다.",
					],
					steps: [
						"범위를 [이름]으로 유지합니다.",
						"[추가/삽입] 규칙을 추가해 [시작] 위치에 2026_을 입력합니다.",
						"두 번째 [추가/삽입] 규칙을 추가해 [끝] 위치에 _signed를 입력합니다.",
						"미리보기를 확인한 후 적용합니다.",
					],
					examples: [
						{
							before: "client-contract.pdf",
							after: "2026_client-contract_signed.pdf",
							note: "시작 위치 2026_, 끝 위치 _signed 삽입.",
						},
						{
							before: "invoice-q4.pdf",
							after: "2026_invoice-q4_signed.pdf",
						},
					],
				},
				{
					title: "PDF 파일명의 공백과 불규칙한 기호 정리",
					body: [
						"이메일이나 웹 포털에서 내려받은 PDF에는 공백이 여러 개 들어가거나 괄호가 섞여 있는 경우가 많습니다. 찾기/바꾸기나 정규식으로 밑줄(_)이나 하이픈(-)으로 통일하세요.",
					],
					examples: [
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "찾기/바꾸기: 공백을 _로 모두 바꾸기.",
						},
						{
							before: "Tax Return  2026.pdf",
							after: "Tax_Return_2026.pdf",
							note: "정규식 \\s+ → _(플래그 g)로 연속 공백을 하나로 정리.",
						},
					],
				},
				{
					title: "정규식으로 날짜 순서 재배치 및 Safari/Firefox 스크립트 활용",
					body: [
						"앞쪽에 붙은 날짜를 뒤로 옮겨야 한다면 정규식 캡처 그룹으로 일치하는 PDF만 깔끔하게 재배치할 수 있습니다. Safari나 Firefox에서는 미리보기 확인 후 Bash(.sh)나 PowerShell(.ps1) 스크립트를 내보내 폴더에서 실행하세요.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "정규식 ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1 적용 후 공백을 _로 변경.",
						},
					],
				},
			],
			relatedBadge: "더 살펴보기",
			relatedTitle: "관련 파일 이름 변경 가이드",
			relatedLinks: [
				{
					href: "/rename-files",
					label: "파일 이름 바꾸기 및 일괄 변경",
					desc: "Windows, Mac, 브라우저에서 단일 및 다중 파일 이름을 바꾸는 전체 가이드.",
				},
				{
					href: "/",
					label: "온라인 일괄 파일 이름 변경",
					desc: "7가지 규칙 체인, EXIF·오디오 태그를 지원하는 메인 워크벤치.",
				},
				{
					href: "/guides/add-prefix-suffix-to-filenames",
					label: "접두사·접미사 추가 가이드",
					desc: "문서 원본 이름을 유지하며 프로젝트 태그를 붙이는 방법.",
				},
				{
					href: "/guides/replace-spaces-in-filenames",
					label: "파일명 공백 바꾸기 가이드",
					desc: "일반 치환과 정규식 공백 정리를 비교한 실전 예제.",
				},
			],
			ctaTitle: "PDF 파일 이름을 로컬에서 몇 초 만에 정리하세요.",
			ctaDesc:
				"업로드 없음, 회원가입 없음, 용량 제한 없음. 실시간 미리보기로 확인하고 안전하게 적용하세요.",
			ctaButton: "PDF 이름 변경 워크벤치 열기",
			ctaSubtext: "100% 로컬 · 무료 오픈소스 · 즉시 되돌리기",
			faqTitle: "PDF 이름 변경 자주 묻는 질문",
			faqSubtitle: "민감한 PDF를 안전하게 변경할 때 자주 묻는 질문과 해결 방법입니다.",
			faqs: [
				{
					q: "여기서 PDF 이름을 바꾸면 파일이 서버로 업로드되나요?",
					a: "아니요. Rename.Tools는 브라우저 로컬 환경에서만 실행되므로 계약서나 청구서 PDF가 외부 서버로 전송되지 않습니다.",
				},
				{
					q: "PDF 파일 이름을 바꾸면 내용이나 서명이 손상되나요?",
					a: "아니요. 파일 시스템의 이름만 변경되며 PDF 페이지 내용이나 전자서명은 그대로 유지됩니다. 범위를 [이름]으로 두면 .pdf 확장자도 안전합니다.",
				},
				{
					q: "Windows에서 PDF 파일 이름이 변경되지 않는 이유는 무엇인가요?",
					a: "Adobe Acrobat, 브라우저 또는 탐색기 미리보기 창에서 PDF가 열려 있으면 Windows가 파일을 잠급니다. 뷰어나 미리보기 창을 닫고 다시 시도하세요.",
				},
				{
					q: "스캔한 PDF 수백 개를 한 번에 바꿀 수 있나요?",
					a: "네. 데스크톱 Chrome, Edge, Brave, Arc에서 폴더를 직접 열어 순번·접두사·정규식 규칙을 적용하고 실시간 미리보기 후 한 번에 실행할 수 있습니다.",
				},
				{
					q: "PDF 본문 텍스트(청구서 번호 등)를 읽어 자동으로 이름을 지을 수 있나요?",
					a: "현재는 OCR이나 PDF 본문 읽기를 지원하지 않으며, 파일명 기반 규칙 체인(순번, 찾기/바꾸기, 정규식, 커스텀 JS, 파일 날짜)으로 빠르고 100% 비공개로 처리하는 데 집중하고 있습니다.",
				},
				{
					q: "Mac Safari나 Firefox에서는 어떻게 일괄 변경하나요?",
					a: "단일 파일은 Finder에서 Return 키로 바꿀 수 있습니다. 여러 PDF를 일괄 변경할 때는 Rename.Tools에서 규칙을 미리본 뒤 Bash(.sh) 스크립트를 내보내 해당 폴더에서 실행하세요.",
				},
			],
			beforeLabel: "변경 전",
			afterLabel: "변경 후",
			homeLabel: "홈",
		},
		de: {
			seoTitle: "PDF umbenennen – Einzeln & im Stapel ohne Upload — Rename.Tools",
			seoDescription:
				"So benennst du eine PDF-Datei auf Windows, Mac oder Handy um – oder benennst Rechnungen, Scans und Verträge direkt im Browser lokal und ohne Upload stapelweise um.",
			breadcrumbLabel: "PDF umbenennen",
			badge: "100 % lokaler PDF-Renamer · Kein Upload",
			h1: "PDF-Dateien umbenennen",
			heroLead:
				"Benenne einzelne PDFs in Sekunden um oder organisiere ganze Ordner voller Scans, Rechnungen und Verträge direkt im Browser – komplett lokal, ohne Datei-Upload.",
			heroPills: ["Kein Cloud-Upload", ".pdf-Endung geschützt", "Scans & Rechnungen im Stapel"],
			primaryCta: "PDF-Renamer öffnen",
			secondaryCta: "Schnellanleitung für einzelne PDFs",
			browserNote:
				"Direktes lokales Umbenennen funktioniert in Desktop-Chrome und Edge. Safari und Firefox können Regeln testen und ein fertiges Skript exportieren.",
			quickSectionBadge: "Schnellantwort für einzelne Dateien",
			quickSectionTitle: "So benennst du eine einzelne PDF-Datei auf jedem Gerät um",
			quickSectionDesc:
				"Wenn du nur eine einzelne PDF-Datei umbenennen möchtest, nutze am schnellsten das Betriebssystem. Unter Windows muss die PDF ggf. zuerst in Acrobat oder der Vorschau geschlossen werden.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "Direkt im Datei-Explorer ohne die PDF zu öffnen.",
					steps: [
						"Markiere die PDF-Datei im Explorer mit einem Klick.",
						"Drücke F2 (oder Rechtsklick → Umbenennen).",
						"Gib den neuen Namen ein, behalte .pdf bei und bestätige mit Enter.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Im Finder per Return-Taste oder in der Titelleiste von Vorschau.",
					steps: [
						"Wähle die PDF im Finder aus und drücke die Return-Taste.",
						"Tippe den neuen Namen ein – macOS schützt die Endung .pdf automatisch.",
						"Drücke erneut Return zum Speichern.",
					],
				},
				{
					platform: "iPhone, iPad & Android",
					shortcut: "Gedrückt halten",
					summary: "Direkt in der Apple Dateien-App oder in Files by Google.",
					steps: [
						"Öffne die Dateien-App (iOS) bzw. Files by Google (Android) und suche die PDF.",
						"Halte die Datei gedrückt (oder tippe auf das Drei-Punkte-Menü).",
						"Wähle Umbenennen, gib den neuen Namen ein und bestätige.",
					],
				},
			],
			benefitsBadge: "Warum lokal umbenennen",
			benefitsTitle: "Gemacht für vertrauliche Rechnungen, Verträge und Scans",
			benefitsDesc:
				"Viele Online-PDF-Tools verlangen den Upload deiner Steuerunterlagen und Verträge auf fremde Server. Rename.Tools verarbeitet alles lokal in deinem Browser.",
			benefits: [
				{
					icon: "shield",
					title: "Kein Upload sensibler PDFs",
					desc: "Verträge, Gehaltsabrechnungen und Belege bleiben zu 100 % auf deinem Gerät – keine Cloud, kein ZIP-Download.",
				},
				{
					icon: "eye",
					title: "Live-Vorschau & Konfliktprüfung",
					desc: "Prüfe jeden alten und neuen PDF-Namen nebeneinander. Doppelte Zielnamen und ungültige Zeichen werden vorab markiert.",
				},
				{
					icon: "layers",
					title: ".pdf-Erweiterung bleibt intakt",
					desc: "Im Standardbereich „Name“ verändern Präfixe, Suffixe, Regex und Zähler niemals versehentlich die Endung .pdf.",
				},
				{
					icon: "undo",
					title: "Sofort rückgängig machbar",
					desc: "Falls ein Stapel nicht passt, machst du alle Änderungen mit einem Klick rückgängig oder exportierst vorab ein Undo-Skript.",
				},
				{
					icon: "terminal",
					title: "Skript-Export für Safari & Firefox",
					desc: "Auch ohne direkten Ordnerzugriff kannst du Regeln testen und ein sauberes Bash- oder PowerShell-Skript lokal ausführen.",
				},
				{
					icon: "sparkles",
					title: "Keine Größen- oder Mengenlimits",
					desc: "Da keine Gigabyte an Scans hochgeladen werden, dauert das Umbenennen von 500 PDFs nur einen Augenblick.",
				},
			],
			workflowsBadge: "Praxis-Workflows",
			workflowsTitle: "PDF-Dateien sauber im Stapel umbenennen",
			workflowsDesc:
				"Bei dutzenden Scans, Belegen oder Projekt-PDFs spart eine Regelkette enorm viel Zeit und verhindert Tippfehler.",
			workflows: [
				{
					title: "Gescannte PDFs mit Datum und führenden Nullen nummerieren",
					body: [
						"Scanner speichern Seiten oft als Scan_0001.pdf oder mit kryptischen Zeitstempeln. Mit einer Sequenzvorlage samt dreistelliger Nummerierung (001, 002) sortieren sich alle PDFs überall in exakter Reihenfolge.",
					],
					steps: [
						"Öffne Rename.Tools und lade deinen Ordner mit gescannten PDFs.",
						"Lasse den Bereich auf „Name“, damit .pdf unangetastet bleibt.",
						"Füge eine Sequenz-Regel mit 2026-11_invoice_{n} und 3-stelliger Null-Auffüllung hinzu.",
						"Prüfe die Live-Vorschau und klicke auf Anwenden.",
					],
					examples: [
						{
							before: "Scan_0001.pdf",
							after: "2026-11_invoice_001.pdf",
							note: "Sequenzvorlage 2026-11_invoice_{n} mit dreistelliger Nummerierung.",
						},
						{
							before: "Scan_0002.pdf",
							after: "2026-11_invoice_002.pdf",
							note: "Es wird nur der Dateiname geändert – Inhalt und Signaturen bleiben unberührt.",
						},
					],
				},
				{
					title: "Jahrespräfix und Status an Rechnungen & Verträge anhängen",
					body: [
						"Kombiniere zwei Einfügen-Regeln (Anfang und Ende vor .pdf), um Originaltitel zu behalten und gleichzeitig Jahr, Kunde oder Status einheitlich zu ergänzen.",
					],
					steps: [
						"Bereich auf „Name“ belassen.",
						"Erste Einfügen-Regel am Anfang mit z. B. 2026_ hinzufügen.",
						"Zweite Einfügen-Regel am Ende mit _signed oder _final ergänzen.",
						"Vorschau prüfen und ausführen.",
					],
					examples: [
						{
							before: "client-contract.pdf",
							after: "2026_client-contract_signed.pdf",
							note: "Präfix 2026_ am Anfang, Suffix _signed vor .pdf.",
						},
						{
							before: "invoice-q4.pdf",
							after: "2026_invoice-q4_signed.pdf",
						},
					],
				},
				{
					title: "Leerzeichen und Download-Müll aus PDF-Namen entfernen",
					body: [
						"Heruntergeladene Kontoauszüge und Berichte enthalten oft doppelte Leerzeichen oder Sonderzeichen. Mit Suchen & Ersetzen oder Regex vereinheitlichst du alle Trennzeichen in einem Durchgang.",
					],
					examples: [
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "Suchen & Ersetzen: Leerzeichen durch Unterstriche (_) ersetzen.",
						},
						{
							before: "Tax Return  2026.pdf",
							after: "Tax_Return_2026.pdf",
							note: "Regex \\s+ → _ (Flag g) fasst doppelte Leerzeichen sauber zusammen.",
						},
					],
				},
				{
					title: "Datum per Regex verschieben oder Skript für Safari/Firefox exportieren",
					body: [
						"Steht das Datum am Anfang statt am Ende, verschiebt eine Regex-Erfassungsgruppe das Datum zuverlässig für alle passenden PDFs. In Safari oder Firefox exportierst du die geprüften Namen einfach als Bash- (.sh) oder PowerShell-Skript (.ps1).",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "Regex ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1, danach Leerzeichen durch _ ersetzen.",
						},
					],
				},
			],
			relatedBadge: "Weiterlesen",
			relatedTitle: "Verwandte Anleitungen & Workflows",
			relatedLinks: [
				{
					href: "/rename-files",
					label: "Dateien umbenennen",
					desc: "Umfassende Anleitung zum einzelnen und stapelweisen Umbenennen unter Windows, Mac und im Browser.",
				},
				{
					href: "/",
					label: "Dateien stapelweise umbenennen",
					desc: "Alle 7 Regeltypen, EXIF- & Audio-Metadaten lokal im Browser nutzen.",
				},
				{
					href: "/guides/add-prefix-suffix-to-filenames",
					label: "Präfix & Suffix hinzufügen",
					desc: "Projektkürzel und Versionsnummern sauber an Dokumentnamen hängen.",
				},
				{
					href: "/guides/replace-spaces-in-filenames",
					label: "Leerzeichen in Dateinamen ersetzen",
					desc: "Einfaches Ersetzen vs. Regex für doppelte Leerzeichen.",
				},
			],
			ctaTitle: "PDF-Dateien in Sekunden lokal umbenennen.",
			ctaDesc:
				"Ohne Upload, ohne Konto und ohne Größenlimit. Prüfe jede Änderung in der Live-Vorschau, bevor du sie anwendest.",
			ctaButton: "PDF-Renamer öffnen",
			ctaSubtext: "100 % lokal · Kostenlos & Open Source · Undo inklusive",
			faqTitle: "FAQ zum PDF-Umbenennen",
			faqSubtitle: "Häufige Fragen zum sicheren Umbenennen von PDF-Dateien ohne Cloud-Upload.",
			faqs: [
				{
					q: "Werden meine PDF-Dateien auf einen Server hochgeladen?",
					a: "Nein. Rename.Tools arbeitet vollständig lokal in deinem Browser. Deine Rechnungen, Verträge und Scans verlassen dein Gerät nicht.",
				},
				{
					q: "Verändert das Umbenennen den Inhalt oder die Signatur einer PDF?",
					a: "Nein. Es wird ausschließlich der Dateiname im Dateisystem geändert; Seiteninhalt, Format und Signaturen bleiben vollständig erhalten.",
				},
				{
					q: "Warum kann ich unter Windows eine PDF-Datei nicht umbenennen?",
					a: "Windows sperrt geöffnete PDFs, wenn sie in Adobe Acrobat, im Browser oder im Vorschaufenster des Explorers aktiv sind. Schließe die Vorschau und versuche es erneut.",
				},
				{
					q: "Kann ich hunderte gescannte PDFs gleichzeitig umbenennen?",
					a: "Ja. In Desktop-Chrome, Edge, Brave oder Arc öffnest du den kompletten Ordner, kombinierst Regeln und benennst alle PDFs nach der Vorschau mit einem Klick um.",
				},
				{
					q: "Liest Rename.Tools Text innerhalb einer PDF für die Benennung aus?",
					a: "Derzeit führt Rename.Tools kein OCR und kein Auslesen von PDF-Inhalten durch, sondern konzentriert sich auf schnelle, 100 % lokale Dateinamen-Regeln, Regex, Sequenzen und Zeitstempel.",
				},
				{
					q: "Wie benenne ich mehrere PDFs in Safari oder Firefox um?",
					a: "Einzelne PDFs änderst du im Finder per Return-Taste. Für komplexe Stapelregeln erstellst du in Rename.Tools die Vorschau und exportierst ein Bash- (.sh) oder PowerShell-Skript.",
				},
			],
			beforeLabel: "Vorher",
			afterLabel: "Nachher",
			homeLabel: "Startseite",
		},
		fr: {
			seoTitle: "Comment renommer un PDF (seul ou par lot, sans envoi) — Rename.Tools",
			seoDescription:
				"Découvrez comment renommer un fichier PDF sur Windows, Mac ou mobile, ou renommer en masse vos factures, scans et contrats PDF en local dans votre navigateur sans téléversement.",
			breadcrumbLabel: "Renommer un PDF",
			badge: "Renommeur PDF 100 % local · Zéro envoi",
			h1: "Comment renommer un fichier PDF",
			heroLead:
				"Renommez un PDF en quelques secondes ou traitez des dizaines de factures, scans et contrats par lot directement dans votre navigateur. Vos documents restent sur votre appareil.",
			heroPills: ["Zéro téléversement", "Extension .pdf préservée", "Scans & factures par lot"],
			primaryCta: "Ouvrir l’outil PDF",
			secondaryCta: "Méthode rapide (1 PDF)",
			browserNote:
				"Le renommage direct fonctionne sur Chrome et Edge de bureau. Safari et Firefox permettent de prévisualiser les règles et d’exporter un script prêt à exécuter.",
			quickSectionBadge: "Réponse rapide (1 fichier)",
			quickSectionTitle: "Comment renommer un seul fichier PDF sur chaque appareil",
			quickSectionDesc:
				"Pour un unique PDF, utilisez directement le raccourci de votre système. Sous Windows, fermez d’abord le PDF dans Acrobat ou le volet de prévisualisation s’il est verrouillé.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "Le raccourci le plus rapide dans l’Explorateur sans ouvrir le PDF.",
					steps: [
						"Cliquez une fois sur le fichier PDF dans l’Explorateur de fichiers.",
						"Appuyez sur F2 (ou clic droit → Renommer).",
						"Saisissez le nouveau nom sans supprimer .pdf puis validez avec Entrée.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Entrée",
					summary: "Renommez dans le Finder ou depuis la barre de titre dans Aperçu.",
					steps: [
						"Sélectionnez le PDF dans le Finder puis appuyez sur la touche Retour (Entrée).",
						"Tapez le nouveau nom : macOS protège automatiquement l’extension .pdf.",
						"Appuyez de nouveau sur Retour pour enregistrer.",
					],
				},
				{
					platform: "iPhone, iPad & Android",
					shortcut: "Appui long",
					summary: "Directement depuis l’app Fichiers (iOS) ou Files by Google.",
					steps: [
						"Ouvrez Fichiers (iOS/iPadOS) ou Files by Google (Android) et trouvez le PDF.",
						"Maintenez le doigt sur le fichier (ou touchez le menu à trois points).",
						"Touchez Renommer, saisissez le nom souhaité puis validez.",
					],
				},
			],
			benefitsBadge: "Pourquoi renommer en local",
			benefitsTitle: "Pensé pour vos factures, contrats et documents scannés",
			benefitsDesc:
				"Les sites PDF en ligne imposent d’envoyer vos relevés bancaires et contrats sur des serveurs distants. Rename.Tools exécute tout dans votre navigateur.",
			benefits: [
				{
					icon: "shield",
					title: "Zéro envoi pour les PDF sensibles",
					desc: "Contrats, bulletins de paie et factures fiscales ne quittent jamais votre ordinateur : aucun serveur, aucune archive ZIP à retélécharger.",
				},
				{
					icon: "eye",
					title: "Aperçu en direct & détection de conflits",
					desc: "Comparez chaque nom avant et après en temps réel. Les doublons et caractères interdits sont signalés avant toute modification.",
				},
				{
					icon: "layers",
					title: "Extension .pdf toujours intacte",
					desc: "La portée « Nom » par défaut modifie uniquement le titre du fichier sans jamais altérer l’extension .pdf.",
				},
				{
					icon: "undo",
					title: "Annulation instantanée",
					desc: "Annulez tout un lot de PDF en un clic après exécution, ou exportez un script d’annulation avant de lancer le renommage.",
				},
				{
					icon: "terminal",
					title: "Compatible Safari & Firefox via script",
					desc: "Sans accès direct au dossier, testez vos règles et exportez un script Bash (.sh) ou PowerShell (.ps1) propre.",
				},
				{
					icon: "sparkles",
					title: "Aucune limite de taille ni de volume",
					desc: "Comme aucun fichier n’est téléversé, renommer 500 PDF scannés volumineux ne prend qu’une fraction de seconde.",
				},
			],
			workflowsBadge: "Cas pratiques PDF",
			workflowsTitle: "Comment renommer des fichiers PDF par lot proprement",
			workflowsDesc:
				"Dès que vous avez plus de quelques scans ou factures, ces quatre chaînes de règles évitent les erreurs manuelles.",
			workflows: [
				{
					title: "Numéroter des PDF scannés avec date et zéros initiaux",
					body: [
						"Les scanners génèrent souvent Scan_0001.pdf ou des horodatages illisibles. Remplacez-les par un modèle cohérent (mois, libellé et numéro à 3 chiffres) pour garantir un tri naturel partout.",
					],
					steps: [
						"Ouvrez Rename.Tools et sélectionnez votre dossier de PDF scannés.",
						"Vérifiez que la portée reste réglée sur « Nom ».",
						"Ajoutez une règle Séquence avec 2026-11_invoice_{n} et un remplissage à 3 chiffres.",
						"Contrôlez l’aperçu en direct puis appliquez le renommage.",
					],
					examples: [
						{
							before: "Scan_0001.pdf",
							after: "2026-11_invoice_001.pdf",
							note: "Modèle de séquence 2026-11_invoice_{n} sur 3 chiffres.",
						},
						{
							before: "Scan_0002.pdf",
							after: "2026-11_invoice_002.pdf",
							note: "Seul le nom change : le contenu et les signatures du PDF restent intacts.",
						},
					],
				},
				{
					title: "Ajouter un préfixe d’année et un statut aux factures et contrats",
					body: [
						"Conservez le titre original du document tout en ajoutant une année, un code client ou un suffixe comme _signed avant .pdf grâce à deux règles d’insertion.",
					],
					steps: [
						"Gardez la portée sur « Nom ».",
						"Ajoutez une insertion au début avec 2026_.",
						"Ajoutez une seconde insertion à la fin avec _signed.",
						"Vérifiez l’aperçu puis lancez le renommage.",
					],
					examples: [
						{
							before: "client-contract.pdf",
							after: "2026_client-contract_signed.pdf",
							note: "Préfixe 2026_ au début et suffixe _signed avant .pdf.",
						},
						{
							before: "invoice-q4.pdf",
							after: "2026_invoice-q4_signed.pdf",
						},
					],
				},
				{
					title: "Nettoyer espaces et noms de téléchargement désordonnés",
					body: [
						"Les PDF issus d’e-mails ou de portails web contiennent souvent des espaces multiples. Remplacez-les par des tirets ou des tirets bas en une passe.",
					],
					examples: [
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "Rechercher et remplacer : espace → _.",
						},
						{
							before: "Tax Return  2026.pdf",
							after: "Tax_Return_2026.pdf",
							note: "Regex \\s+ → _ (drapeau g) pour fusionner les espaces consécutifs.",
						},
					],
				},
				{
					title: "Réorganiser les dates par regex ou exporter un script sur Safari/Firefox",
					body: [
						"Déplacez une date de début vers la fin du nom grâce aux groupes de capture regex. Sur Safari ou Firefox, exportez directement un script Bash (.sh) ou PowerShell (.ps1) après vérification.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "Regex ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1 puis remplacement des espaces.",
						},
					],
				},
			],
			relatedBadge: "Pour aller plus loin",
			relatedTitle: "Guides et workflows associés",
			relatedLinks: [
				{
					href: "/rename-files",
					label: "Comment renommer des fichiers",
					desc: "Guide complet pour renommer un ou plusieurs fichiers sur Windows, Mac et navigateur.",
				},
				{
					href: "/",
					label: "Renommer des fichiers par lots",
					desc: "Découvrez les 7 types de règles, métadonnées EXIF/audio et le mode local.",
				},
				{
					href: "/guides/add-prefix-suffix-to-filenames",
					label: "Ajouter un préfixe ou suffixe",
					desc: "Étiquetez vos documents sans dupliquer les préfixes déjà présents.",
				},
				{
					href: "/guides/replace-spaces-in-filenames",
					label: "Remplacer les espaces dans les noms",
					desc: "Comparer remplacement littéral et nettoyage regex.",
				},
			],
			ctaTitle: "Renommez vos PDF en local en quelques secondes.",
			ctaDesc:
				"Aucun téléversement, aucune inscription et aucune limite de taille. Vérifiez chaque nom avant d’appliquer.",
			ctaButton: "Ouvrir l’atelier PDF",
			ctaSubtext: "100 % local · Gratuit & open source · Annulation instantanée",
			faqTitle: "FAQ sur le renommage de PDF",
			faqSubtitle: "Réponses aux questions courantes sur le renommage sécurisé de fichiers PDF.",
			faqs: [
				{
					q: "Mes fichiers PDF sont-ils envoyés sur un serveur ?",
					a: "Non. Rename.Tools fonctionne entièrement en local dans votre navigateur. Vos factures et contrats ne quittent jamais votre appareil.",
				},
				{
					q: "Renommer un PDF modifie-t-il son contenu ou sa signature ?",
					a: "Non. Seul le nom du fichier change ; le texte, la mise en page et les signatures électroniques restent intacts.",
				},
				{
					q: "Pourquoi Windows refuse-t-il de renommer mon PDF ?",
					a: "Windows verrouille un PDF tant qu’il est ouvert dans Adobe Acrobat, un navigateur ou le volet de visualisation. Fermez le lecteur puis réessayez.",
				},
				{
					q: "Puis-je renommer des centaines de PDF scannés en une fois ?",
					a: "Oui. Sur Chrome, Edge, Brave ou Arc de bureau, sélectionnez le dossier complet, vérifiez l’aperçu en direct et appliquez en un clic.",
				},
				{
					q: "L’outil lit-il le texte interne d’un PDF pour nommer automatiquement les factures ?",
					a: "Non, Rename.Tools ne réalise pas d’OCR et ne lit pas le contenu interne des PDF. Il applique des règles rapides et 100 % privées sur les noms, séquences, regex et dates de fichier.",
				},
				{
					q: "Comment renommer des PDF par lot sur Safari ou Firefox ?",
					a: "Pour un seul fichier, utilisez Retour dans le Finder. Pour un lot, configurez l’aperçu dans Rename.Tools puis exportez un script Bash (.sh) ou PowerShell (.ps1) à exécuter localement.",
				},
			],
			beforeLabel: "Avant",
			afterLabel: "Après",
			homeLabel: "Accueil",
		},
		es: {
			seoTitle: "Cómo cambiar el nombre de un PDF (uno o por lotes, sin subir) — Rename.Tools",
			seoDescription:
				"Aprende cómo renombrar un PDF en Windows, Mac o móvil, o renombra por lotes facturas, contratos y documentos escaneados en tu navegador 100 % local y sin subir archivos.",
			breadcrumbLabel: "Renombrar PDF",
			badge: "Renombrador PDF 100 % local · Sin subir archivos",
			h1: "Cómo cambiar el nombre de un PDF",
			heroLead:
				"Cambia el nombre de un solo PDF en segundos o renombra por lotes decenas de facturas, contratos y PDF escaneados directamente en tu navegador. Tus archivos nunca salen de tu equipo.",
			heroPills: [
				"Sin subir a la nube",
				"Protege la extensión .pdf",
				"Facturas y escaneos por lotes",
			],
			primaryCta: "Abrir herramienta PDF",
			secondaryCta: "Pasos rápidos (1 PDF)",
			browserNote:
				"El renombrado local directo funciona en Chrome y Edge de escritorio. En Safari y Firefox puedes previsualizar reglas y exportar un script listo para ejecutar.",
			quickSectionBadge: "Respuesta rápida (1 archivo)",
			quickSectionTitle: "Cómo renombrar un solo archivo PDF en cualquier dispositivo",
			quickSectionDesc:
				"Si solo necesitas cambiar el nombre de un PDF, usa el atajo integrado de tu sistema. En Windows, cierra el PDF en Acrobat o en el panel de vista previa si aparece bloqueado.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "Atajo más rápido desde el Explorador sin abrir el documento.",
					steps: [
						"Abre el Explorador de archivos y haz clic una vez sobre el PDF.",
						"Pulsa F2 (o clic derecho → Cambiar nombre).",
						"Escribe el nuevo nombre sin borrar .pdf y pulsa Enter.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Cambia el nombre desde Finder o en la barra superior de Vista Previa.",
					steps: [
						"Selecciona el PDF en Finder y pulsa la tecla Return (Enter).",
						"Escribe el nuevo nombre; macOS mantiene protegida la extensión .pdf.",
						"Vuelve a pulsar Return para guardar.",
					],
				},
				{
					platform: "iPhone, iPad y Android",
					shortcut: "Mantener pulsado",
					summary: "Renombra desde la app Archivos (iOS) o Files de Google.",
					steps: [
						"Abre Archivos (iOS/iPadOS) o Files de Google (Android) y busca el PDF.",
						"Mantén pulsado el archivo (o toca el menú de tres puntos).",
						"Toca Renombrar, escribe el nuevo nombre y confirma.",
					],
				},
			],
			benefitsBadge: "Por qué renombrar en local",
			benefitsTitle: "Pensado para facturas, contratos y PDF escaneados privados",
			benefitsDesc:
				"Las herramientas PDF en la nube te obligan a subir declaraciones, extractos y contratos a servidores externos. Rename.Tools lo procesa todo dentro de tu navegador.",
			benefits: [
				{
					icon: "shield",
					title: "Cero subidas para PDF confidenciales",
					desc: "Contratos, nóminas y facturas permanecen al 100 % en tu dispositivo, sin servidores ni descargas de archivos ZIP.",
				},
				{
					icon: "eye",
					title: "Vista previa en vivo y detección de conflictos",
					desc: "Revisa el antes y después de cada PDF antes de aplicar cambios. Los duplicados y caracteres inválidos se marcan al instante.",
				},
				{
					icon: "layers",
					title: "Extensión .pdf siempre a salvo",
					desc: "El ámbito predeterminado «Nombre» edita solo el título del archivo y nunca daña la extensión .pdf.",
				},
				{
					icon: "undo",
					title: "Deshacer en un clic",
					desc: "Si un lote de facturas no quedó como esperabas, revierte toda la carpeta al instante o exporta un script de reversión.",
				},
				{
					icon: "terminal",
					title: "Compatible con Safari y Firefox mediante script",
					desc: "En navegadores sin escritura directa, prueba las reglas con seguridad y exporta un script Bash (.sh) o PowerShell (.ps1).",
				},
				{
					icon: "sparkles",
					title: "Sin límites de cantidad ni peso",
					desc: "Como no subes gigabytes de documentos escaneados, renombrar 500 PDF pesados toma menos de un segundo.",
				},
			],
			workflowsBadge: "Flujos prácticos con PDF",
			workflowsTitle: "Cómo renombrar archivos PDF por lotes sin errores",
			workflowsDesc:
				"Cuando acumulas decenas de recibos, escaneos o entregas de clientes, estas cuatro cadenas de reglas ahorran tiempo y evitan fallos.",
			workflows: [
				{
					title: "Numerar lotes de PDF escaneados con fecha y ceros iniciales",
					body: [
						"Los escáneres suelen guardar archivos como Scan_0001.pdf o marcas de tiempo poco claras. Usar una plantilla con mes, etiqueta y numeración de 3 dígitos (001, 002) garantiza el orden correcto en cualquier sistema.",
					],
					steps: [
						"Abre Rename.Tools y selecciona tu carpeta de PDF escaneados.",
						"Mantén el ámbito en «Nombre» para proteger .pdf.",
						"Añade una regla Secuencia con 2026-11_invoice_{n} y relleno de 3 dígitos.",
						"Revisa la vista previa y aplica el renombrado.",
					],
					examples: [
						{
							before: "Scan_0001.pdf",
							after: "2026-11_invoice_001.pdf",
							note: "Plantilla 2026-11_invoice_{n} con 3 dígitos.",
						},
						{
							before: "Scan_0002.pdf",
							after: "2026-11_invoice_002.pdf",
							note: "Solo cambia el nombre del archivo; el contenido y las firmas no se modifican.",
						},
					],
				},
				{
					title: "Añadir prefijo de año y estado a facturas y contratos",
					body: [
						"Combina dos reglas Insertar (inicio y final antes de .pdf) para conservar el título original mientras añades año fiscal, cliente o estado.",
					],
					steps: [
						"Mantén el ámbito en «Nombre».",
						"Añade una regla Insertar al inicio con 2026_.",
						"Añade otra regla Insertar al final con _signed.",
						"Comprueba la vista previa y aplica los cambios.",
					],
					examples: [
						{
							before: "client-contract.pdf",
							after: "2026_client-contract_signed.pdf",
							note: "Prefijo 2026_ al inicio y sufijo _signed antes de .pdf.",
						},
						{
							before: "invoice-q4.pdf",
							after: "2026_invoice-q4_signed.pdf",
						},
					],
				},
				{
					title: "Limpiar espacios y nombres desordenados de descargas",
					body: [
						"Los PDF descargados del correo o portales bancarios suelen incluir espacios dobles o símbolos problemáticos. Normalízalos a guiones bajos o guiones en una sola pasada.",
					],
					examples: [
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "Buscar y reemplazar: espacio → _.",
						},
						{
							before: "Tax Return  2026.pdf",
							after: "Tax_Return_2026.pdf",
							note: "Regex \\s+ → _ (bandera g) agrupa espacios repetidos en un solo guion bajo.",
						},
					],
				},
				{
					title: "Reordenar fechas con regex o exportar script en Safari y Firefox",
					body: [
						"Usa grupos de captura regex para mover una fecha inicial al final del nombre. Si usas Safari o Firefox, verifica la vista previa y exporta un script Bash (.sh) o PowerShell (.ps1) para ejecutarlo localmente.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "Regex ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1 y luego espacio → _.",
						},
					],
				},
			],
			relatedBadge: "Sigue explorando",
			relatedTitle: "Guías y flujos relacionados",
			relatedLinks: [
				{
					href: "/rename-files",
					label: "Cómo renombrar archivos",
					desc: "Guía completa para cambiar nombres de uno o varios archivos en Windows, Mac y navegador.",
				},
				{
					href: "/",
					label: "Renombrar archivos por lotes",
					desc: "Explora los 7 tipos de reglas, metadatos EXIF/audio y el modo local.",
				},
				{
					href: "/guides/add-prefix-suffix-to-filenames",
					label: "Añadir prefijos y sufijos",
					desc: "Etiqueta documentos de proyecto sin duplicar prefijos existentes.",
				},
				{
					href: "/guides/replace-spaces-in-filenames",
					label: "Reemplazar espacios en nombres",
					desc: "Compara reemplazo literal y limpieza de espacios con regex.",
				},
			],
			ctaTitle: "Renombra tus PDF en local en segundos.",
			ctaDesc:
				"Sin subir archivos, sin registro y sin límites de peso. Revisa cada cambio en vivo antes de aplicarlo.",
			ctaButton: "Abrir mesa de trabajo PDF",
			ctaSubtext: "100 % local · Gratis y open source · Deshacer al instante",
			faqTitle: "Preguntas frecuentes sobre renombrar PDF",
			faqSubtitle: "Dudas habituales sobre cómo cambiar el nombre de PDF de forma segura.",
			faqs: [
				{
					q: "¿Se suben mis archivos PDF a algún servidor al renombrarlos aquí?",
					a: "No. Rename.Tools funciona por completo en local dentro de tu navegador. Tus facturas y contratos nunca salen de tu dispositivo.",
				},
				{
					q: "¿Cambiar el nombre de un PDF modifica su contenido o firma digital?",
					a: "No. Solo cambia el nombre en tu sistema de archivos; las páginas, el formato y las firmas permanecen intactos.",
				},
				{
					q: "¿Por qué Windows no me deja cambiar el nombre de un PDF?",
					a: "Windows bloquea el archivo mientras está abierto en Adobe Acrobat, el navegador o el panel de vista previa. Ciérralo y vuelve a intentarlo.",
				},
				{
					q: "¿Puedo renombrar cientos de PDF escaneados a la vez?",
					a: "Sí. En Chrome, Edge, Brave o Arc de escritorio puedes abrir la carpeta completa, verificar la vista previa y aplicar todo en un clic.",
				},
				{
					q: "¿Puede Rename.Tools leer texto dentro de un PDF para nombrar facturas automáticamente?",
					a: "Por ahora no realiza OCR ni lee el texto interno de los PDF; se centra en reglas rápidas y 100 % privadas sobre nombres, secuencias, regex y fechas de archivo.",
				},
				{
					q: "¿Cómo renombro varios PDF en Safari o Firefox?",
					a: "Para un solo archivo usa Return en Finder. Para lotes complejos, prueba las reglas en Rename.Tools y exporta un script Bash (.sh) o PowerShell (.ps1) listo para ejecutar en tu carpeta.",
				},
			],
			beforeLabel: "Antes",
			afterLabel: "Después",
			homeLabel: "Inicio",
		},
	},
};
