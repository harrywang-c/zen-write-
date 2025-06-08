import Writer from './components/Writer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-light text-gray-800 dark:text-gray-200 mb-2">
            ZenWriter
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            A distraction-free writing environment
          </p>
        </div>
        
        <Writer />
      </main>
    </div>
  );
}
