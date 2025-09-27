/**
 * 对象工具方法
 */

/**
 * 深拷贝对象
 * @param obj 原始对象
 * @returns 拷贝后的新对象
 */
export function deepClone<T extends object>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj as any;
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as any;
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item)) as any;
  }
  
  if (typeof obj === 'object') {
    const clonedObj: Record<string, any> = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key] as object);
      }
    }
    return clonedObj as T;
  }
  
  return obj as any;
}

/**
 * 合并两个对象
 * @param target 目标对象
 * @param source 源对象
 * @returns 合并后的新对象
 */
export function merge<T extends object, U extends object>(target: T, source: U): T & U {
  const result = { ...target } as T & U;
  
  for (const key in source) {
    if (source.hasOwnProperty(key)) {
      (result as any)[key] = source[key];
    }
  }
  
  return result;
}

/**
 * 获取对象的所有值
 * @param obj 原始对象
 * @returns 对象值组成的数组
 */
export function values<T extends object>(obj: T): any[] {
  return Object.values(obj);
}

/**
 * 检查对象是否为空
 * @param obj 要检查的对象
 * @returns 是否为空对象
 */
export function isEmptyObject(obj: object): boolean {
  return Object.keys(obj).length === 0;
}

/**
 * 将对象转换为查询字符串
 * @param obj 原始对象
 * @returns 查询字符串
 */
export function objectToQueryString(obj: Record<string, any>): string {
  return Object.entries(obj)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
}