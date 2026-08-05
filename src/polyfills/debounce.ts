export function debounce<T extends (...args: any[]) => void>(
  func: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: any, ...args: Parameters<T>): void {
    // Clear the existing timer if the function is called again before the delay ends
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    // Set a new timer to execute the function after the specified delay
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}
