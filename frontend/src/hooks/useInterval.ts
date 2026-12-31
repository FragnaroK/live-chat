import { useEffect, useRef } from "react";

export function useInterval(
  callback: (intervalId: ReturnType<typeof setInterval>) => void,
  delay: number | null,
  count?: number,
  instant: boolean = false,
): void {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null || (count !== undefined && count <= 0)) return;

    let executions = 0;
    const execute = () => {
      executions += 1;
      if (count !== undefined && executions >= count) clearInterval(intervalId);
      savedCallback.current(intervalId);
    };
    const intervalId: ReturnType<typeof setInterval> = setInterval(
      execute,
      delay,
    );
    if (instant) execute();
    return () => clearInterval(intervalId);
  }, [delay, count]);
}

export default useInterval;
