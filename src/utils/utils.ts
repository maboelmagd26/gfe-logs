// 1. debounce

/* eslint-disable @typescript-eslint/no-explicit-any */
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
export default function flatten<T>(value: Array<ArrayValue<T>>): Array<T> {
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
