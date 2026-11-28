import type { LandingPageDefinition } from "./types";

export const renameFilesLanding: LandingPageDefinition = {
	slug: "rename-files",
	recipeIds: [
		"prefix-suffix",
		"spaces-to-underscores",
		"photo-date-sequence",
		"regex-date",
		"sequence-preserve",
	] as const,
	content: {
		en: {
			seoTitle: "How to Rename Files on Windows, Mac & Online — Step-by-Step Guide | Rename.Tools",
			seoDescription:
				"Learn how to rename a file or rename multiple files at once on Windows, Mac, and directly in your browser. Free local file renamer with regex, sequences, live preview, and zero uploads.",
			breadcrumbLabel: "How to Rename Files",
			badge: "Free Local File Renamer · Online & Batch",
			h1: "How to Rename Files",
			heroLead:
				"Need to rename a single file on Windows or Mac, or rename multiple files at once without uploading anything? Use the quick OS shortcuts below or test batch rename rules live in your browser.",
			heroPills: ["Single & Multiple Files", "7 Composable Rules", "100% Local · Zero Uploads"],
			primaryCta: "Rename Files Online",
			secondaryCta: "Single-File Shortcuts",
			browserNote:
				"Direct folder renaming runs locally in desktop Chrome and Edge. Safari, Firefox, and Linux users can preview rules and export Bash or PowerShell scripts.",
			quickSectionBadge: "Quick Answer",
			quickSectionTitle: "How to rename a single file on Windows, Mac, or mobile",
			quickSectionDesc:
				"When you only need to change one filename, built-in system shortcuts take two seconds. For renaming dozens or thousands of files with patterns, scroll to the batch workflows below.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary:
						"Select any file in File Explorer and press F2 to rename without touching the extension.",
					steps: [
						"Click the file once in File Explorer.",
						"Press F2 (or right-click and pick the Rename icon).",
						"Type the new filename and press Enter. Press Tab to jump straight to the next file.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary:
						"Finder renames single files with Return, and also includes basic multi-file replace.",
					steps: [
						"Click the file in Finder and press the Return key.",
						"Enter the new name (only the stem before the extension is highlighted).",
						"Press Return again to confirm. For basic batch changes, select multiple files → Right-click → Rename.",
					],
				},
				{
					platform: "iPhone, iPad & Android",
					shortcut: "Long press",
					summary: "Rename photos, downloads, or documents inside the built-in Files app.",
					steps: [
						"Open Apple Files (iOS/iPadOS) or Files by Google (Android).",
						"Press and hold the file (or tap the three-dot menu beside it).",
						"Choose Rename, type the updated filename, and tap Done.",
					],
				},
			],
			benefitsBadge: "Beyond Built-In OS Limits",
			benefitsTitle: "Why rename multiple files at once with Rename.Tools",
			benefitsDesc:
				"Windows F2 only appends ugly (1), (2) counters, and macOS Finder cannot chain regex, case conversion, and numbering together. Rename.Tools brings desktop-grade rule chains to your browser.",
			benefits: [
				{
					icon: "layers",
					title: "Chain 7 Rule Types in Order",
					desc: "Combine find & replace, prefixes/suffixes, regex capture groups, zero-padded sequences, case conversion, cleanup, and custom JavaScript in one pass.",
				},
				{
					icon: "eye",
					title: "Real-Time Diff & Conflict Alerts",
					desc: "Inspect every renamed file before a single byte changes on disk. Duplicate filenames and invalid Windows/macOS characters are caught automatically.",
				},
				{
					icon: "shield",
					title: "100% Local — Zero File Uploads",
					desc: "Everything runs inside your browser with the File System Access API. Rename private photos, code, or documents with zero cloud uploads or ZIP downloads.",
				},
				{
					icon: "undo",
					title: "One-Click Undo & Reverse Scripts",
					desc: "Made a mistake? Click Undo immediately after renaming, or export a reverse Bash undo script beforehand for extra peace of mind.",
				},
				{
					icon: "terminal",
					title: "Script Export for Every OS",
					desc: "Using Safari, Firefox, or working on a remote server? Preview your exact filenames in the browser and export Bash, PowerShell, JSON, or CSV.",
				},
				{
					icon: "sparkles",
					title: "Smart Metadata & Extension Safety",
					desc: "Use photo EXIF dates, audio tags, or keep extensions locked with Name scope so JPG, PDF, MP4, and DOCX files never lose their file type.",
				},
			],
			workflowsBadge: "Step-by-Step Guide",
			workflowsTitle: "How to rename multiple files at once cleanly",
			workflowsDesc:
				"Whether you are organizing camera rolls, normalizing project assets, or standardizing client deliverables, these four workflows cover almost every real-world renaming job.",
			workflows: [
				{
					title: "Add prefixes, suffixes, or clean spaces across a whole folder",
					body: [
						"The most common batch rename job is keeping each file's descriptive name intact while adding a shared project prefix, date tag, or review suffix—or replacing spaces with underscores and hyphens so links and scripts never break.",
						"Always keep Scope set to Name so extensions such as .pdf, .jpg, or .docx remain untouched while your rules edit only the base filename.",
					],
					steps: [
						"Open Rename.Tools and choose a local folder (or load Sample Test Mode first).",
						"Keep Scope set to Name so extensions are preserved automatically.",
						"Add an Insert rule for prefixes/suffixes, or a Find & Replace rule to turn spaces into _ or -.",
						"Check the live diff preview for collisions, then click Apply Rename.",
					],
					examples: [
						{
							before: "proposal.pdf",
							after: "client-a_proposal_review.pdf",
							note: "Insert prefix client-a_ at Start and suffix _review at End.",
						},
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "Find & Replace: ordinary space → underscore (_).",
						},
					],
				},
				{
					title: "Number files sequentially and pad existing numbers for proper sorting",
					body: [
						"Cameras, screenshots, and exports often produce inconsistent numbers like photo1.jpg, photo10.jpg, and IMG_0421.jpg. Without zero padding, many tools sort photo10.jpg before photo2.jpg.",
						"Use Sequence rules either to assign fresh padded numbers with a date template (2026-05-22_001_tokyo.jpg) or to preserve each file's existing number and pad it to three digits (001_photo.jpg).",
					],
					steps: [
						"Add a Sequence rule and choose Start value 1, Step 1, and Zero padding 3.",
						"Enter a template such as 2026-05-22_{n}_tokyo, or turn on Preserve original numbers to pad existing digits.",
						"Review the sorted order in the preview panel before executing.",
					],
					examples: [
						{
							before: "IMG_0421.jpg",
							after: "2026-05-22_001_tokyo.jpg",
							note: "Fresh padded numbering with fixed date and tag.",
						},
						{
							before: "photo10.jpg",
							after: "010_photo.jpg",
							note: "Preserve original numbers with 3-digit zero padding.",
						},
					],
				},
				{
					title: "Reorder dates and extract patterns with regular expressions",
					body: [
						"When filenames contain dates, episode codes, or client IDs in the wrong order, basic find-and-replace isn't enough. Regex capture groups let you rearrange pieces of each filename in one rule while skipping files that don't match.",
						"Because Rename.Tools highlights removed and added characters in real time, you can iterate on your regex pattern safely before renaming a single file.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "Regex ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1, followed by space → _.",
						},
						{
							before: "breaking.bad.s01e01.720p.mkv",
							after: "Breaking Bad S01E01.mkv",
							note: "Combine Regex extraction, dot-to-space replacement, and Title Case.",
						},
					],
				},
				{
					title: "Choose direct browser renaming or export a script safely",
					body: [
						"On desktop Chrome, Edge, Brave, and Arc, Rename.Tools renames files directly in place after you grant folder permission—and keeps a one-click Undo history for the session.",
						"On Safari, Firefox, mobile devices, or restricted work machines, you can still build and verify your rule chain in Sample Test Mode, then export a clean Bash (.sh) or PowerShell (.ps1) rename script to inspect and run in your terminal.",
					],
					steps: [
						"Verify that zero conflicts appear in the preview filter bar.",
						"On Chrome/Edge, click Apply Rename to update local files directly (Undo remains available).",
						"On Safari/Firefox, click Export Script, choose Bash or PowerShell, review the commands, and run the script inside the target folder.",
					],
				},
			],
			relatedBadge: "Specialized Workflows",
			relatedTitle: "More ways to rename files faster",
			relatedLinks: [
				{
					href: "/rename-pdf",
					label: "How to Rename a PDF",
					desc: "Single and batch workflows for scanned PDFs, invoices, and contracts with zero uploads.",
				},
				{
					href: "/",
					label: "Online Batch Rename Tool",
					desc: "Compare local browser renaming against cloud converters and desktop apps.",
				},
				{
					href: "/guides/regex-batch-rename",
					label: "Regex Batch Rename Guide",
					desc: "Tested capture-group recipes for dates, version tags, and media files.",
				},
				{
					href: "/guides/sequence-file-numbering",
					label: "Sequential File Numbering",
					desc: "Zero padding, custom start values, and preserving existing numbers.",
				},
			],
			ctaTitle: "Rename files in seconds—without installing anything.",
			ctaDesc:
				"Test your rule chain with sample filenames or open a local folder directly. Free, open source, and 100% private.",
			ctaButton: "Open File Renamer",
			ctaSubtext: "Free forever · No uploads · Works on Windows, Mac & Linux",
			faqTitle: "File renaming FAQ",
			faqSubtitle:
				"Answers to common questions about how to rename files safely on Windows, Mac, and online.",
			faqs: [
				{
					q: "What is the fastest way to rename a single file?",
					a: "Select the file and press F2 on Windows, or select it in Finder and press Return on macOS. On Windows, pressing Tab immediately advances to the next file for quick sequential edits.",
				},
				{
					q: "How do I rename multiple files at once without numbering them (1), (2)?",
					a: "Windows File Explorer always appends parentheses like (1) and (2) when renaming multiple files. To use custom prefixes, clean numbering (001, 002), regex, or case conversion, open the folder in Rename.Tools and preview the exact output before applying.",
				},
				{
					q: "Is it safe to rename files online in my browser?",
					a: "With Rename.Tools, yes—because your files are never uploaded online. Renaming runs locally in your browser via the File System Access API, with live conflict detection and one-click Undo.",
				},
				{
					q: "Will renaming a file change its format or corrupt it?",
					a: "Changing the filename stem never alters file contents. Only changing the file extension (for example .png to .pdf) breaks how apps open it—that's why Rename.Tools defaults to Name scope so extensions stay protected.",
				},
				{
					q: "How many files can I rename at once?",
					a: "You can batch rename thousands of local files in a single pass. Because nothing is uploaded or zipped, previewing and renaming stay fast even on large folders.",
				},
				{
					q: "What if I use Safari, Firefox, or Linux?",
					a: "Rename.Tools works on Windows, macOS, and Linux. Desktop Chromium browsers rename folders directly; Safari and Firefox users can preview rules and export ready-to-run Bash or PowerShell scripts.",
				},
			],
			beforeLabel: "Before",
			afterLabel: "After",
			homeLabel: "Home",
		},
		zh: {
			seoTitle: "如何重命名文件（单个改名与在线批量修改文件名）— Rename.Tools",
			seoDescription:
				"完整介绍如何在 Windows、Mac、手机上重命名单个文件，以及如何在浏览器本地一次批量修改多个文件名。支持正则、序号、前缀后缀与实时预览，免费且零上传。",
			breadcrumbLabel: "如何重命名文件",
			badge: "免费本地文件重命名 · 支持单个与批量",
			h1: "如何重命名文件",
			heroLead:
				"不管是想快速修改 1 个文件名，还是想一次批量重命名成百上千个文件：下方提供 Windows/Mac 速查快捷键，也可直接在浏览器里免费试用本地批量重命名工作台。",
			heroPills: ["单个与多文件批量改名", "7 种可组合规则", "100% 本地 · 零上传"],
			primaryCta: "在线批量重命名文件",
			secondaryCta: "查看单文件快捷键",
			browserNote:
				"桌面版 Chrome、Edge 支持直接原地改名；Safari、Firefox 与 Linux 用户可在预览后一键导出 Bash 或 PowerShell 脚本。",
			quickSectionBadge: "20 秒速查",
			quickSectionTitle: "Windows、Mac、手机重命名单个文件的最快方式",
			quickSectionDesc:
				"如果只需要改 1~2 个文件名，直接用系统自带快捷键即可；如果要一次给几十上百个文件按规则批量改名，请继续看下方批量方案。",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "选中文件按 F2 改名，按 Tab 还能连续跳转到下一个文件。",
					steps: [
						"在文件资源管理器中单击选中目标文件。",
						"按键盘 F2（或右键点击重命名图标）。",
						"输入新名称后按 Enter 保存；按 Tab 可直接重命名下一个文件。",
					],
				},
				{
					platform: "macOS 访达 (Finder)",
					shortcut: "Return",
					summary: "单个文件按回车即可修改，多选后右键也能做基础批量替换。",
					steps: [
						"在访达中单击选中文件，按回车键（Return）。",
						"直接输入新名称，系统默认只高亮不含扩展名的部分。",
						"再次按回车确认；多选文件后右键选「重新命名」可做简单替换。",
					],
				},
				{
					platform: "iPhone / iPad / 安卓",
					shortcut: "长按文件",
					summary: "在手机自带「文件」管理器中长按即可完成修改。",
					steps: [
						"打开「文件」App（iOS/iPadOS）或系统文件管理（安卓）。",
						"长按目标文件，或点击文件右侧「…」菜单。",
						"点击「重命名」，输入新文件名后点击完成。",
					],
				},
			],
			benefitsBadge: "突破系统自带限制",
			benefitsTitle: "为什么批量重命名多个文件更适合用 Rename.Tools",
			benefitsDesc:
				"Windows 自带批量改名只会硬加 (1)、(2) 括号，macOS 访达也无法把正则、大小写和补零编号串联起来。Rename.Tools 把专业桌面级规则链直接搬进浏览器。",
			benefits: [
				{
					icon: "layers",
					title: "7 种规则自由串联",
					desc: "把查找替换、前后缀插入、正则捕获组、补零序号、大小写转换、清理和自定义 JS 按顺序组合，一次处理完毕。",
				},
				{
					icon: "eye",
					title: "逐字符实时对比与冲突预警",
					desc: "还没改动磁盘前，每一处增删都以高亮 Diff 呈现，自动拦截重名覆盖和系统非法字符。",
				},
				{
					icon: "shield",
					title: "100% 本地运行，绝不上传文件",
					desc: "通过浏览器本地文件接口直接操作，私人照片、代码和文档不离开设备，也不需要上传或下载 ZIP。",
				},
				{
					icon: "undo",
					title: "一键撤销与反向回滚脚本",
					desc: "改完发现规则有偏差可立即一键撤销，执行前还可导出反向 Bash 还原脚本，零心理负担。",
				},
				{
					icon: "terminal",
					title: "全平台脚本导出",
					desc: "使用 Safari、Firefox 或需要给服务器/团队复现时，可一键导出 Bash、PowerShell、JSON 或 CSV。",
				},
				{
					icon: "sparkles",
					title: "支持元数据与扩展名保护",
					desc: "支持读取照片 EXIF 日期与音频标签；默认「名称」作用域牢牢保护扩展名，不会把文件改坏。",
				},
			],
			workflowsBadge: "完整实操步骤",
			workflowsTitle: "如何一次批量修改多个文件名（4 个高频套路）",
			workflowsDesc:
				"无论是整理相册、规范项目素材还是归档客户文档，下面这 4 套方法能覆盖绝大多数日常重命名需求。",
			workflows: [
				{
					title: "批量加前缀/后缀，或统一清理文件名空格",
					body: [
						"最常见的多文件改名需求，是在保留原有文件名含义的前提下，统一添加项目前缀、日期或审阅后缀，或把空格批量换成下划线与连字符。",
						"把作用域保持在「名称」，规则就只会改动扩展名之前的部分，确保 .pdf、.jpg、.docx 等文件类型不受影响。",
					],
					steps: [
						"打开 Rename.Tools 并导入目标文件夹（也可先点示例模式试用）。",
						"保持作用域为「名称」，保护扩展名不被误改。",
						"添加「添加/插入」加前后缀，或添加「查找替换」把空格替换为 _ 或 -。",
						"核对右侧预览确认无重名冲突，点击「执行重命名」。",
					],
					examples: [
						{
							before: "proposal.pdf",
							after: "client-a_proposal_review.pdf",
							note: "开头插入 client-a_，扩展名前插入 _review。",
						},
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "查找替换：将普通空格全部替换为下划线 _。",
						},
					],
				},
				{
					title: "批量重新编号，或给原有数字补零对齐排序",
					body: [
						"相机照片、截图和导出素材常常带有不规则编号（如 photo1.jpg、photo10.jpg、IMG_0421.jpg），如果不补零，很多系统会把 photo10 排在 photo2 前面。",
						"用「序号」规则既可以按日期模板重新生成三位补零序号（2026-05-22_001_tokyo.jpg），也可以开启「保留原编号」只把原数字补足三位（001_photo.jpg）。",
					],
					steps: [
						"添加「序号」规则，设置起始值 1、步长 1、补零位数 3。",
						"填写模板（如 2026-05-22_{n}_tokyo），或勾选「保留原编号」对现有数字补零。",
						"在预览中核对排序结果无误后执行。",
					],
					examples: [
						{
							before: "IMG_0421.jpg",
							after: "2026-05-22_001_tokyo.jpg",
							note: "固定日期 + 三位补零序号 + 地点标签。",
						},
						{
							before: "photo10.jpg",
							after: "010_photo.jpg",
							note: "保留原数字并自动补足三位。",
						},
					],
				},
				{
					title: "用正则表达式批量重排日期与提取关键片段",
					body: [
						"当文件名里的日期、剧集编号或客户标识位置错乱时，普通替换就力不从心了。正则捕获组可以在一条规则里重新排列各部分顺序，同时自动跳过不匹配的文件。",
						"配合实时字符级高亮预览，你可以边调正则边看结果，无需担心写错表达式误伤文件。",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "正则 ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1，再把空格换成 _。",
						},
						{
							before: "breaking.bad.s01e01.720p.mkv",
							after: "Breaking Bad S01E01.mkv",
							note: "串联正则提取、点号换空格与首字母大写规则。",
						},
					],
				},
				{
					title: "按浏览器选择「本地直改」或「脚本导出」",
					body: [
						"在桌面版 Chrome、Edge、Brave 和 Arc 中，授权文件夹后即可直接原地修改，并支持当前会话一键撤销。",
						"如果使用 Safari、Firefox 或受限办公电脑，可以在示例模式下完成规则验证后导出 Bash（.sh）或 PowerShell（.ps1）脚本，检查无误后在本地目录运行。",
					],
					steps: [
						"先确认预览顶部「冲突」计数为 0。",
						"Chrome / Edge 用户直接点击「执行重命名」（可随时点击撤销）。",
						"Safari / Firefox 用户点击「导出脚本」，选择 Bash 或 PowerShell 后到目标文件夹运行。",
					],
				},
			],
			relatedBadge: "场景延伸",
			relatedTitle: "更多常用重命名场景与教程",
			relatedLinks: [
				{
					href: "/rename-pdf",
					label: "如何重命名 PDF 文件",
					desc: "针对发票、合同与扫描件的零上传 PDF 重命名方案。",
				},
				{
					href: "/",
					label: "在线批量重命名工具",
					desc: "查看本地浏览器重命名与云端工具、桌面软件的完整对比。",
				},
				{
					href: "/guides/regex-batch-rename",
					label: "正则批量重命名指南",
					desc: "实测可用的日期重排、版本标签与媒体文件正则配方。",
				},
				{
					href: "/guides/sequence-file-numbering",
					label: "文件批量序号命名指南",
					desc: "补零对齐、自定义起始值与保留原编号详解。",
				},
			],
			ctaTitle: "免安装，几秒钟搞定批量文件重命名。",
			ctaDesc: "先用示例文件名放心体验，再导入真实文件夹原地处理。免费开源，100% 本地隐私。",
			ctaButton: "打开文件重命名工作台",
			ctaSubtext: "永久免费 · 零上传 · 支持 Windows / Mac / Linux",
			faqTitle: "文件重命名常见问题",
			faqSubtitle: "关于 Windows、Mac 及在线批量修改文件名的实用解答。",
			faqs: [
				{
					q: "修改单个文件名最快的快捷键是什么？",
					a: "Windows 选中文件后按 F2（按 Tab 可直接切到下一个文件继续改）；macOS 在访达选中后按回车键（Return）。",
				},
				{
					q: "如何一次重命名多个文件，避免 Windows 自动加 (1)、(2)？",
					a: "Windows 资源管理器自带多选改名必然会加括号编号。想要自定义前缀、001 补零编号、正则替换或大小写规范，可以直接把文件夹拖进 Rename.Tools，预览确认后一键修改。",
				},
				{
					q: "在浏览器里“在线重命名文件”安全吗？",
					a: "使用 Rename.Tools 非常安全，因为文件根本不会上传到网络。所有规则计算和重命名都在本地浏览器内完成，并自带冲突检测和撤销功能。",
				},
				{
					q: "重命名文件会损坏文件或改变格式吗？",
					a: "只改文件名主体不会影响文件内容；只有误改扩展名（如把 .png 改成 .pdf）才可能导致无法打开。Rename.Tools 默认锁定「名称」作用域，自动保护扩展名。",
				},
				{
					q: "一次最多可以批量重命名多少个文件？",
					a: "单批处理几千个本地文件都很流畅。由于不涉及文件上传和压缩，实时预览和执行速度都非常快。",
				},
				{
					q: "使用 Safari、Firefox 或 Linux 怎么办？",
					a: "Rename.Tools 跨平台支持 Windows、macOS 与 Linux。桌面 Chromium 浏览器支持原地直改，Safari 和 Firefox 用户可以预览规则并一键导出 Bash 或 PowerShell 脚本本地执行。",
				},
			],
			beforeLabel: "修改前",
			afterLabel: "修改后",
			homeLabel: "首页",
		},
		ja: {
			seoTitle: "ファイル名を変更・一括リネームする方法（無料・ローカル）— Rename.Tools",
			seoDescription:
				"Windows・Mac・スマホでファイル名を変更する手順と、複数ファイルをブラウザでまとめて一括リネームする方法を解説。正規表現・連番・ライブプレビュー対応でアップロード不要。",
			breadcrumbLabel: "ファイル名を変更する方法",
			badge: "無料ローカルリネーム · 単体＆一括対応",
			h1: "ファイル名を変更・一括リネームする方法",
			heroLead:
				"1 つのファイル名を手早く変更したい場合も、複数ファイルをルールに沿って一括リネームしたい場合も。OS のショートカットと、アップロード不要のブラウザ一括リネームをまとめました。",
			heroPills: ["単体・複数ファイル対応", "7 種のルールチェーン", "100% ローカル・送信不要"],
			primaryCta: "一括リネームを開く",
			secondaryCta: "単体変更ショートカットへ",
			browserNote:
				"デスクトップ版 Chrome・Edge ではフォルダ内を直接リネームできます。Safari・Firefox ではプレビュー後に Bash / PowerShell スクリプトを出力できます。",
			quickSectionBadge: "クイック回答",
			quickSectionTitle: "Windows・Mac・スマホで 1 つのファイル名を変更する方法",
			quickSectionDesc:
				"ファイルが 1 つだけなら標準ショートカットが最速です。複数ファイルを規則的に一括変更したい場合は、そのまま下のワークフローへ進んでください。",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "エクスプローラーで F2 を押し、Tab で次のファイルへ連続移動できます。",
					steps: [
						"エクスプローラーでファイルをクリックして選択します。",
						"F2 キーを押します（または右クリック→名前の変更）。",
						"新しい名前を入力して Enter で確定します。",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Finder で Return を押すだけ。複数選択からの簡易置換にも対応しています。",
					steps: [
						"Finder でファイルを選択し、Return キーを押します。",
						"拡張子を除いた名前部分が選択されるので新しい名前を入力します。",
						"再度 Return を押して確定します。",
					],
				},
				{
					platform: "iPhone・iPad・Android",
					shortcut: "長押し",
					summary: "標準の「ファイル」アプリから長押しで名前変更できます。",
					steps: [
						"「ファイル」アプリ（iOS）または Files by Google（Android）を開きます。",
						"対象ファイルを長押し（または「…」をタップ）します。",
						"「名称変更」を選び、新しい名前を入力して完了します。",
					],
				},
			],
			benefitsBadge: "OS 標準機能の限界を超えて",
			benefitsTitle: "複数ファイルの一括リネームに Rename.Tools が選ばれる理由",
			benefitsDesc:
				"Windows の一括変更は (1)(2) の括弧が付いてしまい、Finder では正規表現や大文字小文字変換を組み合わせられません。Rename.Tools ならブラウザだけで高度なルールチェーンを組めます。",
			benefits: [
				{
					icon: "layers",
					title: "7 種類のルールを自由に連結",
					desc: "検索置換、接頭辞・接尾辞、正規表現、ゼロ埋め連番、大文字小文字変換、削除、カスタム JS を順番に組み合わせられます。",
				},
				{
					icon: "eye",
					title: "リアルタイム差分と重複アラート",
					desc: "実行前に全ファイルの変更前後を文字単位で確認でき、重複名や禁止文字を自動で検知します。",
				},
				{
					icon: "shield",
					title: "完全ローカル処理・アップロード不要",
					desc: "ブラウザ内で直接処理するため、プライベートな写真や仕事用ドキュメントも外部へ送信されません。",
				},
				{
					icon: "undo",
					title: "ワンクリック復元と Undo スクリプト",
					desc: "実行後すぐに元へ戻せるほか、事前に復元用 Bash スクリプトを書き出して安全に作業できます。",
				},
				{
					icon: "terminal",
					title: "あらゆる環境で使えるスクリプト出力",
					desc: "Safari・Firefox やサーバー作業でも、プレビュー確認後に Bash / PowerShell / JSON / CSV を出力できます。",
				},
				{
					icon: "sparkles",
					title: "メタデータ活用と拡張子保護",
					desc: "写真 EXIF 日付や音楽タグに対応。標準で「名前」範囲が選択されるため拡張子を壊しません。",
				},
			],
			workflowsBadge: "ステップ別ガイド",
			workflowsTitle: "複数のファイル名をまとめてきれいにリネームする手順",
			workflowsDesc:
				"写真整理、案件資料の命名統一、ダウンロードファイルの整形まで、現場で頻出する 4 パターンを紹介します。",
			workflows: [
				{
					title: "接頭辞・接尾辞の追加とスペースの一括整理",
					body: [
						"元のファイル名を活かしつつ案件名やステータスを付けたり、スペースをアンダースコアやハイフンに統一する最も定番の作業です。適用範囲を「名前」に保てば拡張子は安全です。",
					],
					steps: [
						"Rename.Tools を開き、フォルダを選択（またはサンプルモードで試用）します。",
						"適用範囲が「名前」であることを確認します。",
						"「挿入」で接頭辞・接尾辞を追加するか、「検索置換」でスペースを _ や - に変更します。",
						"プレビューで重複がないことを確認し、実行します。",
					],
					examples: [
						{
							before: "proposal.pdf",
							after: "client-a_proposal_review.pdf",
							note: "先頭に client-a_、拡張子の前に _review を追加。",
						},
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "スペースをすべて _ に置換。",
						},
					],
				},
				{
					title: "ゼロ埋め連番の付与と既存番号の桁揃え",
					body: [
						"photo1.jpg と photo10.jpg が混在すると並び順が崩れがちです。「連番」ルールで 001・002 のように桁を揃えるか、既存番号を保持したままゼロ埋めできます。",
					],
					steps: [
						"「連番」ルールを追加し、開始値 1・ゼロ埋め 3 桁を設定します。",
						"テンプレート（例: 2026-05-22_{n}_tokyo）を入力するか、「元の番号を保持」をオンにします。",
						"並び順をプレビューで確認してから適用します。",
					],
					examples: [
						{
							before: "IMG_0421.jpg",
							after: "2026-05-22_001_tokyo.jpg",
							note: "日付・3 桁連番・タグを一括適用。",
						},
						{
							before: "photo10.jpg",
							after: "010_photo.jpg",
							note: "元の数字を保持したまま 3 桁にゼロ埋め。",
						},
					],
				},
				{
					title: "正規表現で日付の並べ替えや不要文字列の抽出",
					body: [
						"日付の位置移動や動画ファイル名の整形には正規表現のキャプチャグループが活躍します。リアルタイム差分を見ながら安全にパターンを調整できます。",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "正規表現 ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1 + スペース置換。",
						},
						{
							before: "breaking.bad.s01e01.720p.mkv",
							after: "Breaking Bad S01E01.mkv",
							note: "正規表現・ドット置換・タイトルケースを連結。",
						},
					],
				},
				{
					title: "直接リネームまたはスクリプト出力を使い分ける",
					body: [
						"Chrome・Edge・Brave・Arc ならその場で直接リネームでき、ワンクリックで元に戻せます。Safari・Firefox・端末制限環境では Bash（.sh）または PowerShell（.ps1）を書き出して安全に実行できます。",
					],
					steps: [
						"プレビューの衝突件数が 0 であることを確認します。",
						"Chrome / Edge ではそのまま「適用」をクリックしてローカル更新します。",
						"Safari / Firefox ではスクリプトを出力し、内容を確認して対象フォルダで実行します。",
					],
				},
			],
			relatedBadge: "目的別ワークフロー",
			relatedTitle: "さらに役立つリネームガイド",
			relatedLinks: [
				{
					href: "/rename-pdf",
					label: "PDF ファイル名を変更する方法",
					desc: "請求書・契約書・スキャン PDF をアップロード不要で一括整理。",
				},
				{
					href: "/",
					label: "オンライン一括ファイル名変更",
					desc: "クラウドツール・デスクトップアプリとの比較と全機能紹介。",
				},
				{
					href: "/guides/regex-batch-rename",
					label: "正規表現リネームガイド",
					desc: "日付移動やメディア整理に使える検証済みパターン集。",
				},
				{
					href: "/guides/sequence-file-numbering",
					label: "連番リネームガイド",
					desc: "ゼロ埋め・開始番号・既存番号保持の詳しい使い方。",
				},
			],
			ctaTitle: "インストール不要で、ファイル名を数秒で一括変更。",
			ctaDesc:
				"サンプル名で気軽に試してからローカルフォルダへ適用できます。無料・オープンソース・完全ローカル。",
			ctaButton: "リネームツールを開く",
			ctaSubtext: "ずっと無料 · アップロード不要 · Windows / Mac / Linux 対応",
			faqTitle: "ファイル名変更のよくある質問",
			faqSubtitle: "Windows・Mac・ブラウザでの安全なファイル名変更に関する質問。",
			faqs: [
				{
					q: "1 つのファイル名を変更する一番速い方法は？",
					a: "Windows はファイルを選んで F2、Mac は Finder で選んで Return キーを押すのが最速です。",
				},
				{
					q: "Windows で (1)(2) を付けずに複数ファイルを一括変更するには？",
					a: "エクスプローラー標準では括弧付き連番になります。001 のようなゼロ埋め連番や接頭辞・正規表現を使いたい場合は Rename.Tools でフォルダを開いて一括変更してください。",
				},
				{
					q: "ブラウザ上でリネームしても安全ですか？",
					a: "はい。Rename.Tools はファイルをサーバーへ送信せず、すべて端末内のブラウザで完結します。重複チェックと元に戻す機能も備えています。",
				},
				{
					q: "ファイル名を変更するとファイルが壊れることはありますか？",
					a: "名前部分の変更だけで中身が壊れることはありません。拡張子を変えると開けなくなることがあるため、Rename.Tools では標準で拡張子を保護しています。",
				},
				{
					q: "一度に何件までリネームできますか？",
					a: "数千件のローカルファイルでも一括処理できます。アップロードや圧縮がないため高速にプレビュー・実行できます。",
				},
				{
					q: "Safari・Firefox・Linux でも使えますか？",
					a: "はい。デスクトップ版 Chromium 系では直接リネームでき、Safari や Firefox でもプレビュー確認後に Bash / PowerShell スクリプトを書き出して実行できます。",
				},
			],
			beforeLabel: "変更前",
			afterLabel: "変更後",
			homeLabel: "ホーム",
		},
		ko: {
			seoTitle: "파일 이름 바꾸기 및 일괄 변경 방법 (무료 로컬 도구) — Rename.Tools",
			seoDescription:
				"Windows, Mac, 모바일에서 파일 이름 바꾸는 방법과 여러 파일 이름을 브라우저에서 업로드 없이 한 번에 일괄 변경하는 방법을 확인하세요. 정규식·순번·실시간 미리보기 지원.",
			breadcrumbLabel: "파일 이름 바꾸기",
			badge: "무료 로컬 파일 이름 변경 · 단일 & 일괄",
			h1: "파일 이름 바꾸기 및 일괄 변경 방법",
			heroLead:
				"파일 하나를 빠르게 바꾸거나 수백 개 파일 이름을 규칙대로 한 번에 정리하고 싶을 때. 운영체제 단축키부터 업로드 없는 브라우저 일괄 변경까지 한 페이지에 담았습니다.",
			heroPills: ["단일·다중 파일 지원", "7가지 규칙 조합", "100% 로컬 · 업로드 없음"],
			primaryCta: "온라인 일괄 변경 열기",
			secondaryCta: "단일 파일 단축키 보기",
			browserNote:
				"데스크톱 Chrome·Edge에서는 로컬 폴더를 직접 변경할 수 있고, Safari·Firefox에서는 미리보기 후 Bash·PowerShell 스크립트를 내보낼 수 있습니다.",
			quickSectionBadge: "빠른 답변",
			quickSectionTitle: "Windows, Mac, 모바일에서 파일 1개 이름 바꾸기",
			quickSectionDesc:
				"파일 하나만 바꿀 때는 기본 단축키가 가장 빠릅니다. 여러 파일을 일정한 패턴으로 일괄 변경하려면 아래 일괄 작업 가이드를 활용하세요.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "파일 탐색기에서 F2를 누르고 Tab으로 다음 파일로 바로 이동할 수 있습니다.",
					steps: [
						"파일 탐색기에서 대상 파일을 한 번 클릭합니다.",
						"F2 키를 누르거나 우클릭 후 이름 바꾸기를 선택합니다.",
						"새 이름을 입력하고 Enter를 누릅니다.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Finder에서 Return 키로 단일 변경, 다중 선택 우클릭으로 기본 치환이 가능합니다.",
					steps: [
						"Finder에서 파일을 선택하고 Return 키를 누릅니다.",
						"확장자를 제외한 파일명만 선택되므로 새 이름을 입력합니다.",
						"다시 Return을 눌러 확정합니다.",
					],
				},
				{
					platform: "iPhone · iPad · Android",
					shortcut: "길게 누르기",
					summary: "기본 파일 앱에서 길게 눌러 이름을 수정합니다.",
					steps: [
						"iOS [파일] 앱 또는 Android 파일 관리자를 엽니다.",
						"파일을 길게 누르거나 점 세 개 메뉴를 탭합니다.",
						"[이름 변경]을 눌러 새 이름을 입력하고 저장합니다.",
					],
				},
			],
			benefitsBadge: "OS 기본 기능 그 이상",
			benefitsTitle: "여러 파일 이름을 한 번에 바꿀 때 Rename.Tools가 편한 이유",
			benefitsDesc:
				"Windows 기본 일괄 변경은 (1), (2) 괄호가 강제로 붙고 macOS Finder는 정규식·대소문자·순번을 조합하기 어렵습니다. Rename.Tools는 설치 없이 브라우저에서 모든 규칙을 연결합니다.",
			benefits: [
				{
					icon: "layers",
					title: "7가지 규칙을 순서대로 연결",
					desc: "찾기/바꾸기, 접두사/접미사, 정규식 캡처 그룹, 0 채우기 순번, 대소문자 변환, 삭제, 커스텀 JS를 한 번에 조합합니다.",
				},
				{
					icon: "eye",
					title: "실시간 문자 Diff 및 충돌 감지",
					desc: "디스크를 수정하기 전에 변경 전후를 실시간 비교하고 중복 파일명과 금지 문자를 미리 차단합니다.",
				},
				{
					icon: "shield",
					title: "100% 로컬 처리 — 업로드 없음",
					desc: "모든 처리가 브라우저 안에서 이루어져 개인 사진, 코드, 문서가 서버로 전송되지 않습니다.",
				},
				{
					icon: "undo",
					title: "원클릭 되돌리기 & 역실행 스크립트",
					desc: "실행 후 마음에 들지 않으면 바로 되돌리거나 사전 복구용 Bash 스크립트를 내보낼 수 있습니다.",
				},
				{
					icon: "terminal",
					title: "모든 OS를 위한 스크립트 내보내기",
					desc: "Safari·Firefox나 원격 서버 작업에서도 미리보기 확인 후 Bash, PowerShell, JSON, CSV를 내보낼 수 있습니다.",
				},
				{
					icon: "sparkles",
					title: "메타데이터 및 확장자 안전 보호",
					desc: "사진 EXIF 촬영일과 오디오 태그를 지원하며 기본 [이름] 범위로 확장자 손상을 방지합니다.",
				},
			],
			workflowsBadge: "단계별 실전 가이드",
			workflowsTitle: "여러 파일 이름을 깔끔하게 한 번에 바꾸는 4가지 패턴",
			workflowsDesc:
				"사진 정리부터 프로젝트 리소스 표준화까지 가장 많이 쓰이는 4가지 워크플로우입니다.",
			workflows: [
				{
					title: "접두사·접미사 일괄 추가 및 공백 정리",
					body: [
						"기존 파일 이름을 유지하면서 프로젝트 접두사나 검수 접미사를 붙이거나, 공백을 밑줄(_)·하이픈(-)으로 통일하는 가장 흔한 작업입니다. 범위를 [이름]으로 유지하면 확장자가 안전하게 보존됩니다.",
					],
					steps: [
						"Rename.Tools를 열고 폴더를 불러오거나 샘플 모드로 먼저 테스트합니다.",
						"범위가 [이름]인지 확인합니다.",
						"[추가/삽입]으로 접두사·접미사를 붙이거나 [찾기/바꾸기]로 공백을 바꿉니다.",
						"실시간 미리보기 확인 후 실행합니다.",
					],
					examples: [
						{
							before: "proposal.pdf",
							after: "client-a_proposal_review.pdf",
							note: "앞에 client-a_, 확장자 앞에 _review 삽입.",
						},
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "공백을 모두 밑줄(_)로 교체.",
						},
					],
				},
				{
					title: "순번 일괄 부여 및 기존 번호 자릿수 맞추기",
					body: [
						"photo1.jpg와 photo10.jpg가 섞여 있으면 정렬이 꼬입니다. 3자리 0 채우기(001, 002)로 새로 번호를 매기거나 기존 숫자를 유지한 채 자릿수만 맞출 수 있습니다.",
					],
					steps: [
						"[순번] 규칙을 추가하고 시작값 1, 0 채우기 3을 설정합니다.",
						"템플릿(예: 2026-05-22_{n}_tokyo)을 입력하거나 [기존 번호 유지]를 켭니다.",
						"미리보기에서 정렬 순서를 확인한 뒤 적용합니다.",
					],
					examples: [
						{
							before: "IMG_0421.jpg",
							after: "2026-05-22_001_tokyo.jpg",
							note: "고정 날짜 + 3자리 순번 + 태그.",
						},
						{
							before: "photo10.jpg",
							after: "010_photo.jpg",
							note: "기존 숫자를 유지하며 3자리로 맞춤.",
						},
					],
				},
				{
					title: "정규식으로 날짜 순서 재배치 및 패턴 추출",
					body: [
						"날짜나 에피소드 번호 위치를 옮겨야 할 때는 정규식 캡처 그룹이 가장 강력합니다. 실시간 하이라이트를 보면서 안전하게 식을 다듬을 수 있습니다.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "정규식 ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1 후 공백을 _로 변경.",
						},
						{
							before: "breaking.bad.s01e01.720p.mkv",
							after: "Breaking Bad S01E01.mkv",
							note: "정규식 추출 + 점 치환 + 제목 대소문자 규칙 조합.",
						},
					],
				},
				{
					title: "직접 로컬 변경과 스크립트 내보내기 선택",
					body: [
						"데스크톱 Chrome·Edge·Brave·Arc에서는 폴더 권한 승인 후 바로 로컬 이름을 바꾸고 즉시 되돌릴 수 있습니다. Safari·Firefox에서는 미리보기 후 Bash(.sh) 또는 PowerShell(.ps1) 스크립트를 내려받아 실행하세요.",
					],
					steps: [
						"미리보기 필터에서 충돌 수가 0인지 확인합니다.",
						"Chrome·Edge에서는 바로 실행 버튼을 눌러 로컬 파일을 업데이트합니다.",
						"Safari·Firefox에서는 스크립트를 내보내 대상 폴더에서 실행합니다.",
					],
				},
			],
			relatedBadge: "추천 워크플로우",
			relatedTitle: "관련 파일 이름 변경 가이드",
			relatedLinks: [
				{
					href: "/rename-pdf",
					label: "PDF 파일 이름 바꾸기",
					desc: "청구서·계약서·스캔 PDF를 업로드 없이 안전하게 일괄 정리.",
				},
				{
					href: "/",
					label: "온라인 일괄 파일 이름 변경",
					desc: "클라우드 도구·데스크톱 앱 비교 및 전체 기능 소개.",
				},
				{
					href: "/guides/regex-batch-rename",
					label: "정규식 일괄 변경 가이드",
					desc: "날짜 이동과 미디어 정리에 바로 쓰는 검증된 정규식 예제.",
				},
				{
					href: "/guides/sequence-file-numbering",
					label: "파일 순번 매기기 가이드",
					desc: "0 채우기, 시작 번호, 기존 번호 유지 옵션 상세 안내.",
				},
			],
			ctaTitle: "설치 없이 몇 초 만에 파일 이름을 정리하세요.",
			ctaDesc:
				"샘플 파일명으로 안전하게 테스트한 뒤 실제 폴더에 바로 적용할 수 있습니다. 무료, 오픈소스, 100% 로컬.",
			ctaButton: "파일 이름 변경 도구 열기",
			ctaSubtext: "평생 무료 · 업로드 없음 · Windows / Mac / Linux 지원",
			faqTitle: "파일 이름 바꾸기 자주 묻는 질문",
			faqSubtitle: "Windows, Mac 및 브라우저에서 안전하게 파일명을 변경하는 방법 안내.",
			faqs: [
				{
					q: "파일 하나 이름을 바꾸는 가장 빠른 방법은 무엇인가요?",
					a: "Windows에서는 파일을 선택하고 F2, macOS Finder에서는 Return 키를 누르는 것이 가장 빠릅니다.",
				},
				{
					q: "Windows에서 (1), (2) 없이 여러 파일 이름을 바꾸려면?",
					a: "탐색기 기본 기능은 괄호 번호가 붙습니다. 001 형식 순번, 접두사, 정규식을 쓰려면 Rename.Tools에서 폴더를 열어 미리보기 후 한 번에 변경하세요.",
				},
				{
					q: "브라우저에서 온라인으로 파일 이름을 바꿔도 안전한가요?",
					a: "네. Rename.Tools는 파일을 온라인으로 업로드하지 않고 브라우저 로컬에서 직접 처리하며 충돌 감지와 되돌리기를 지원합니다.",
				},
				{
					q: "파일 이름을 바꾸면 파일이 손상되나요?",
					a: "이름 본문만 바꾸면 파일 내용은 변하지 않습니다. 확장자를 잘못 바꾸지 않도록 Rename.Tools는 기본으로 [이름] 범위를 잠가 확장자를 보호합니다.",
				},
				{
					q: "한 번에 몇 개 파일까지 변경할 수 있나요?",
					a: "수천 개 파일도 한 번에 처리할 수 있습니다. 업로드나 압축 과정이 없어 대용량 폴더도 빠르게 미리보고 실행할 수 있습니다.",
				},
				{
					q: "Safari, Firefox, Linux에서도 사용할 수 있나요?",
					a: "네. 데스크톱 Chromium 브라우저에서는 직접 변경되며, Safari와 Firefox 사용자는 미리보기 후 Bash 또는 PowerShell 스크립트를 내보내 실행할 수 있습니다.",
				},
			],
			beforeLabel: "변경 전",
			afterLabel: "변경 후",
			homeLabel: "홈",
		},
		de: {
			seoTitle: "Dateien umbenennen (Einzeln & Stapel, kostenlos lokal) — Rename.Tools",
			seoDescription:
				"Erfahre, wie du einzelne Dateien unter Windows, Mac und Mobilgeräten umbenennst oder mehrere Dateien gleichzeitig lokal im Browser mit Regex, Sequenzen und Vorschau umbenennst.",
			breadcrumbLabel: "Dateien umbenennen",
			badge: "Kostenloser lokaler Renamer · Einzeln & Stapel",
			h1: "Dateien umbenennen",
			heroLead:
				"Ob eine einzelne Datei unter Windows oder Mac oder hunderte Dateien gleichzeitig im Stapel: Hier findest du die schnellsten Tastenkürzel und eine lokale Live-Werkbank ohne Upload.",
			heroPills: [
				"Einzeln & Mehrere Dateien",
				"7 kombinierbare Regeln",
				"100 % lokal · Kein Upload",
			],
			primaryCta: "Dateien online umbenennen",
			secondaryCta: "Tastenkürzel für 1 Datei",
			browserNote:
				"Direktes Umbenennen lokaler Ordner funktioniert in Desktop-Chrome und Edge. Safari, Firefox und Linux unterstützen Skript-Export (Bash/PowerShell).",
			quickSectionBadge: "Schnellantwort",
			quickSectionTitle: "So benennst du eine einzelne Datei unter Windows, Mac oder Handy um",
			quickSectionDesc:
				"Für eine einzelne Datei genügen die eingebauten Kürzel deines Systems. Für ganze Ordner mit festen Mustern nutze die Stapel-Workflows weiter unten.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "Per F2 umbenennen und mit Tab direkt zur nächsten Datei springen.",
					steps: [
						"Markiere die Datei im Datei-Explorer mit einem Klick.",
						"Drücke F2 (oder Rechtsklick → Umbenennen).",
						"Tippe den neuen Namen ein und drücke Enter.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Einzelne Dateien per Return; mehrere markieren für einfache Ersetzungen.",
					steps: [
						"Wähle die Datei im Finder und drücke Return.",
						"Gib den neuen Namen ein – die Dateiendung bleibt geschützt.",
						"Bestätige erneut mit Return.",
					],
				},
				{
					platform: "iPhone, iPad & Android",
					shortcut: "Gedrückt halten",
					summary: "Direkt in der Dateien-App oder in Files by Google.",
					steps: [
						"Öffne die Dateien-App (iOS) oder Files by Google (Android).",
						"Halte die Datei gedrückt oder tippe auf das Drei-Punkte-Menü.",
						"Wähle Umbenennen, gib den neuen Namen ein und speichere.",
					],
				},
			],
			benefitsBadge: "Mehr als die OS-Bordmittel",
			benefitsTitle: "Warum mehrere Dateien mit Rename.Tools einfacher umbenannt werden",
			benefitsDesc:
				"Windows hängt beim Mehrfach-Umbenennen immer (1), (2) an und der Finder beherrscht keine kombinierten Regex- und Groß-/Kleinschreibungsregeln. Rename.Tools bringt volle Regelketten direkt in den Browser.",
			benefits: [
				{
					icon: "layers",
					title: "7 Regeltypen frei kombinierbar",
					desc: "Kette Suchen & Ersetzen, Präfix/Suffix, Regex-Gruppen, Nummerierung, Groß-/Kleinschreibung, Bereinigung und eigenes JavaScript.",
				},
				{
					icon: "eye",
					title: "Live-Diff & Konfliktwarnung",
					desc: "Sieh jede Änderung zeichengenau vorab. Doppelte Zielnamen und ungültige Zeichen werden automatisch erkannt.",
				},
				{
					icon: "shield",
					title: "100 % lokal – ohne Datei-Upload",
					desc: "Alles läuft über lokale Browser-APIs. Private Fotos, Code und Dokumente verlassen niemals deinen Rechner.",
				},
				{
					icon: "undo",
					title: "1-Klick-Undo & Rückgängig-Skript",
					desc: "Korrigiere versehentliche Durchläufe sofort per Undo oder exportiere vorab ein umgekehrtes Bash-Skript.",
				},
				{
					icon: "terminal",
					title: "Skript-Export für jedes System",
					desc: "In Safari, Firefox oder auf Servern exportierst du deine geprüfte Vorschau als Bash, PowerShell, JSON oder CSV.",
				},
				{
					icon: "sparkles",
					title: "Metadaten & geschützte Endungen",
					desc: "Nutze EXIF-Fotodaten und Audio-Tags; im Standardbereich „Name“ bleiben alle Dateiendungen sicher erhalten.",
				},
			],
			workflowsBadge: "Schritt-für-Schritt",
			workflowsTitle: "Mehrere Dateien gleichzeitig sauber umbenennen",
			workflowsDesc:
				"Vom Fotoarchiv über Projektordner bis zu Downloads decken diese vier Workflows fast jede Umbenennungsaufgabe ab.",
			workflows: [
				{
					title: "Präfixe, Suffixe hinzufügen und Leerzeichen bereinigen",
					body: [
						"Behalte aussagekräftige Originalnamen bei und ergänze Projektkürzel oder Status-Tags, oder ersetze Leerzeichen einheitlich durch Unterstriche und Bindestriche. Der Bereich „Name“ schützt alle Erweiterungen.",
					],
					steps: [
						"Öffne Rename.Tools und wähle einen Ordner (oder starte im Beispielmodus).",
						"Belasse den Bereich auf „Name“.",
						"Füge Einfügen-Regeln für Präfix/Suffix oder Suchen & Ersetzen für Leerzeichen hinzu.",
						"Prüfe die Vorschau auf Konflikte und wende die Regeln an.",
					],
					examples: [
						{
							before: "proposal.pdf",
							after: "client-a_proposal_review.pdf",
							note: "Präfix client-a_ am Anfang, Suffix _review vor der Erweiterung.",
						},
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "Leerzeichen durch Unterstriche ersetzen.",
						},
					],
				},
				{
					title: "Dateien durchnummerieren und Zahlen mit Nullen auffüllen",
					body: [
						"Ohne führende Nullen sortieren viele Systeme photo10.jpg vor photo2.jpg. Nutze Sequenzen für neue dreistellige Nummern oder fülle bestehende Zahlen automatisch auf.",
					],
					steps: [
						"Füge eine Sequenz-Regel mit Startwert 1 und 3-stelliger Auffüllung hinzu.",
						"Nutze eine Vorlage wie 2026-05-22_{n}_tokyo oder aktiviere „Ursprüngliche Nummern erhalten“.",
						"Prüfe die Sortierung in der Vorschau vor dem Ausführen.",
					],
					examples: [
						{
							before: "IMG_0421.jpg",
							after: "2026-05-22_001_tokyo.jpg",
							note: "Datum + dreistellige Sequenz + Orts-Tag.",
						},
						{
							before: "photo10.jpg",
							after: "010_photo.jpg",
							note: "Bestehende Nummer erhalten und dreistellig auffüllen.",
						},
					],
				},
				{
					title: "Datum per Regex verschieben und Muster neu ordnen",
					body: [
						"Mit Regex-Erfassungsgruppen stellst du Datumsangaben, Episodencodes oder Projekt-IDs in einem Schritt um und überspringst nicht passende Dateien automatisch.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "Regex ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1, danach Leerzeichen → _.",
						},
						{
							before: "breaking.bad.s01e01.720p.mkv",
							after: "Breaking Bad S01E01.mkv",
							note: "Regex-Extraktion + Punkte ersetzen + Titelschreibweise.",
						},
					],
				},
				{
					title: "Direkt im Browser umbenennen oder Skript exportieren",
					body: [
						"In Desktop-Chrome, Edge, Brave und Arc werden Dateien nach Freigabe direkt lokal umbenannt – inklusive Undo. In Safari, Firefox oder unter Linux exportierst du einfach ein Bash- (.sh) oder PowerShell-Skript (.ps1).",
					],
					steps: [
						"Stelle sicher, dass 0 Konflikte angezeigt werden.",
						"Klicke in Chrome/Edge auf Anwenden (Undo bleibt aktiv).",
						"Exportiere in Safari/Firefox das Skript und führe es im Zielordner aus.",
					],
				},
			],
			relatedBadge: "Weitere Workflows",
			relatedTitle: "Passende Anleitungen & Spezialseiten",
			relatedLinks: [
				{
					href: "/rename-pdf",
					label: "PDF-Dateien umbenennen",
					desc: "Rechnungen, Scans und Verträge ohne Cloud-Upload im Stapel organisieren.",
				},
				{
					href: "/",
					label: "Dateien stapelweise umbenennen",
					desc: "Vergleich von lokalem Browser-Tool, Cloud-Diensten und Desktop-Apps.",
				},
				{
					href: "/guides/regex-batch-rename",
					label: "Regex-Stapelumbenennung",
					desc: "Getestete Muster für Daten, Versionen und Mediendateien.",
				},
				{
					href: "/guides/sequence-file-numbering",
					label: "Dateien durchnummerieren",
					desc: "Führende Nullen, Startwerte und Erhalt vorhandener Zahlen.",
				},
			],
			ctaTitle: "Dateien in Sekunden umbenennen – ganz ohne Installation.",
			ctaDesc:
				"Teste deine Regeln mit Beispielnamen oder öffne direkt einen lokalen Ordner. Kostenlos, Open Source und 100 % privat.",
			ctaButton: "Datei-Renamer öffnen",
			ctaSubtext: "Dauerhaft kostenlos · Kein Upload · Windows, Mac & Linux",
			faqTitle: "FAQ zum Dateien umbenennen",
			faqSubtitle: "Antworten auf häufige Fragen unter Windows, Mac und im Browser.",
			faqs: [
				{
					q: "Was ist der schnellste Weg, eine einzelne Datei umzubenennen?",
					a: "Unter Windows die Datei markieren und F2 drücken; auf dem Mac im Finder auswählen und Return drücken.",
				},
				{
					q: "Wie benenne ich mehrere Dateien ohne (1), (2) um?",
					a: "Der Windows-Explorer fügt bei Mehrfachauswahl immer Klammern hinzu. Für Präfixe, 001-Nummerierung oder Regex öffne den Ordner direkt in Rename.Tools.",
				},
				{
					q: "Ist das Umbenennen im Browser wirklich sicher?",
					a: "Ja. Rename.Tools lädt keine Dateien hoch – alles läuft lokal in deinem Browser mit Live-Konfliktprüfung und Undo.",
				},
				{
					q: "Kann das Umbenennen eine Datei beschädigen?",
					a: "Das Ändern des Namens verändert niemals den Inhalt. Nur eine falsche Dateiendung verhindert das Öffnen – deshalb schützt Rename.Tools Erweiterungen standardmäßig.",
				},
				{
					q: "Wie viele Dateien kann ich gleichzeitig umbenennen?",
					a: "Du kannst tausende lokale Dateien in einem Durchgang umbenennen, ohne Upload- oder Größenbeschränkungen.",
				},
				{
					q: "Funktioniert das auch mit Safari, Firefox oder Linux?",
					a: "Ja. Desktop-Chromium-Browser schreiben direkt auf die Festplatte; in Safari und Firefox exportierst du geprüfte Bash- oder PowerShell-Skripte.",
				},
			],
			beforeLabel: "Vorher",
			afterLabel: "Nachher",
			homeLabel: "Startseite",
		},
		fr: {
			seoTitle: "Comment renommer des fichiers (en ligne & par lot, gratuit) — Rename.Tools",
			seoDescription:
				"Découvrez comment renommer un fichier ou renommer plusieurs fichiers à la fois sur Windows, Mac et directement dans votre navigateur. Gratuit, local, regex, numérotation et aperçu en direct.",
			breadcrumbLabel: "Comment renommer des fichiers",
			badge: "Renommeur local gratuit · Seul & par lot",
			h1: "Comment renommer des fichiers",
			heroLead:
				"Besoin de renommer un seul fichier sur Windows ou Mac, ou de renommer plusieurs fichiers en masse sans rien téléverser ? Retrouvez les raccourcis système et l’atelier local ci-dessous.",
			heroPills: ["Fichier unique & par lot", "7 règles combinables", "100 % local · Zéro envoi"],
			primaryCta: "Renommer en ligne",
			secondaryCta: "Raccourcis (1 fichier)",
			browserNote:
				"Le renommage direct fonctionne sur Chrome et Edge de bureau. Safari, Firefox et Linux disposent de l’export de scripts Bash et PowerShell.",
			quickSectionBadge: "Réponse rapide",
			quickSectionTitle: "Comment renommer un seul fichier sur Windows, Mac ou mobile",
			quickSectionDesc:
				"Pour un fichier isolé, le raccourci intégré suffit. Pour traiter des dizaines ou des milliers de fichiers avec des règles précises, utilisez les méthodes par lot ci-dessous.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "Sélectionnez le fichier, appuyez sur F2, puis Tab pour passer au suivant.",
					steps: [
						"Cliquez une fois sur le fichier dans l’Explorateur.",
						"Appuyez sur F2 (ou clic droit → Renommer).",
						"Saisissez le nouveau nom puis validez avec Entrée.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Entrée",
					summary: "Touche Retour pour un fichier, ou clic droit sur une sélection multiple.",
					steps: [
						"Sélectionnez le fichier dans le Finder puis appuyez sur Retour.",
						"Tapez le nom souhaité : l’extension reste protégée.",
						"Appuyez de nouveau sur Retour pour enregistrer.",
					],
				},
				{
					platform: "iPhone, iPad & Android",
					shortcut: "Appui long",
					summary: "Depuis l’app Fichiers (iOS) ou Files by Google.",
					steps: [
						"Ouvrez Fichiers (iOS) ou Files by Google (Android).",
						"Maintenez le doigt sur le fichier ou touchez le menu « … ».",
						"Touchez Renommer, saisissez le nom et confirmez.",
					],
				},
			],
			benefitsBadge: "Au-delà des limites du système",
			benefitsTitle: "Pourquoi renommer plusieurs fichiers à la fois avec Rename.Tools",
			benefitsDesc:
				"Windows ajoute forcément (1), (2) en sélection multiple et le Finder ne chaîne ni regex ni casse. Rename.Tools réunit toute la puissance d’un outil pro dans votre navigateur.",
			benefits: [
				{
					icon: "layers",
					title: "Chaînez 7 types de règles",
					desc: "Combinez rechercher/remplacer, préfixes, suffixes, regex, séquences, casse, nettoyage et JavaScript personnalisé.",
				},
				{
					icon: "eye",
					title: "Aperçu diff & alertes de conflit",
					desc: "Vérifiez chaque changement caractère par caractère. Les doublons et caractères interdits sont détectés automatiquement.",
				},
				{
					icon: "shield",
					title: "100 % local — aucun téléversement",
					desc: "Tout tourne dans votre navigateur via les API locales : vos photos, documents et codes restent sur votre machine.",
				},
				{
					icon: "undo",
					title: "Annulation en un clic",
					desc: "Revenez en arrière instantanément après exécution, ou exportez un script d’annulation Bash au préalable.",
				},
				{
					icon: "terminal",
					title: "Export de script multiplateforme",
					desc: "Sur Safari, Firefox ou serveur distant, exportez vos noms vérifiés en Bash, PowerShell, JSON ou CSV.",
				},
				{
					icon: "sparkles",
					title: "Métadonnées & extensions protégées",
					desc: "Exploitez les dates EXIF et tags audio tout en verrouillant les extensions grâce à la portée « Nom ».",
				},
			],
			workflowsBadge: "Guide étape par étape",
			workflowsTitle: "Comment renommer plusieurs fichiers à la fois proprement",
			workflowsDesc:
				"Photos de voyage, livrables clients ou dossiers de projet : ces quatre workflows couvrent presque tous les besoins quotidiens.",
			workflows: [
				{
					title: "Ajouter préfixes, suffixes et nettoyer les espaces",
					body: [
						"Ajoutez un préfixe projet ou un suffixe de version tout en conservant le nom d’origine, ou remplacez les espaces par des tirets bas. La portée « Nom » protège toujours vos extensions.",
					],
					steps: [
						"Ouvrez Rename.Tools et importez votre dossier (ou essayez le mode exemple).",
						"Laissez la portée sur « Nom ».",
						"Ajoutez une règle Insertion ou Rechercher & Remplacer pour les espaces.",
						"Vérifiez l’aperçu en direct puis appliquez.",
					],
					examples: [
						{
							before: "proposal.pdf",
							after: "client-a_proposal_review.pdf",
							note: "Préfixe client-a_ au début et suffixe _review avant l’extension.",
						},
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "Remplacer les espaces par des tirets bas (_).",
						},
					],
				},
				{
					title: "Numéroter séquentiellement et compléter les zéros",
					body: [
						"Sans zéros initiaux, photo10.jpg apparaît souvent avant photo2.jpg. Créez une nouvelle numérotation sur 3 chiffres ou conservez les numéros existants en les complétant automatiquement.",
					],
					steps: [
						"Ajoutez une règle Séquence (début 1, remplissage 3 chiffres).",
						"Utilisez un modèle tel que 2026-05-22_{n}_tokyo ou activez la conservation des numéros.",
						"Contrôlez l’ordre dans l’aperçu avant d’appliquer.",
					],
					examples: [
						{
							before: "IMG_0421.jpg",
							after: "2026-05-22_001_tokyo.jpg",
							note: "Date fixe + numéro à 3 chiffres + étiquette.",
						},
						{
							before: "photo10.jpg",
							after: "010_photo.jpg",
							note: "Numéro conservé et complété sur 3 chiffres.",
						},
					],
				},
				{
					title: "Réorganiser les dates et extraire des motifs avec regex",
					body: [
						"Les groupes de capture regex réordonnent dates, épisodes ou références en une règle tout en laissant intacts les fichiers qui ne correspondent pas.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "Regex ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1 puis espace → _.",
						},
						{
							before: "breaking.bad.s01e01.720p.mkv",
							after: "Breaking Bad S01E01.mkv",
							note: "Extraction regex + points en espaces + Casse Titre.",
						},
					],
				},
				{
					title: "Choisir renommage direct ou export de script",
					body: [
						"Sur Chrome, Edge, Brave et Arc de bureau, renommez directement vos fichiers locaux avec annulation intégrée. Sur Safari, Firefox ou Linux, exportez un script Bash (.sh) ou PowerShell (.ps1) vérifié.",
					],
					steps: [
						"Vérifiez que le compteur de conflits affiche 0.",
						"Sur Chrome/Edge, cliquez sur Appliquer (Annuler reste disponible).",
						"Sur Safari/Firefox, exportez le script puis exécutez-le dans votre dossier.",
					],
				},
			],
			relatedBadge: "Workflows dédiés",
			relatedTitle: "Autres guides pour gagner du temps",
			relatedLinks: [
				{
					href: "/rename-pdf",
					label: "Comment renommer un PDF",
					desc: "Renommez factures, contrats et PDF scannés en local sans téléversement.",
				},
				{
					href: "/",
					label: "Renommer des fichiers par lots",
					desc: "Comparez le renommage local dans le navigateur aux outils cloud et logiciels.",
				},
				{
					href: "/guides/regex-batch-rename",
					label: "Guide regex par lot",
					desc: "Recettes vérifiées pour dates, versions et médias.",
				},
				{
					href: "/guides/sequence-file-numbering",
					label: "Numérotation séquentielle",
					desc: "Zéros initiaux, départ personnalisé et conservation des numéros.",
				},
			],
			ctaTitle: "Renommez vos fichiers en quelques secondes, sans installation.",
			ctaDesc:
				"Testez avec des exemples ou ouvrez un dossier local. Gratuit, open source et 100 % privé.",
			ctaButton: "Ouvrir le renommeur",
			ctaSubtext: "Gratuit · Zéro envoi · Windows, Mac & Linux",
			faqTitle: "FAQ sur le renommage de fichiers",
			faqSubtitle: "Réponses aux questions clés sur Windows, Mac et en ligne.",
			faqs: [
				{
					q: "Quel est le moyen le plus rapide pour renommer un seul fichier ?",
					a: "Sélectionnez le fichier et appuyez sur F2 sous Windows, ou sur Retour dans le Finder sur macOS.",
				},
				{
					q: "Comment renommer plusieurs fichiers sans les numéros (1), (2) ?",
					a: "L’Explorateur Windows ajoute toujours des parenthèses. Pour des préfixes, une numérotation 001 ou des regex, ouvrez votre dossier dans Rename.Tools.",
				},
				{
					q: "Est-il sûr de renommer des fichiers en ligne dans le navigateur ?",
					a: "Avec Rename.Tools, oui : aucun fichier n’est envoyé sur Internet. Tout s’exécute localement avec détection de conflits et annulation.",
				},
				{
					q: "Renommer un fichier peut-il l’endommager ?",
					a: "Modifier le nom ne touche jamais au contenu. Seule une modification accidentelle de l’extension pose problème, c’est pourquoi Rename.Tools protège l’extension par défaut.",
				},
				{
					q: "Combien de fichiers puis-je renommer à la fois ?",
					a: "Des milliers en une seule opération, sans téléversement ni limite de taille.",
				},
				{
					q: "Et si j’utilise Safari, Firefox ou Linux ?",
					a: "Les navigateurs Chromium de bureau renomment directement ; Safari et Firefox permettent de prévisualiser et d’exporter des scripts Bash ou PowerShell prêts à l’emploi.",
				},
			],
			beforeLabel: "Avant",
			afterLabel: "Après",
			homeLabel: "Accueil",
		},
		es: {
			seoTitle: "Cómo renombrar archivos (online y por lotes, gratis) — Rename.Tools",
			seoDescription:
				"Aprende cómo renombrar un archivo o cambiar el nombre a varios archivos a la vez en Windows, Mac y tu navegador. Herramienta local gratuita con regex, secuencias y vista previa sin subir nada.",
			breadcrumbLabel: "Cómo renombrar archivos",
			badge: "Renombrador local gratis · Uno o por lotes",
			h1: "Cómo renombrar archivos",
			heroLead:
				"Tanto si solo quieres cambiar el nombre de un archivo en Windows o Mac como si necesitas renombrar cientos a la vez sin subir nada: aquí tienes los atajos y la mesa de trabajo en vivo.",
			heroPills: ["Uno o varios archivos", "7 reglas combinables", "100 % local · Sin subidas"],
			primaryCta: "Renombrar archivos online",
			secondaryCta: "Atajos para 1 archivo",
			browserNote:
				"El renombrado directo funciona en Chrome y Edge de escritorio. En Safari, Firefox y Linux puedes previsualizar y exportar scripts Bash o PowerShell.",
			quickSectionBadge: "Respuesta rápida",
			quickSectionTitle: "Cómo renombrar un solo archivo en Windows, Mac o móvil",
			quickSectionDesc:
				"Para un archivo individual bastan los atajos del sistema. Si necesitas renombrar decenas o miles de archivos con reglas claras, usa los flujos por lotes de abajo.",
			quickMethods: [
				{
					platform: "Windows 10 / 11",
					shortcut: "F2",
					summary: "Pulsa F2 en el Explorador y usa Tab para saltar al siguiente archivo.",
					steps: [
						"Haz clic una vez sobre el archivo en el Explorador.",
						"Pulsa F2 (o clic derecho → Cambiar nombre).",
						"Escribe el nuevo nombre y pulsa Enter.",
					],
				},
				{
					platform: "macOS Finder",
					shortcut: "Return",
					summary: "Pulsa Return para un archivo o selecciona varios para reemplazos básicos.",
					steps: [
						"Selecciona el archivo en Finder y pulsa Return.",
						"Escribe el nuevo nombre; la extensión queda protegida.",
						"Pulsa Return de nuevo para confirmar.",
					],
				},
				{
					platform: "iPhone, iPad y Android",
					shortcut: "Mantener pulsado",
					summary: "Desde la app Archivos (iOS) o Files de Google.",
					steps: [
						"Abre Archivos (iOS) o Files de Google (Android).",
						"Mantén pulsado el archivo o toca el menú de tres puntos.",
						"Toca Renombrar, introduce el nuevo nombre y guarda.",
					],
				},
			],
			benefitsBadge: "Más allá de los límites del sistema",
			benefitsTitle: "Por qué renombrar varios archivos a la vez con Rename.Tools",
			benefitsDesc:
				"Windows añade siempre (1), (2) al renombrar varios archivos y Finder no permite combinar regex, mayúsculas y secuencias. Rename.Tools trae cadenas de reglas profesionales al navegador.",
			benefits: [
				{
					icon: "layers",
					title: "Encadena 7 tipos de reglas",
					desc: "Combina buscar/reemplazar, prefijos, sufijos, regex, secuencias con ceros, estilos de mayúsculas, limpieza y JavaScript.",
				},
				{
					icon: "eye",
					title: "Vista previa en vivo y alertas de conflicto",
					desc: "Comprueba cada cambio carácter por carácter antes de tocar el disco. Los duplicados y caracteres inválidos se marcan al instante.",
				},
				{
					icon: "shield",
					title: "100 % local — cero subidas",
					desc: "Todo se ejecuta en tu navegador con API locales. Fotos, código y documentos nunca salen de tu equipo.",
				},
				{
					icon: "undo",
					title: "Deshacer en un clic",
					desc: "Revierte un lote completo al instante o exporta un script inverso Bash antes de ejecutar.",
				},
				{
					icon: "terminal",
					title: "Exportación de scripts para cualquier OS",
					desc: "En Safari, Firefox o servidores remotos, exporta tus cambios verificados en Bash, PowerShell, JSON o CSV.",
				},
				{
					icon: "sparkles",
					title: "Metadatos y protección de extensiones",
					desc: "Aprovecha fechas EXIF y etiquetas de audio mientras el ámbito «Nombre» protege todas las extensiones.",
				},
			],
			workflowsBadge: "Guía paso a paso",
			workflowsTitle: "Cómo renombrar varios archivos a la vez sin errores",
			workflowsDesc:
				"Desde ordenar fotos hasta estandarizar entregas de clientes, estos cuatro flujos cubren la mayoría de tareas reales.",
			workflows: [
				{
					title: "Añadir prefijos, sufijos y limpiar espacios en toda una carpeta",
					body: [
						"Conserva el nombre original añadiendo un prefijo de proyecto o sufijo de versión, o convierte espacios en guiones bajos y guiones. Mantener el ámbito en «Nombre» protege las extensiones.",
					],
					steps: [
						"Abre Rename.Tools y selecciona tu carpeta (o prueba el modo de ejemplo).",
						"Deja el ámbito en «Nombre».",
						"Añade reglas de Insertar o Buscar y reemplazar para los espacios.",
						"Revisa la vista previa y aplica los cambios.",
					],
					examples: [
						{
							before: "proposal.pdf",
							after: "client-a_proposal_review.pdf",
							note: "Prefijo client-a_ al inicio y sufijo _review antes de la extensión.",
						},
						{
							before: "Quarterly Report 2026.pdf",
							after: "Quarterly_Report_2026.pdf",
							note: "Reemplazar espacios por guiones bajos (_).",
						},
					],
				},
				{
					title: "Numerar archivos en secuencia y rellenar números con ceros",
					body: [
						"Sin ceros iniciales, photo10.jpg suele ordenarse antes que photo2.jpg. Usa secuencias de 3 dígitos o conserva los números originales rellenándolos automáticamente.",
					],
					steps: [
						"Añade una regla Secuencia con inicio 1 y relleno de 3 dígitos.",
						"Usa una plantilla como 2026-05-22_{n}_tokyo o activa Conservar números originales.",
						"Verifica el orden en la vista previa antes de aplicar.",
					],
					examples: [
						{
							before: "IMG_0421.jpg",
							after: "2026-05-22_001_tokyo.jpg",
							note: "Fecha fija + numeración de 3 dígitos + etiqueta.",
						},
						{
							before: "photo10.jpg",
							after: "010_photo.jpg",
							note: "Conserva el número original con 3 dígitos.",
						},
					],
				},
				{
					title: "Reordenar fechas y extraer patrones con expresiones regulares",
					body: [
						"Los grupos de captura regex reorganizan fechas, episodios o códigos en una sola regla sin afectar a los archivos que no coincidan.",
					],
					examples: [
						{
							before: "2026-05-22 invoice client-a.pdf",
							after: "invoice_client-a_2026-05-22.pdf",
							note: "Regex ^(\\d{4}-\\d{2}-\\d{2})\\s+(.+)$ → $2_$1 y espacio → _.",
						},
						{
							before: "breaking.bad.s01e01.720p.mkv",
							after: "Breaking Bad S01E01.mkv",
							note: "Extracción regex + puntos a espacios + Mayúscula Inicial.",
						},
					],
				},
				{
					title: "Renombrado directo en navegador o exportación de script",
					body: [
						"En Chrome, Edge, Brave y Arc de escritorio renombra localmente al instante con opción de Deshacer. En Safari, Firefox o Linux exporta un script Bash (.sh) o PowerShell (.ps1) verificado.",
					],
					steps: [
						"Comprueba que el contador de conflictos marque 0.",
						"En Chrome/Edge haz clic en Aplicar (Deshacer permanece disponible).",
						"En Safari/Firefox exporta el script y ejecútalo dentro de la carpeta destino.",
					],
				},
			],
			relatedBadge: "Flujos especializados",
			relatedTitle: "Más guías para renombrar más rápido",
			relatedLinks: [
				{
					href: "/rename-pdf",
					label: "Cómo cambiar el nombre de un PDF",
					desc: "Flujos locales y sin subidas para facturas, contratos y PDF escaneados.",
				},
				{
					href: "/",
					label: "Renombrar archivos por lotes",
					desc: "Compara el renombrado local en navegador con herramientas en la nube y escritorio.",
				},
				{
					href: "/guides/regex-batch-rename",
					label: "Guía de renombrado con regex",
					desc: "Patrones probados para fechas, versiones y bibliotecas multimedia.",
				},
				{
					href: "/guides/sequence-file-numbering",
					label: "Numeración secuencial",
					desc: "Ceros iniciales, valores personalizados y conservación de números.",
				},
			],
			ctaTitle: "Renombra archivos en segundos, sin instalar nada.",
			ctaDesc:
				"Prueba tus reglas con nombres de muestra o abre una carpeta local. Gratis, open source y 100 % privado.",
			ctaButton: "Abrir renombrador de archivos",
			ctaSubtext: "Gratis siempre · Sin subidas · Windows, Mac y Linux",
			faqTitle: "Preguntas frecuentes sobre renombrar archivos",
			faqSubtitle:
				"Respuestas claras para renombrar archivos de forma segura en Windows, Mac y online.",
			faqs: [
				{
					q: "¿Cuál es la forma más rápida de renombrar un solo archivo?",
					a: "Selecciona el archivo y pulsa F2 en Windows, o Return en Finder si usas macOS.",
				},
				{
					q: "¿Cómo renombrar varios archivos sin añadir (1), (2)?",
					a: "El Explorador de Windows añade paréntesis automáticamente. Para usar prefijos, numeración 001 o regex, abre la carpeta en Rename.Tools y aplica tras revisar la vista previa.",
				},
				{
					q: "¿Es seguro renombrar archivos online en el navegador?",
					a: "Con Rename.Tools sí, porque nunca se suben a Internet. Todo ocurre en local dentro de tu navegador con detección de conflictos y botón Deshacer.",
				},
				{
					q: "¿Renombrar un archivo puede dañarlo o cambiar su formato?",
					a: "Cambiar el nombre nunca altera el contenido. Solo modificar la extensión puede impedir abrirlo, por eso Rename.Tools protege la extensión por defecto.",
				},
				{
					q: "¿Cuántos archivos puedo renombrar a la vez?",
					a: "Puedes renombrar miles de archivos locales en una sola pasada sin límites de subida ni archivos ZIP.",
				},
				{
					q: "¿Qué pasa si uso Safari, Firefox o Linux?",
					a: "Los navegadores Chromium de escritorio renombran directamente; Safari y Firefox permiten previsualizar las reglas y exportar scripts Bash o PowerShell listos para ejecutar.",
				},
			],
			beforeLabel: "Antes",
			afterLabel: "Después",
			homeLabel: "Inicio",
		},
	},
};
