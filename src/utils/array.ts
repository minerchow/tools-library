/**
 * 数组工具方法
 */

/**
 * 数组去重
 * @param arr 原始数组
 * @returns 去重后的数组
 */
export function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

/**
 * 数组分组
 * @param arr 原始数组
 * @param size 每组的大小
 * @returns 分组后的二维数组
 */
export function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/**
 * 查找数组中符合条件的元素的索引
 * @param arr 原始数组
 * @param predicate 判断条件函数
 * @returns 符合条件的元素索引，如果没有找到则返回-1
 */
export function findIndex<T>(arr: T[], predicate: (item: T, index: number, array: T[]) => boolean): number {
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) {
      return i;
    }
  }
  return -1;
}

/**
 * 数组随机排序
 * @param arr 原始数组
 * @returns 随机排序后的新数组
 */
export function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * 数组差集
 * @param arr1 第一个数组
 * @param arr2 第二个数组
 * @returns arr1中有但arr2中没有的元素组成的数组
 */
export function difference<T>(arr1: T[], arr2: T[]): T[] {
  const set2 = new Set(arr2);
  return arr1.filter(item => !set2.has(item));
}