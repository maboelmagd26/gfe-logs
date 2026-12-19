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
