"use client"

import * as React from "react"
import { ContactRow } from "@/lib/xlsx-parser"
import { Badge } from "./ui/Badge"
import { Button } from "./ui/Button"
import { Input } from "./ui/Input"
import { Search, Send, Copy, AlertTriangle } from "lucide-react"
import { generateWhatsAppLink, parseTemplate } from "@/lib/utils"

interface ContactsTableProps {
  contacts: ContactRow[]
  template: string
}

export function ContactsTable({ contacts, template }: ContactsTableProps) {
  const [search, setSearch] = React.useState("")

  const filtered = React.useMemo(() => {
    return contacts.filter(
      (c) =>
        c.originalName.toLowerCase().includes(search.toLowerCase()) ||
        c.originalNumber.includes(search)
    )
  }, [contacts, search])

  const handleSend = (contact: ContactRow) => {
    if (!contact.isValid) return
    const message = parseTemplate(template, contact.originalName, contact.cleanedNumber)
    const link = generateWhatsAppLink(contact.cleanedNumber, message)
    window.open(link, "_blank")
  }

  const handleCopy = (contact: ContactRow) => {
    const message = parseTemplate(template, contact.originalName, contact.cleanedNumber)
    navigator.clipboard.writeText(message)
  }

  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center glass dark:glass-dark rounded-xl h-64 border-dashed border-2 border-slate-300 dark:border-slate-700">
        <AlertTriangle className="h-10 w-10 text-slate-400 mb-4" />
        <h3 className="text-lg font-medium">No contacts yet</h3>
        <p className="text-sm text-slate-500">Upload a file to see your contacts list here.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Search by name or number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 glass dark:glass-dark"
        />
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white/50 dark:bg-slate-900/50 backdrop-blur">
        <div className="max-h-[400px] overflow-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-slate-100/50 dark:bg-slate-800/50 sticky top-0 z-10 backdrop-blur-md">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Number</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filtered.map((contact) => (
                <tr key={contact.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {contact.originalName}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {contact.originalNumber}
                  </td>
                  <td className="px-4 py-3">
                    {!contact.isValid ? (
                      <Badge variant="destructive">Invalid</Badge>
                    ) : contact.isDuplicate ? (
                      <Badge variant="warning">Duplicate</Badge>
                    ) : (
                      <Badge variant="success">Valid</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleCopy(contact)}
                        title="Copy Message"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="glass"
                        size="sm"
                        disabled={!contact.isValid}
                        onClick={() => handleSend(contact)}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="p-4 text-center text-sm text-slate-500">No contacts found.</div>
          )}
        </div>
      </div>
    </div>
  )
}
