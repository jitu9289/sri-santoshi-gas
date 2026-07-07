"use client"

import { useRef, useState, useCallback } from "react"
import InvoiceForm from "@/components/invoice-form"
import InvoicePreview from "@/components/invoice-preview"
import type { InvoiceData } from "@/lib/types"

const defaultEmail = ""

export default function Home() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [email, setEmail] = useState(defaultEmail)
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState("")
  const previewRef = useRef<HTMLDivElement>(null)

  const handleGenerate = (data: InvoiceData) => {
    setInvoiceData(data)
    setShowPreview(false)
    setMessage("")
  }

  const scrollToPreview = () => {
    setShowPreview(true)
    setTimeout(() => {
      document.getElementById("preview-section")?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 100)
  }

  const handleDownload = useCallback(async () => {
    if (!previewRef.current || !invoiceData) return

    const html2canvas = (await import("html2canvas")).default
    const { jsPDF } = await import("jspdf")

    const canvas = await html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      logging: false,
    })

    const imgData = canvas.toDataURL("image/png")
    const pdf = new jsPDF("p", "mm", "a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight)
    pdf.save(`${invoiceData.invoiceNo || "invoice"}.pdf`)
  }, [invoiceData])

  const handlePrint = useCallback(() => {
    if (!previewRef.current) return
    const win = window.open("", "_blank")
    if (!win) return
    const html = previewRef.current.outerHTML
    const styles = Array.from(document.styleSheets)
      .map((sheet) => {
        try {
          return Array.from(sheet.cssRules || [])
            .map((rule) => rule.cssText)
            .join("")
        } catch {
          return ""
        }
      })
      .join("")

    win.document.write(`<html><head><style>${styles}</style></head><body>${html}</body></html>`)
    win.document.close()
    win.print()
  }, [])

  const handleEmail = useCallback(async () => {
    if (!previewRef.current || !invoiceData) return
    if (!email) {
      setMessage("Please enter an email address")
      return
    }

    setSending(true)
    setMessage("")

    try {
      const html2canvas = (await import("html2canvas")).default
      const { jsPDF } = await import("jspdf")

      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true, logging: false })
      const imgData = canvas.toDataURL("image/png")
      const pdf = new jsPDF("p", "mm", "a4")
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight)
      const pdfBase64 = pdf.output("datauristring").split(",")[1]
      const filename = `${invoiceData.invoiceNo || "invoice"}.pdf`

      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: email,
          subject: `Invoice ${invoiceData.invoiceNo} from Shree Santoshi Gases`,
          text: `Please find attached invoice ${invoiceData.invoiceNo}.`,
          pdfBase64,
          filename,
          invoiceNo: invoiceData.invoiceNo,
          buyerName: invoiceData.buyer.name,
          grandTotal: invoiceData.grandTotal,
        }),
      })

      const result = await res.json()
      if (res.ok) {
        setMessage("Email sent successfully!")
      } else {
        setMessage("Error: " + (result.error || "Failed to send email"))
      }
    } catch {
      setMessage("Error preparing PDF or sending email")
    } finally {
      setSending(false)
    }
  }, [email, invoiceData])

  return (
    <main className="min-h-screen">
      <div className="max-w-6xl mx-auto p-4 md:p-6">
        <h1 className="text-2xl font-bold text-center mb-6">Shree Santoshi Gases - Invoice System</h1>

        <InvoiceForm onGenerate={handleGenerate} onPreview={scrollToPreview} />

        {showPreview && invoiceData && (
          <div id="preview-section" className="mt-8">
            <h2 className="text-xl font-bold mb-4">Invoice Preview</h2>
            <div className="preview-wrapper" ref={previewRef}>
              <InvoicePreview data={invoiceData} />
            </div>

            <div className="mt-4 flex flex-wrap gap-3 items-center">
              <button className="btn-action" onClick={handleDownload}>
                Download PDF
              </button>
              <button className="btn-action" onClick={handlePrint}>
                Print
              </button>
              <input
                type="email"
                className="input-email"
                placeholder="Email to send..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn-action" onClick={handleEmail} disabled={sending}>
                {sending ? "Sending..." : "Send Email"}
              </button>
            </div>

            {message && (
              <p className={`mt-2 ${message.includes("Error") ? "text-red-600" : "text-green-600"}`}>
                {message}
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
