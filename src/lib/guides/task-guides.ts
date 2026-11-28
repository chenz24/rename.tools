import type { BaseGuide } from "./content";

export const taskGuides: BaseGuide[] = [
	{
		slug: "add-prefix-suffix-to-filenames",
		category: "getting-started",
		publishedAt: "2026-09-21",
		updatedAt: "2026-09-21",
		readingTime: 5,
		relatedSlugs: [
			"replace-spaces-in-filenames",
			"sequence-file-numbering",
			"batch-file-rename-basics",
		],
		content: {
			en: {
				title: "Add a Prefix or Suffix to Multiple Filenames",
				description:
					"Batch add project names, client prefixes or version suffixes while keeping original filenames and extensions. Try the rules with sample names before applying them locally.",
				intro:
					"Keep the useful part of each filename and add a shared label around it. A project prefix groups related documents; a version suffix marks a review batch without replacing the original name.",
				categoryLabel: "Everyday tasks",
				sections: [
					{
						title: "Add a project prefix and a review suffix",
						body: [
							"This recipe adds client-a_ at the beginning and _review at the end of the name, before the extension. Both are literal text: change them to the client and version you actually need. You can use either rule on its own.",
							"Keep Scope set to Name. End means the end of the name being edited; with Full scope, a suffix would go after .pdf instead. Name scope preserves the extension and avoids that mistake.",
						],
						steps: [
							"Choose Try this example above, review the two Add/Insert rules, then choose Try with sample filenames.",
							"For your own rule chain, set Scope to Name. Add Add/Insert, enter client-a_ as the text and choose Start.",
							"Add a second Add/Insert rule, enter _review and choose End. Keep it after the prefix rule.",
							"Check proposal.pdf → client-a_proposal_review.pdf. Edit either text field to customize the shared labels.",
						],
						examples: [
							{ before: "proposal.pdf", after: "client-a_proposal_review.pdf" },
							{ before: "budget.xlsx", after: "client-a_budget_review.xlsx" },
						],
					},
					{
						title: "Choose separators and preserve meaningful names",
						body: [
							"The separator is part of the text you insert. Enter client-a_ rather than client-a if you want an underscore between the prefix and the existing name. A suffix such as _review follows the same rule.",
							"Insert does not renumber or replace the original filename. For a prefix alone, use only the Start rule; for a suffix alone, use only the End rule. If every file needs a new numbered name, use the sequence guide instead.",
						],
						examples: [
							{
								before: "proposal.pdf",
								after: "client-a_proposal.pdf",
								note: "Only the Start rule: client-a_.",
							},
							{
								before: "proposal.pdf",
								after: "proposal_review.pdf",
								note: "Only the End rule: _review.",
							},
						],
					},
					{
						title: "Do not add the same label twice",
						body: [
							"Insert adds text even if it is already present. Applying the prefix again to client-a_proposal.pdf produces client-a_client-a_proposal.pdf. Keep already-labelled files out of the selected batch, or review them separately.",
							"For mixed batches, a conditional regex can avoid repeating this specific prefix: pattern ^(?!client-a_), replacement client-a_, no flags, Name scope. This is case-sensitive, so Client-A_ is a different prefix. Try both matching and already-labelled names before choosing this alternative.",
						],
						examples: [
							{
								before: "proposal.pdf",
								after: "client-a_proposal.pdf",
								note: "Conditional regex ^(?!client-a_) → client-a_, no flags.",
							},
							{
								before: "client-a_proposal.pdf",
								after: "client-a_proposal.pdf",
								note: "The same conditional regex leaves this prefix intact.",
							},
						],
					},
					{
						title: "Move from sample names to real files",
						body: [
							"Sample names are only a preview and do not grant access to files. Clear the sample list, keep the rules, and select the real files you want to change. Inspect the whole preview again; check long filenames, existing labels and any reported conflicts.",
							"Supported desktop Chrome and Edge browsers can rename local files after you grant access. On browsers without direct file access, preview names in sample mode and export a rename script. Review the script and run it in the folder containing the corresponding files.",
							"Renaming changes names, not document contents or formats. It may affect links from other applications that expect the old names. Keep important originals backed up and execute only after the preview matches your intended result.",
						],
					},
				],
			},
			zh: {
				title: "批量给文件名添加前缀或后缀",
				description:
					"保留原文件名和扩展名，批量添加项目名、客户前缀或版本后缀。先用示例验证规则，再在本地应用。",
				intro:
					"保留原文件名里有价值的信息，只在首尾加上统一标记：用项目前缀归类文档，用版本后缀标注待审阅批次，无需重写整个文件名。",
				categoryLabel: "日常任务",
				sections: [
					{
						title: "添加客户前缀与审阅后缀",
						body: [
							"这组规则会在名称开头添加 client-a_，并在扩展名前添加 _review。两段都是普通文本，实际使用时直接替换成你的客户名或版本标签即可，也可以只保留其中一条。",
							"作用域保持「名称」。「末尾」指当前编辑部分的末尾——如果把作用域改成「全名」，后缀会被加到 .pdf 后面。保持「名称」作用域可以安全保留扩展名。",
						],
						steps: [
							"点击上方「试用这个示例」，核对两条「添加/插入」规则，再点击「用示例文件名试用」。",
							"若自行配置，先将作用域设为「名称」，添加「添加/插入」规则，文本填 client-a_，位置选「开头」。",
							"再添加一条「添加/插入」规则，文本填 _review，位置选「末尾」，排在前缀规则之后。",
							"确认预览中 proposal.pdf → client-a_proposal_review.pdf，按需修改两段文本即可。",
						],
						examples: [
							{ before: "proposal.pdf", after: "client-a_proposal_review.pdf" },
							{ before: "budget.xlsx", after: "client-a_budget_review.xlsx" },
						],
					},
					{
						title: "保留原名称，明确分隔符",
						body: [
							"分隔符要直接写在插入文本里。希望前缀和原名称之间带下划线，就填 client-a_ 而不是 client-a；后缀 _review 同理。",
							"「添加/插入」不会重新编号，也不会覆盖原文件名。只加前缀就保留「开头」规则，只加后缀就保留「末尾」规则；如果需要用统一编号替换原名，请看序号指南。",
						],
						examples: [
							{
								before: "proposal.pdf",
								after: "client-a_proposal.pdf",
								note: "只使用开头插入规则：client-a_。",
							},
							{
								before: "proposal.pdf",
								after: "proposal_review.pdf",
								note: "只使用末尾插入规则：_review。",
							},
						],
					},
					{
						title: "避免重复添加同一标记",
						body: [
							"「添加/插入」不会自动判断原名是否已包含该前缀——对 client-a_proposal.pdf 再执行一次会变成 client-a_client-a_proposal.pdf。建议先取消勾选已标记的文件，或分批处理。",
							"如果文件夹里混有已加和未加前缀的文件，可以改用条件正则避免重复：模式填 ^(?!client-a_)，替换为 client-a_，标志留空，作用域选「名称」。该模式区分大小写（Client-A_ 会被视作不同前缀），正式执行前请同时用两种文件名测试预览。",
						],
						examples: [
							{
								before: "proposal.pdf",
								after: "client-a_proposal.pdf",
								note: "条件正则 ^(?!client-a_) → client-a_，标志留空。",
							},
							{
								before: "client-a_proposal.pdf",
								after: "client-a_proposal.pdf",
								note: "同一条件正则会跳过已带该前缀的文件。",
							},
						],
					},
					{
						title: "从示例切换到真实文件",
						body: [
							"示例文件名只用于安全预览，不会读取磁盘上的真实文件。测试满意后清空示例列表、保留当前规则，再导入真实文件重新检查完整预览，重点留意超长文件名、已有标签和重名提示。",
							"桌面版 Chrome、Edge 等浏览器在授权后可直接原地重命名本地文件；其他浏览器可在示例模式下预览并导出重命名脚本，核对后到目标文件夹中运行。",
							"重命名只改文件名，不会修改文件内容或格式，但可能影响外部软件对旧路径的引用。重要文件请先备份，确认预览无误后再执行。",
						],
					},
				],
			},
		},
	},
	{
		slug: "replace-spaces-in-filenames",
		category: "patterns",
		publishedAt: "2026-09-21",
		updatedAt: "2026-09-21",
		readingTime: 5,
		relatedSlugs: [
			"add-prefix-suffix-to-filenames",
			"regex-batch-rename",
			"batch-file-rename-basics",
		],
		content: {
			en: {
				title: "Replace Spaces in Filenames with Underscores or Hyphens",
				description:
					"Batch replace or remove spaces in filenames, preserve extensions, and handle repeated whitespace. Compare literal replacement with regex using tested examples.",
				intro:
					"Normalize separators before sharing a folder or using filenames in a project. Choose whether each space becomes an underscore, a hyphen or nothing, then check repeated spaces and naming collisions before applying the change.",
				categoryLabel: "Everyday tasks",
				sections: [
					{
						title: "Replace every ordinary space with an underscore",
						body: [
							"Use Find & Replace for a literal space. The Find field contains one press of the space bar, not the word space or the two characters \\s. Enable Replace all to change every occurrence.",
							"The Try this example button opens this exact rule. Confirm Try with sample filenames to see both a normal name and a name containing two consecutive spaces. No file access is needed for this test.",
						],
						steps: [
							"Set Scope to Name so extensions remain unchanged.",
							"Add Find & Replace. Enter one ordinary space in Find and _ in Replace with.",
							"Enable Replace all and leave By position off.",
							"Check the preview. Two spaces become two underscores because this is a character-for-character replacement.",
						],
						examples: [
							{ before: "Quarterly Report 2026.pdf", after: "Quarterly_Report_2026.pdf" },
							{ before: "draft  final.txt", after: "draft__final.txt" },
						],
					},
					{
						title: "Choose hyphens or remove spaces entirely",
						body: [
							"For hyphens, change Replace with to -. To remove ordinary spaces, leave Replace with empty. Neither setting changes the letter case or other punctuation.",
							"Removing separators can make names harder to read: My Report becomes MyReport. Keep the distinction between replacing spaces and converting to snake_case; case conversion can also split words and change existing separators.",
						],
						examples: [
							{
								before: "My Report.pdf",
								after: "My-Report.pdf",
								note: "Find one ordinary space; replace all with -.",
							},
							{
								before: "My Report.pdf",
								after: "MyReport.pdf",
								note: "Find one ordinary space; replace all with empty text.",
							},
						],
					},
					{
						title: "Collapse repeated whitespace with regex",
						body: [
							"If you want several consecutive whitespace characters to become one separator, use Regex Replace instead of the literal rule: pattern \\s+, replacement _, flags g. It matches whitespace runs, including tabs where the filesystem permits them.",
							"A leading or trailing run also becomes an underscore. To remove surrounding whitespace first, put a separate Regex Replace rule before it: pattern ^\\s+|\\s+$, empty replacement, flags g. This trimming step is optional and is not included in the basic example button.",
						],
						examples: [
							{
								before: "draft  final.txt",
								after: "draft_final.txt",
								note: "Only Regex Replace: \\s+ → _, flags g.",
							},
							{
								before: "  My Report  .pdf",
								after: "My_Report.pdf",
								note: "First trim ^\\s+|\\s+$ with empty replacement and flags g, then \\s+ → _ with flags g.",
							},
						],
					},
					{
						title: "Review collisions and mixed naming styles",
						body: [
							"Report Final.pdf and Report_Final.pdf both end up as Report_Final.pdf when spaces become underscores. Select a different label, exclude one file, or resolve the conflict in the preview before executing. Collapsing whitespace can create similar collisions.",
							"This cleanup changes filenames, not folder names or document contents. A Name-scoped rule preserves .pdf and other extensions; it does not convert file formats. Existing references to old filenames may need updating.",
							"After testing, clear the sample list and import your real files in a supported desktop browser such as Chrome or Edge. Review the complete batch and execute only when the names are correct. If direct file access is unavailable, use sample names to generate a script, review it, and run it in the corresponding folder.",
						],
					},
				],
			},
			zh: {
				title: "批量把文件名空格替换为下划线或连字符",
				description:
					"批量替换或删除文件名空格，保留扩展名，并处理连续空白。通过实测示例对比普通替换与正则替换的差异。",
				intro:
					"共享文件夹或导入项目前，统一文件名分隔符能省去不少麻烦。你可以把空格批量改为下划线、连字符或直接删除，并提前排查连续空格和重名冲突。",
				categoryLabel: "日常任务",
				sections: [
					{
						title: "把每个普通空格替换为下划线",
						body: [
							"处理普通空格用「查找替换」最直接：在查找框按一次空格键（不要输入“空格”二字或 \\s），再勾选「全部替换」即可一次替换所有空格。",
							"点击上方「试用这个示例」会直接加载这条规则；选择「用示例文件名试用」就能同时看到单个空格和连续两个空格的效果，全程无需读取本地文件。",
						],
						steps: [
							"将作用域设为「名称」，确保扩展名不受影响。",
							"添加「查找替换」，查找框输入一个空格，替换为 _。",
							"勾选「全部替换」，保持「按位置」关闭。",
							"核对预览：两个连续空格会变成两个下划线，因为普通替换是按字符逐一替换的。",
						],
						examples: [
							{ before: "Quarterly Report 2026.pdf", after: "Quarterly_Report_2026.pdf" },
							{ before: "draft  final.txt", after: "draft__final.txt" },
						],
					},
					{
						title: "改用连字符，或直接删除空格",
						body: [
							"想用连字符就把替换框改为 -；想彻底去掉空格就把替换框留空。两种方式都不会改动字母大小写或其他符号。",
							"直接删掉空格有时会降低可读性（例如 My Report 变成 MyReport）。注意，普通替换空格和「大小写/样式」里的 snake_case 不同，后者还会自动拆分驼峰单词并改写已有分隔符。",
						],
						examples: [
							{
								before: "My Report.pdf",
								after: "My-Report.pdf",
								note: "查找一个普通空格，全部替换为 -。",
							},
							{
								before: "My Report.pdf",
								after: "MyReport.pdf",
								note: "查找一个普通空格，全部替换为空。",
							},
						],
					},
					{
						title: "用正则合并连续空白",
						body: [
							"想把多个连续空格合并成一个分隔符，请改用「正则替换」：模式填 \\s+，替换为 _，标志填 g。它能一次匹配连续空白（包含文件系统允许的制表符）。",
							"如果文件名首尾带有多余空格，它们也会被换成下划线。想先去掉首尾空白，可在前面再加一条正则：模式 ^\\s+|\\s+$，替换留空，标志填 g（此步骤为可选增强，未包含在基础示例里）。",
						],
						examples: [
							{
								before: "draft  final.txt",
								after: "draft_final.txt",
								note: "仅使用正则 \\s+ → _，标志 g。",
							},
							{
								before: "  My Report  .pdf",
								after: "My_Report.pdf",
								note: "先用 ^\\s+|\\s+$ 删除首尾空白，再用 \\s+ → _，两条规则标志均为 g。",
							},
						],
					},
					{
						title: "检查重名与混合命名方式",
						body: [
							"把空格换成下划线时，Report Final.pdf 和 Report_Final.pdf 都会变成 Report_Final.pdf。执行前请在预览中修改规则、取消勾选其中一个文件，或使用「自动修复」化解冲突；合并连续空白时同理。",
							"此操作只改文件名，不会修改文件夹名或文件内容。「名称」作用域会完整保留 .pdf 等扩展名，也不会转换文件格式；若其他软件引用了旧文件名，记得同步更新。",
							"测试满意后清空示例列表，在桌面版 Chrome 或 Edge 中导入真实文件，完整核对预览后再执行。若浏览器不支持直接写入，可导出重命名脚本，审查后在目标文件夹中运行。",
						],
					},
				],
			},
		},
	},
];
