/**
 * 字符串工具方法
 */

/**
 * 截断字符串，超出部分用省略号代替
 * @param str 原始字符串
 * @param maxLength 最大长度
 * @returns 截断后的字符串
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, maxLength) + '...';
}

/**
 * 首字母大写
 * @param str 原始字符串
 * @returns 首字母大写的字符串
 */
export function capitalize(str: string): string {
  if (!str || str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * 驼峰式命名转连字符式命名
 * @param str 驼峰式命名字符串
 * @returns 连字符式命名字符串
 */
export function camelToKebab(str: string): string {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

/**
 * 连字符式命名转驼峰式命名
 * @param str 连字符式命名字符串
 * @returns 驼峰式命名字符串
 */
export function kebabToCamel(str: string): string {
  return str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
}

/**
 * 移除字符串中的空格
 * @param str 原始字符串
 * @param all 是否移除所有空格（包括中间的空格）
 * @returns 移除空格后的字符串
 */
export function removeSpace(str: string, all: boolean = false): string {
  if (all) {
    return str.replace(/\s+/g, '');
  }
  return str.trim();
}