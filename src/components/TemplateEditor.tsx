"use client"

import * as React from "react"
import { Textarea } from "./ui/Textarea"

interface TemplateEditorProps {
  template: string
  setTemplate: (val: string) => void
}

export function TemplateEditor({ template, setTemplate }: TemplateEditorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Message Template
        </label>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {template.length} characters
        </span>
      </div>
      <Textarea
        value={template}
        onChange={(e) => setTemplate(e.target.value)}
        placeholder="Hi {{name}}, Welcome to U&I volunteering..."
        className="min-h-[150px] resize-y"
      />
      <div className="flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>Available placeholders:</span>
        <code className="rounded bg-slate-100 px-1 py-0.5 dark:bg-slate-800 font-mono text-emerald-600 dark:text-emerald-400">{"{{name}}"}</code>
        <code className="rounded bg-slate-100 px-1 py-0.5 dark:bg-slate-800 font-mono text-emerald-600 dark:text-emerald-400">{"{{number}}"}</code>
      </div>
    </div>
  )
}
