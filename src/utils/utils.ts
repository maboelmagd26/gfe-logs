// 1. debounce

// Debounce: controls how often a function can execute over time
// func gets debounced: runs only after wait has elapsed since the last call
type AnyFunction = (this: any, ...args: any[]) => any;
export function debounce<T extends AnyFunction>(func: T, wait: number = 0) {
  let timeoutID: ReturnType<typeof setTimeout> | null = null;
  return function (this: ThisParameterType<T>, ...args: Parameters<T>) {
    clearTimeout(timeoutID ?? undefined);
    timeoutID = setTimeout(() => {
      timeoutID = null;
      func.apply(this, args);
    }, wait);
  };
}

// 2. flatten
type ArrayValue<T> = T | Array<ArrayValue<T>>;
export function flatten<T>(value: Array<ArrayValue<T>>): Array<T> {
  // make a copy of the array or Array.from
  const recievedArr = [...value];
  const flattenedArr: Array<T> = [];
  // the memeber that is not an array
  recievedArr.forEach((element) => {
    if (!Array.isArray(element)) {
      flattenedArr.push(element);
    } else {
      // if an array member is an array: then you should make a recursive call utill you reach
      flattenedArr.push(...flatten(element));
    }
  });
  return flattenedArr;
}

// 3. Filter Polyfill
declare global {
  interface Array<T> {
    myFilter(
      callbackFn: (value: T, index: number, array: Array<T>) => boolean,
      thisArg?: any,
    ): Array<T>;
    myMap<U>(
      callbackFn: (value: T, index: number, array: Array<T>) => U,
      thisArg?: any,
    ): Array<U>;
  }
}
Array.prototype.myFilter = function (callbackFn, thisArg) {
  const filtered = [];
  const arr = this;
  const arrLen = this.length;
  for (let i = 0; i < arrLen; i++) {
    const element = this[i];
    const index = i;
    // check for holes like nattive filter
    const shouldKeep =
      i in arr && callbackFn.call(thisArg, element, index, arr);
    if (shouldKeep) filtered.push(element);
  }
  return filtered;
};

// 4. classNames
type ClassDictionary = Record<string, any>;
type ClassArray = ClassValue[];
type ClassValue =
  | ClassArray
  | ClassDictionary
  | string
  | number
  | null
  | boolean
  | undefined;

export function classNames(...args: ClassArray): string {
  const classesArr: string[] = [];
  // ignore falsy
  args = args.filter(Boolean);
  if (args.length === 0) return "";

  args.forEach((arg) => {
    if (!arg) return;
    const argType = typeof arg;
    if (argType === "string" || argType === "number") {
      classesArr.push(String(arg));
      return;
    } else if (argType === "object" && Array.isArray(arg)) {
      const nested = classNames(...arg);
      if (nested) classesArr.push(nested);
    } else if (argType == "object") {
      const objArg = arg as ClassDictionary;
      for (const key in objArg) {
        if (Object.hasOwn(objArg, key) && objArg[key]) {
          classesArr.push(key);
        }
      }
    }
  });
  return classesArr.join(" ");
}

// 5. deep clone
export default function deepClone<T>(value: T): T {
  if (typeof value !== "object" || value === null) {
    // primitives can return directly
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((v) => deepClone(v)) as T;
  }
  return Object.fromEntries(
    Object.entries(value).map(([Key, val]) => [Key, deepClone(val)]),
  ) as T;
}

// 6. Type Utilities II
export function isArray(value: unknown): value is Array<unknown> {
  return Array.isArray(value);
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
export function isFunction(value: unknown): value is Function {
  return typeof value === "function";
}

export function isObject(value: unknown): value is object {
  return (typeof value === "object" || isFunction(value)) && value !== null;
}

export function isPlainObject(
  value: unknown,
): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") return false;

  const proto = Object.getPrototypeOf(value);

  return proto === Object.prototype || proto === null;
}

// 7. List Format

const SEPARATOR = ", ";
const OTHERS_LABEL = "other";
const OTHER_SEAPARTOR = " and ";
export function listFormat(
  itemsList: string[],
  options?: { sorted?: boolean; length?: number; unique?: boolean },
) {
  // remove falsy (string) items
  let items = itemsList.filter(Boolean);
  // handle empty or single value arr
  const optionsLenKey = options?.length;
  if (items.length == 0 || !items) {
    return "";
  } else if (items.length == 1) {
    return items[0];
  }
  // Options : sorted, uniue, length
  if (options?.sorted) {
    // sort mutate the original array (no need to reassign)
    items.sort();
  }
  if (options?.unique) {
    items = Array.from(new Set(items));
  }
  // ignore 0, negative, exceeding items array length
  if (optionsLenKey && optionsLenKey > 0 && optionsLenKey < items.length) {
    const first = items.slice(0, optionsLenKey).join(SEPARATOR);
    const otherCount = items.length - optionsLenKey;
    const second = `${otherCount} ${OTHERS_LABEL + (otherCount > 1 ? "s" : "")}`;
    return [first, second].join(OTHER_SEAPARTOR);
  } else {
    // length not specified
    const first = items.slice(0, items.length - 1).join(SEPARATOR);
    const second = items[items.length - 1];
    return [first, second].join(OTHER_SEAPARTOR);
  }
}

// 8. memoize
type Fn<T> = (this: any, arg: T) => unknown;

export function memoize<T>(func: Fn<T>): Fn<T> {
  const cache = new Map();

  return function (arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    }

    const result = func.call(this, arg);
    cache.set(arg, result);

    return result;
  };
}

// 9. compose
type UnaryFunction = (value: any) => any;

export function compose(...fns: Array<UnaryFunction>): UnaryFunction {
  return function (x) {
    // `compose(f, g)(x)` should run `g` first, then feed its result into `f`.
    return fns.reduceRight((result, func) => func(result), x);
  };
}

// 10. Type Utilities I
export function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

export function isNumber(value: unknown): value is number {
  return typeof value === "number";
}

export function isNull(value: unknown): value is null {
  return value === null;
}

export function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function isSymbol(value: unknown): value is symbol {
  return typeof value === "symbol";
}

export function isUndefined(value: unknown): value is undefined {
  return value === undefined;
}

// 11. clamp
export function clamp(value: number, lower: number, upper: number) {
  lower = Math.min(upper, lower);
  upper = Math.max(upper, lower);
  value = value < upper ? Math.max(lower, value) : upper;
  return value;
}

// 12. Function Length
// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
export function functionLength(func: Function): number {
  return func.length;
}

// 13. Make Counter
export function makeCounter(initialValue = 0) {
  return function () {
    return initialValue++;
  };
}

// 14. Mean of array
export function mean(array: number[]) {
  let sum = 0;
  for (const num of array) {
    sum += num;
  }
  return sum / array.length;
}

// 15. Function Arguments
export function numberOfArguments() {
  return arguments.length;
}

// 16. Sleep: async non-blocking version
export async function sleep(duration: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, duration));
}
// synchoronus version : block the main thread
export function sleepII(duration: number) {
  const now = new Date().getTime();
  while (new Date().getTime() < now + duration) {
    // Do nothing.
  }
}
// 17. chunck
export function chunk<T>(array: T[], size = 1) {
  if (!Array.isArray(array) || size < 1) {
    return [];
  }
  const chunkedArr = [];
  for (let i = 0; i < array.length; i += size) {
    chunkedArr.push(array.slice(i, i + size));
  }
  return chunkedArr;
}

// 18. find index polyfill
export function findIndex<T>(
  array: Array<T>,
  predicate: (value: T, index: number, array: Array<T>) => boolean,
  fromIndex: number = 0,
): number {
  const length = array.length;
  // Negative fromIndex counts back from the end, but still cannot start before 0.
  const startIndex =
    fromIndex >= 0 ? fromIndex : Math.max(length + fromIndex, 0);

  for (let index = startIndex; index < length; index++) {
    if (predicate(array[index], index, array)) {
      return index;
    }
  }

  return -1;
}

// 19. Sum
export function sum(valA: number) {
  return function (valB: number) {
    return valB === undefined ? valA : sum(valA + valB);
  };
}

// 20. unique array
export function uniqueArray<T extends ReadonlyArray<unknown>>(
  array: T,
): Array<T[number]> {
  const result: Array<T[number]> = [];
  const seen = new Set();

  array.forEach((item) => {
    // `seen` handles fast membership checks, while `result` preserves the
    // original ordering of the surviving values.
    if (!seen.has(item)) {
      result.push(item);
      seen.add(item);
    }
  });

  return result;
}

// 21. Map Polyfill
Array.prototype.myMap = function (callbackFn, thisArg) {
  const length = this.length;
  const result = new Array(length);
  for (let i = 0; i < length; i++) {
    if (i in this) {
      result[i] = callbackFn.call(thisArg, this[i], i, this);
    }
  }
  return result;
};

// 22. Difference (in array and not in values)
export function difference<T>(array: T[], values: T[]): T[] {
  const result = [];

  // Create a set of all the values in the values arrays.
  const valuesSet = new Set(values);

  for (let i = 0; i < array.length; i++) {
    const value = array[i];
    // Check if the value is in the values set.
    if (!valuesSet.has(value) && !(value === undefined && !(i in array))) {
      result.push(value);
    }
  }

  return result;
}
