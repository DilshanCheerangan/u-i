"use client"

import * as React from "react"
import { UploadCloud } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  onFileSelect: (file: File) => void
  accept?: string
}

export function FileUpload({ onFileSelect, accept = ".xlsx,.xls,.csv" }: FileUploadProps) {
  const [isDragging, setIsDragging] = React.useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0])
    }
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center transition-colors glass dark:glass-dark",
        isDragging
          ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-900/20"
          : "border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50"
      )}
    >
      <UploadCloud className={cn("mb-4 h-10 w-10", isDragging ? "text-emerald-500" : "text-slate-400")} />
      <h3 className="mb-1 text-lg font-semibold text-slate-900 dark:text-slate-50">Upload your contacts list</h3>
      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
        Drag and drop your Excel (.xlsx) or CSV file here.
      </p>
      
      <label className="relative cursor-pointer rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-emerald-600 focus-within:ring-offset-2">
        <span>Browse file</span>
        <input
          id="file-upload"
          name="file-upload"
          type="file"
          className="sr-only"
          accept={accept}
          onChange={handleChange}
        />
      </label>
    </div>
  )
}
