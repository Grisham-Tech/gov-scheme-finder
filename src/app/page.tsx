export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gray-50 dark:bg-zinc-900 p-8 font-sans">
      <main className="flex flex-col items-center justify-center gap-6 max-w-4xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Government Scheme Finder
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Find and apply for government schemes that you are eligible for, powered by AI.
        </p>
        
        {/* Placeholder for the main search/dashboard UI */}
        <div className="mt-8 p-8 border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full bg-white dark:bg-black shadow-sm">
          <p className="text-zinc-500">UI Dashboard Component Goes Here</p>
        </div>
      </main>
    </div>
  );
}
