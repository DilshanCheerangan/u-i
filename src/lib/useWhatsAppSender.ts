import { useState, useRef, useCallback } from "react"
import { ContactRow } from "./xlsx-parser"
import { generateWhatsAppLink, parseTemplate, sleep } from "./utils"

export function useWhatsAppSender() {
  const [contacts, setContacts] = useState<ContactRow[]>([])
  const [template, setTemplate] = useState("Hi {{name}},\n\nWelcome to U&I volunteering 🌟\n\nWe’re excited to have you onboard.")
  
  const [isSending, setIsSending] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const isSendingRef = useRef(false)
  const currentIndexRef = useRef(0)

  const validContacts = contacts.filter((c) => c.isValid && !c.isDuplicate)

  const stopSending = useCallback(() => {
    setIsSending(false)
    isSendingRef.current = false
  }, [])

  const resetSending = useCallback(() => {
    stopSending()
    setCurrentIndex(0)
    currentIndexRef.current = 0
  }, [stopSending])

  const startSending = useCallback(async () => {
    if (isSendingRef.current) return
    if (validContacts.length === 0) return

    setIsSending(true)
    isSendingRef.current = true

    while (currentIndexRef.current < validContacts.length) {
      if (!isSendingRef.current) break // check if paused/stopped

      const contact = validContacts[currentIndexRef.current]
      const message = parseTemplate(template, contact.originalName, contact.cleanedNumber)
      const link = generateWhatsAppLink(contact.cleanedNumber, message)

      // Open tab
      window.open(link, "_blank")

      currentIndexRef.current++
      setCurrentIndex(currentIndexRef.current)

      // Sleep for 10 seconds if there are more contacts
      if (currentIndexRef.current < validContacts.length && isSendingRef.current) {
        await sleep(10000)
      }
    }

    if (currentIndexRef.current >= validContacts.length) {
      setIsSending(false)
      isSendingRef.current = false
    }
  }, [template, validContacts])

  return {
    contacts,
    setContacts,
    template,
    setTemplate,
    isSending,
    currentIndex,
    totalToSend: validContacts.length,
    startSending,
    pauseSending: stopSending,
    stopSending: resetSending,
  }
}
