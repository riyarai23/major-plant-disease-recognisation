"use client"

import type React from "react"

import { useRef } from "react"
import { Upload } from "lucide-react"

interface FileUploadZoneProps {
  onFileSelected: (file: File) => void
  isLoading: boolean
}

export function FileUploadZone({ onFileSelected, isLoading }: FileUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && isValidFile(file)) {
      onFileSelected(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && isValidFile(file)) {
      onFileSelected(file)
    }
  }

  const isValidFile = (file: File): boolean => {
    return ["image/jpeg", "image/png"].includes(file.type)
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="border-2 border-dashed border-green-300 dark:border-green-700 rounded-xl p-12 text-center bg-white dark:bg-slate-800 hover:bg-green-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleFileSelect}
        className="hidden"
        disabled={isLoading}
      />

      <div className="flex flex-col items-center gap-4">
        <div className="p-4 bg-green-100 dark:bg-green-900 rounded-full">
          <Upload className="w-8 h-8 text-green-700 dark:text-green-300" />
        </div>
        <div>
          <p className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Upload Leaf Image</p>
          <p className="text-slate-600 dark:text-slate-400">Drag and drop your image here, or click to select</p>
          <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">Supports JPG and PNG formats</p>
        </div>
      </div>
    </div>
  )
}
