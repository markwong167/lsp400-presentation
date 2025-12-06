import Stopwatches from "./Stopwatches";
import FullStopwatch from "./FullStopwatch";

export default function Home() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black'>
      <main className='flex min-h-screen w-full max-w-3xl flex-col items-center justify-start py-8 px-4 bg-white dark:bg-black sm:items-start sm:px-8 sm:py-12'>
        <div className='flex flex-col gap-4 text-base font-medium w-full'>
          <Stopwatches />
          <FullStopwatch />
        </div>
      </main>
    </div>
  );
}
