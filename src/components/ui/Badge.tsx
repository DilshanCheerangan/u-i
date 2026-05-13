import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "destructive" | "outline" | "warning"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-slate-900 text-slate-50 hover:bg-slate-900/80 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/80": variant === "default",
          "border-transparent bg-emerald-500 text-white hover:bg-emerald-500/80": variant === "success",
          "border-transparent bg-red-500 text-white hover:bg-red-500/80": variant === "destructive",
          "border-transparent bg-yellow-500 text-white hover:bg-yellow-500/80": variant === "warning",
          "text-slate-950 dark:text-slate-50 border-slate-200 dark:border-slate-800": variant === "outline",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
