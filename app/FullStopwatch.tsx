"use client";

import { useState, useEffect, useRef } from "react";

export default function FullStopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const accumulatedTimeRef = useRef<number>(0);

  useEffect(() => {
    if (isRunning) {
      if (startTimeRef.current === null) {
        startTimeRef.current = Date.now();
      }

      intervalRef.current = setInterval(() => {
        if (startTimeRef.current !== null) {
          const elapsed =
            Date.now() - startTimeRef.current + accumulatedTimeRef.current;
          setTime(elapsed);
        }
      }, 10);
    } else {
      if (startTimeRef.current !== null) {
        accumulatedTimeRef.current =
          Date.now() - startTimeRef.current + accumulatedTimeRef.current;
        setTime(accumulatedTimeRef.current);
        startTimeRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleEnd = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    accumulatedTimeRef.current = 0;
    startTimeRef.current = null;
  };

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}.${ms.toString().padStart(2, "0")}`;
  };

  return (
    <div className='flex flex-col gap-2 w-full'>
      <label className='text-base font-medium'>Timer</label>
      <div className='flex flex-col items-center gap-2 p-3 border-4 border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900'>
        <div className='text-2xl sm:text-3xl font-mono font-semibold text-zinc-900 dark:text-zinc-100'>
          {formatTime(time)}
        </div>
        <div className='flex gap-1.5 flex-wrap justify-center'>
          <button
            onClick={handleStart}
            disabled={isRunning}
            className='px-3 py-1.5 text-sm bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed'
          >
            Start
          </button>
          <button
            onClick={handleEnd}
            disabled={!isRunning}
            className='px-3 py-1.5 text-sm bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed'
          >
            End
          </button>
          <button
            onClick={handleReset}
            className='px-3 py-1.5 text-sm bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-md hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors font-medium'
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
