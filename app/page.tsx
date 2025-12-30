"use client"

import { useState } from "react"
import { FileUploadZone } from "@/components/file-upload-zone"
import { DetectionResult } from "@/components/detection-result"
import { LoadingState } from "@/components/loading-state"
import { Header } from "@/components/header"

export interface PredictionResult {
  cropName: "Rice" | "Potato"
  diseaseName: string
  healthStatus: "Healthy" | "Diseased"
  accuracy: number
  imagePreview: string
  diseaseInfo?: {
    description: string
    causes: string[]
    cureOrganic: string[]
    cureChemica: string[]
    preventiveMeasures: string[]
  }
}

export default function Home() {
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = async (file: File) => {
    try {
      setError(null)
      setIsLoading(true)

      const formData = new FormData()
      formData.append("image", file)

      const response = await fetch("/api/predict", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to analyze image")
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setResult(null)
    setError(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8 md:py-12">
        {!result ? (
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
                Plant Disease Detection
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Upload a leaf image to detect diseases and get treatment recommendations
              </p>
            </div>

            {isLoading ? (
              <LoadingState />
            ) : error ? (
              <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                <p className="text-red-700 dark:text-red-300">{error}</p>
              </div>
            ) : null}

            <FileUploadZone onFileSelected={handleImageUpload} isLoading={isLoading} />
          </div>
        ) : (
          <div>
            <button
              onClick={handleReset}
              className="mb-8 px-6 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
            >
              ← Upload Another Image
            </button>
            <DetectionResult result={result} />
          </div>
        )}
      </div>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-slate-600 dark:text-slate-400">
          <p>
            ⚠️ Disclaimer: Consult with agricultural experts for
            definitive diagnosis.
          </p>
        </div>
      </footer>
    </main>
  )
}
