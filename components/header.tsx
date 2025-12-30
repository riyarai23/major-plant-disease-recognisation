export function Header() {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center gap-3">
        <div className="text-3xl">🌿</div>
        <div>
          <h1 className="text-2xl font-bold text-green-700 dark:text-green-400">AgriDetect</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">Intelligent Plant Disease Recognition</p>
        </div>
      </div>
    </header>
  )
}
