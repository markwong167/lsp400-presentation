"use client";

import { useState, useEffect, useRef } from "react";

interface StopwatchProps {
  stopwatchNumber: number;
  currentStopwatch: number;
  handleStartStopwatch: (stopwatchNumber: number) => void;
}

export default function Stopwatch({
  stopwatchNumber,
  currentStopwatch,
  handleStartStopwatch,
}: StopwatchProps) {
  const [time, setTime] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const accumulatedTimeRef = useRef<number>(0);
  const wasRunningRef = useRef<boolean>(false);

  useEffect(() => {
    const isRunning = stopwatchNumber === currentStopwatch;

    if (isRunning) {
      if (!wasRunningRef.current) {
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
      if (wasRunningRef.current && startTimeRef.current !== null) {
        accumulatedTimeRef.current =
          Date.now() - startTimeRef.current + accumulatedTimeRef.current;
        setTime(accumulatedTimeRef.current);
        startTimeRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    wasRunningRef.current = isRunning;

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [stopwatchNumber, currentStopwatch]);

  const handleStartPause = () => {
    if (stopwatchNumber === currentStopwatch) {
      handleStartStopwatch(0);
    } else {
      handleStartStopwatch(stopwatchNumber);
    }
  };

  const handleReset = () => {
    setTime(0);
    accumulatedTimeRef.current = 0;
    startTimeRef.current = null;
  };

  const handleSubtract3Seconds = () => {
    const threeSeconds = 3000;
    const newTime = Math.max(0, time - threeSeconds);

    if (stopwatchNumber === currentStopwatch && startTimeRef.current !== null) {
      accumulatedTimeRef.current = Math.max(
        0,
        accumulatedTimeRef.current - threeSeconds
      );
      setTime(newTime);
    } else {
      accumulatedTimeRef.current = newTime;
      setTime(newTime);
    }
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

  const getBackgroundColor = () => {
    if (time >= 300000) {
      return "bg-red-500 dark:bg-red-600";
    } else if (time >= 240000) {
      return "bg-yellow-400 dark:bg-yellow-500";
    } else if (time >= 180000) {
      return "bg-green-500 dark:bg-green-600";
    }
    return "bg-white dark:bg-zinc-900";
  };

  const getTextColor = () => {
    if (time >= 180000) {
      return "text-white";
    }
    return "text-zinc-900 dark:text-zinc-100";
  };

  return (
    <div
      className={`flex flex-col items-center gap-2 p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg ${getBackgroundColor()}`}
    >
      <div
        className={`text-2xl sm:text-3xl font-mono font-semibold ${getTextColor()}`}
      >
        {formatTime(time)}
      </div>
      <div className='flex gap-1.5 flex-wrap justify-center'>
        <button
          onClick={() => handleStartPause()}
          className='px-3 py-1.5 text-sm bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors font-medium'
        >
          {stopwatchNumber === currentStopwatch ? "Pause" : "Start"}
        </button>
        <button
          onClick={handleReset}
          className='px-3 py-1.5 text-sm bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-md hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors font-medium'
        >
          Reset
        </button>
        <button
          onClick={handleSubtract3Seconds}
          className='px-3 py-1.5 text-sm bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-md hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors font-medium'
        >
          -3s
        </button>
      </div>
    </div>
  );
}
