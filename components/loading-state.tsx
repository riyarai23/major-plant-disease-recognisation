import { Loader2 } from "lucide-react"

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-slate-200 dark:border-slate-700"></div>
        <Loader2 className="w-16 h-16 text-green-600 dark:text-green-400 animate-spin absolute top-0 left-0" />
      </div>
      <p className="mt-6 text-lg font-semibold text-slate-900 dark:text-white">Analyzing your leaf image...</p>
      <p className="mt-2 text-slate-600 dark:text-slate-400">This may take a few seconds</p>
    </div>
  )
}
