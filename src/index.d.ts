// 字符串工具方法
export declare function truncate(str: string, maxLength: number): string;
export declare function capitalize(str: string): string;
export declare function camelToKebab(str: string): string;
export declare function kebabToCamel(str: string): string;
export declare function removeSpace(str: string): string;

// 数组工具方法
export declare function unique<T>(arr: T[]): T[];
export declare function chunk<T>(arr: T[], size: number): T[][];
export declare function findIndex<T>(arr: T[], predicate: (item: T) => boolean): number;
export declare function shuffle<T>(arr: T[]): T[];
export declare function difference<T>(arr1: T[], arr2: T[]): T[];

// 对象工具方法
export declare function deepClone<T extends object>(obj: T): T;
export declare function merge<T extends object, U extends object>(obj1: T, obj2: U): T & U;
export declare function values<T>(obj: Record<string, T>): T[];
export declare function isEmptyObject(obj: object): boolean;
export declare function objectToQueryString(obj: Record<string, any>): string;

// 数字工具方法
export declare function formatNumber(num: number): string;
export declare function clamp(num: number, min: number, max: number): number;
export declare function random(min: number, max: number): number;
export declare function round(num: number, decimalPlaces?: number): number;
export declare function isInteger(num: number): boolean;

// 日期工具方法
export declare function formatDate(date: Date | number, format: string): string;
export declare function daysBetween(date1: Date | number, date2: Date | number): number;
export declare function isToday(date: Date | number): boolean;
export declare function startOfDay(date: Date | number): Date;
export declare function endOfDay(date: Date | number): Date;