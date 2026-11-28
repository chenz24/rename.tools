import type { RuleConfig } from "./types";

export const DEFAULT_JS_TEMPLATE = `/**
 * @param {Object} options
 * @param {string} options.value - 当前作用域的待改文本（名称、扩展名或完整文件名）
 * @param {string} options.name - 文件名 (不含扩展名)
 * @param {string} options.ext - 扩展名 (不含点, 如 "jpg")
 * @param {string} options.fullName - 完整文件名
 * @param {number} options.index - 序号 (从0开始)
 * @param {number} [options.size] - 文件大小 (字节)
 * @param {number} [options.modifiedTime] - 修改时间戳
 * @returns {string} 当前作用域的替换文本
 */
function rename(options) {
  return options.value;
}`;

// Recognize the unedited starter stored in older user presets and shared links.
const LEGACY_JS_TEMPLATE = `/**
 * @param {Object} options
 * @param {string} options.name - 文件名 (不含扩展名)
 * @param {string} options.ext - 扩展名 (不含点, 如 "jpg")
 * @param {string} options.fullName - 完整文件名
 * @param {number} options.index - 序号 (从0开始)
 * @param {number} [options.size] - 文件大小 (字节)
 * @param {number} [options.modifiedTime] - 修改时间戳
 * @returns {string} 新文件名 (不含扩展名)
 */
function rename(options) {
  const { name, ext, index } = options;
  // your code here
  return name;
}`;

export function upgradeCustomJsPresetRule(rule: RuleConfig): RuleConfig {
	if (
		rule.type === "customJs" &&
		rule.config.code.replaceAll("\r\n", "\n").trim() === LEGACY_JS_TEMPLATE
	) {
		return { type: "customJs", config: { code: DEFAULT_JS_TEMPLATE } };
	}
	return rule;
}
