"use client"

import type { PredictionResult } from "@/app/page"
import { Check, AlertCircle, Droplet, Bug, Shield } from "lucide-react"
import { Card } from "@/components/ui/card"
import Image from "next/image"

interface DetectionResultProps {
  result: PredictionResult
}

export function DetectionResult({ result }: DetectionResultProps) {
  const isHealthy = result.healthStatus === "Healthy"

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Image and Quick Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="relative w-full h-64 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
            <Image src={result.imagePreview || "/placeholder.svg"} alt="Uploaded leaf" fill className="object-cover" />
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <Card className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Crop Type</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{result.cropName}</p>
              </div>
              <div
                className={`p-3 rounded-full ${isHealthy ? "bg-green-100 dark:bg-green-900" : "bg-red-100 dark:bg-red-900"}`}
              >
                {isHealthy ? (
                  <Check className="w-6 h-6 text-green-700 dark:text-green-300" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-red-700 dark:text-red-300" />
                )}
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Status</p>
              <p
                className={`text-xl font-bold ${isHealthy ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}
              >
                {result.healthStatus}
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Detection Accuracy</p>
              <p className="text-lg font-bold text-green-700 dark:text-green-400">{result.accuracy}%</p>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                style={{ width: `${result.accuracy}%` }}
              />
            </div>
          </Card>
        </div>
      </div>

      {/* Disease Information */}
      {!isHealthy && result.diseaseInfo && (
        <div className="space-y-4">
          <Card className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{result.diseaseName}</h2>
            <p className="text-slate-700 dark:text-slate-300">{result.diseaseInfo.description}</p>
          </Card>

          {/* Causes */}
          <Card className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-4">
              <Bug className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Causes</h3>
            </div>
            <ul className="space-y-2">
              {result.diseaseInfo.causes.map((cause, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                  <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Treatment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-4">
                <Droplet className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Organic Treatment</h3>
              </div>
              <ul className="space-y-2">
                {result.diseaseInfo.cureOrganic.map((cure, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                    <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                    <span>{cure}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-4">
                <Droplet className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Chemical Treatment</h3>
              </div>
              <ul className="space-y-2">
                {result.diseaseInfo.cureChemica.map((cure, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                    <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                    <span>{cure}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Preventive Measures */}
          <Card className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Preventive Measures</h3>
            </div>
            <ul className="space-y-2">
              {result.diseaseInfo.preventiveMeasures.map((measure, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                  <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                  <span>{measure}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {isHealthy && (
        <Card className="p-8 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-green-200 dark:bg-green-900 rounded-full">
              <Check className="w-8 h-8 text-green-700 dark:text-green-300" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-green-700 dark:text-green-300 mb-2">Plant is Healthy!</h2>
          <p className="text-green-600 dark:text-green-400">
            Your plant shows no signs of disease. Continue with regular care and maintenance.
          </p>
        </Card>
      )}
    </div>
  )
}
