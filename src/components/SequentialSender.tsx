"use client"

import * as React from "react"
import { ContactRow } from "@/lib/xlsx-parser"
import { Button } from "./ui/Button"
import { ProgressBar } from "./ui/ProgressBar"
import { Play, Pause, Square } from "lucide-react"

interface SequentialSenderProps {
  contacts: ContactRow[]
  isSending: boolean
  currentIndex: number
  totalToSend: number
  onStart: () => void
  onPause: () => void
  onStop: () => void
}

export function SequentialSender({
  contacts,
  isSending,
  currentIndex,
  totalToSend,
  onStart,
  onPause,
  onStop,
}: SequentialSenderProps) {
  const validContactsCount = contacts.filter((c) => c.isValid && !c.isDuplicate).length
  const progress = totalToSend > 0 ? (currentIndex / totalToSend) * 100 : 0

  if (contacts.length === 0) return null

  return (
    <div className="glass dark:glass-dark rounded-xl p-6 space-y-4 border border-emerald-500/20 shadow-emerald-500/10 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">Sequential Sender</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {validContactsCount} valid numbers ready to send.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {!isSending ? (
            <Button variant="default" onClick={onStart} disabled={validContactsCount === 0 || currentIndex >= totalToSend}>
              <Play className="h-4 w-4 mr-2 fill-current" />
              {currentIndex > 0 ? "Resume" : "Start"}
            </Button>
          ) : (
            <Button variant="outline" onClick={onPause}>
              <Pause className="h-4 w-4 mr-2 fill-current" />
              Pause
            </Button>
          )}
          {(currentIndex > 0 || isSending) && (
            <Button variant="danger" onClick={onStop}>
              <Square className="h-4 w-4 mr-2 fill-current" />
              Stop
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-medium text-slate-500">
          <span>Progress</span>
          <span>
            {currentIndex} / {totalToSend} sent
          </span>
        </div>
        <ProgressBar progress={progress} />
      </div>

      {isSending && (
        <p className="text-xs text-amber-600 dark:text-amber-400 font-medium animate-pulse">
          Sending in progress... Please do not close this tab or block pop-ups. 
          Tabs will open automatically every 10 seconds.
        </p>
      )}
    </div>
  )
}
