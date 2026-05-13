"use client"

import * as React from "react"
import { Header } from "@/components/Header"
import { FileUpload } from "@/components/FileUpload"
import { ContactsTable } from "@/components/ContactsTable"
import { TemplateEditor } from "@/components/TemplateEditor"
import { SequentialSender } from "@/components/SequentialSender"
import { useWhatsAppSender } from "@/lib/useWhatsAppSender"
import { parseExcelOrCsv, exportToCsv } from "@/lib/xlsx-parser"
import { AlertTriangle, Download } from "lucide-react"
import { Button } from "@/components/ui/Button"

export default function Home() {
  const {
    contacts,
    setContacts,
    template,
    setTemplate,
    isSending,
    currentIndex,
    totalToSend,
    startSending,
    pauseSending,
    stopSending
  } = useWhatsAppSender()

  const [error, setError] = React.useState<string | null>(null)

  const handleFileUpload = async (file: File) => {
    try {
      setError(null)
      const parsedContacts = await parseExcelOrCsv(file)
      setContacts(parsedContacts)
      stopSending()
    } catch (err: any) {
      setError(err.message || "Failed to parse file. Make sure it's a valid Excel or CSV.")
    }
  }

  return (
    <main className="flex-1 flex flex-col relative">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-slate-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-100/40 via-transparent to-transparent dark:from-emerald-900/10"></div>
      </div>
      
      <Header />
      
      <div className="container mx-auto px-4 sm:px-8 py-8 flex-1">
        
        {/* Safety Warning */}
        <div className="mb-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-4 text-sm text-amber-800 dark:text-amber-300 flex items-start gap-3 shadow-sm">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <div>
            <strong>Safety Warning:</strong> Do not spam users. WhatsApp may restrict your account if you send too many messages too quickly to people who don't have you saved in their contacts. The sequential sender automatically applies a 10-second delay to mitigate this.
          </div>
        </div>

        {error && (
          <div className="mb-8 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 p-4 text-sm text-red-800 dark:text-red-300">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Upload & Template */}
          <div className="lg:col-span-4 space-y-6">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight">1. Import Data</h2>
              <FileUpload onFileSelect={handleFileUpload} />
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight">2. Message Template</h2>
              <div className="glass dark:glass-dark rounded-xl p-6">
                <TemplateEditor template={template} setTemplate={setTemplate} />
              </div>
            </section>

            {contacts.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight">3. Controls</h2>
                <SequentialSender 
                  contacts={contacts}
                  isSending={isSending}
                  currentIndex={currentIndex}
                  totalToSend={totalToSend}
                  onStart={startSending}
                  onPause={pauseSending}
                  onStop={stopSending}
                />
              </section>
            )}
          </div>

          {/* Right Column: Table */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Contacts List</h2>
              {contacts.length > 0 && (
                <Button variant="outline" size="sm" onClick={() => exportToCsv(contacts)}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Cleaned CSV
                </Button>
              )}
            </div>
            <ContactsTable contacts={contacts} template={template} />
          </div>

        </div>
      </div>
    </main>
  )
}
