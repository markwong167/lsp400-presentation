"use client";

import { useState } from "react";
import Stopwatch from "./Stopwatch";

export default function Stopwatches() {
  const [currentStopwatch, setCurrentStopwatch] = useState<number>(0);

  const handleStartStopwatch = (stopwatchNumber: number) => {
    setCurrentStopwatch(stopwatchNumber);
  };
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 text-base font-medium w-full'>
      <div className='flex flex-col gap-4'>
        <h2 className='text-lg font-semibold text-zinc-900 dark:text-zinc-100'>
          Advocates For Protection
        </h2>
        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <label htmlFor='stopwatch1'>Ali</label>
            <Stopwatch
              stopwatchNumber={1}
              currentStopwatch={currentStopwatch}
              handleStartStopwatch={handleStartStopwatch}
            />
          </div>
          <div className='flex flex-col gap-2'>
            <label htmlFor='stopwatch2'>Josh</label>
            <Stopwatch
              stopwatchNumber={2}
              currentStopwatch={currentStopwatch}
              handleStartStopwatch={handleStartStopwatch}
            />
          </div>
        </div>
      </div>

      <div className='flex flex-col gap-4'>
        <h2 className='text-lg font-semibold text-zinc-900 dark:text-zinc-100'>
          Advocates Against Blanket Protection
        </h2>
        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <label htmlFor='stopwatch3'>Michael</label>
            <Stopwatch
              stopwatchNumber={3}
              currentStopwatch={currentStopwatch}
              handleStartStopwatch={handleStartStopwatch}
            />
          </div>
          <div className='flex flex-col gap-2'>
            <label htmlFor='stopwatch4'>Guy</label>
            <Stopwatch
              stopwatchNumber={4}
              currentStopwatch={currentStopwatch}
              handleStartStopwatch={handleStartStopwatch}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
