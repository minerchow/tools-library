/**
 * 数字工具方法
 */

/**
 * 将数字格式化为千分位表示
 * @param num 要格式化的数字
 * @returns 格式化后的字符串
 */
export function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * 限制数字在指定范围内
 * @param num 要限制的数字
 * @param min 最小值
 * @param max 最大值
 * @returns 限制后的数字
 */
export function clamp(num: number, min: number, max: number): number {
  return Math.min(Math.max(num, min), max);
}

/**
 * 生成指定范围内的随机数
 * @param min 最小值（包含）
 * @param max 最大值（包含）
 * @returns 随机数
 */
export function random(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 四舍五入到指定小数位数
 * @param num 要四舍五入的数字
 * @param decimalPlaces 小数位数
 * @returns 四舍五入后的数字
 */
export function round(num: number, decimalPlaces: number = 0): number {
  const factor = Math.pow(10, decimalPlaces);
  return Math.round(num * factor) / factor;
}

/**
 * 检查数字是否为整数
 * @param num 要检查的数字
 * @returns 是否为整数
 */
export function isInteger(num: number): boolean {
  return Number.isInteger(num);
}