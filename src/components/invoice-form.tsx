"use client"

import type { InvoiceData, InvoiceItem } from "@/lib/types"
import { calcGst, calcGrandTotal, calcItemAmount, numberToWords, getTodayDate } from "@/lib/invoice-utils"
import { useState } from "react"

interface Props {
  onGenerate: (data: InvoiceData) => void
  onPreview: () => void
}

const emptyItem = (srNo: number): InvoiceItem => ({
  srNo,
  description: "",
  hsn: "",
  cylinders: 0,
  quantity: 0,
  unit: "KGS",
  rate: 0,
  amount: 0,
})

export default function InvoiceForm({ onGenerate, onPreview }: Props) {
  const [buyerName, setBuyerName] = useState("")
  const [buyerAddress, setBuyerAddress] = useState("")
  const [buyerPhone, setBuyerPhone] = useState("")
  const [buyerState, setBuyerState] = useState("Delhi")
  const [buyerStateCode, setBuyerStateCode] = useState("07")
  const [buyerGstin, setBuyerGstin] = useState("")
  const [invoiceNo, setInvoiceNo] = useState("")
  const [cgstPercent, setCgstPercent] = useState(9)
  const [sgstPercent, setSgstPercent] = useState(9)
  const [items, setItems] = useState<InvoiceItem[]>([emptyItem(1)])

  const addItem = () => {
    setItems([...items, emptyItem(items.length + 1)])
  }

  const updateItem = (idx: number, field: keyof InvoiceItem, value: string | number) => {
    const updated = items.map((item, i) => {
      if (i !== idx) return item
      const newItem = { ...item, [field]: value }
      if (field === "quantity" || field === "rate") {
        newItem.amount = calcItemAmount(newItem.quantity, newItem.rate)
      }
      return newItem
    })
    setItems(updated)
  }

  const removeItem = (idx: number) => {
    if (items.length <= 1) return
    const updated = items
      .filter((_, i) => i !== idx)
      .map((item, i) => ({ ...item, srNo: i + 1 }))
    setItems(updated)
  }

  const handleGenerate = () => {
    const itemsTotal = items.reduce((sum, item) => sum + item.amount, 0)
    const cgst = calcGst(itemsTotal, cgstPercent)
    const sgst = calcGst(itemsTotal, sgstPercent)
    const { grandTotal, roundOff } = calcGrandTotal(itemsTotal, cgst, sgst)

    const data: InvoiceData = {
      invoiceNo,
      invoiceDate: getTodayDate(),
      buyer: {
        name: buyerName,
        address: buyerAddress,
        phone: buyerPhone,
        state: buyerState,
        stateCode: buyerStateCode,
        gstin: buyerGstin,
      },
      items,
      cgstPercent,
      sgstPercent,
      cgst,
      sgst,
      roundOff,
      grandTotal,
      amountInWords: numberToWords(grandTotal),
    }
    onGenerate(data)
    onPreview()
  }

  return (
    <div className="form-container">
      <h2 className="text-xl font-bold mb-4">Invoice Details</h2>

      <div className="form-section">
        <h3 className="form-section-title">Invoice Info</h3>
        <div className="form-grid">
          <div className="form-field full-width">
            <label>Invoice No</label>
            <input value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} placeholder="INV-001" />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Buyer Details</h3>
        <div className="form-grid">
          <div className="form-field">
            <label>Name</label>
            <input value={buyerName} onChange={(e) => setBuyerName(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Address</label>
            <input value={buyerAddress} onChange={(e) => setBuyerAddress(e.target.value)} />
          </div>
          <div className="form-field">
            <label>Phone</label>
            <input value={buyerPhone} onChange={(e) => setBuyerPhone(e.target.value)} />
          </div>
          <div className="form-field">
            <label>State</label>
            <input value={buyerState} onChange={(e) => setBuyerState(e.target.value)} />
          </div>
          <div className="form-field">
            <label>State Code</label>
            <input value={buyerStateCode} onChange={(e) => setBuyerStateCode(e.target.value)} />
          </div>
          <div className="form-field">
            <label>GSTIN</label>
            <input value={buyerGstin} onChange={(e) => setBuyerGstin(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Items</h3>
        {items.map((item, idx) => (
          <div key={idx} className="item-card">
            <div className="item-card-header">
              <span className="item-number">{idx + 1}</span>
              {items.length > 1 && (
                <button className="btn-remove-sm" onClick={() => removeItem(idx)}>Remove</button>
              )}
            </div>
            <div className="item-field-row-full">
              <div className="form-field">
                <label>Description</label>
                <input value={item.description} onChange={(e) => updateItem(idx, "description", e.target.value)} />
              </div>
            </div>
            <div className="item-card-grid">
              <div className="form-field">
                <label>HSN/SAC</label>
                <input value={item.hsn} onChange={(e) => updateItem(idx, "hsn", e.target.value)} />
              </div>
              <div className="form-field">
                <label>Cyl.</label>
                <input type="number" value={item.cylinders || ""} onChange={(e) => updateItem(idx, "cylinders", Number(e.target.value))} />
              </div>
              <div className="form-field">
                <label>Qty</label>
                <input type="number" step="0.01" value={item.quantity || ""} onChange={(e) => updateItem(idx, "quantity", Number(e.target.value))} />
              </div>
              <div className="form-field">
                <label>Unit</label>
                <select value={item.unit} onChange={(e) => updateItem(idx, "unit", e.target.value)}>
                  <option>KGS</option>
                  <option>CUM</option>
                  <option>NOS</option>
                  <option>LTR</option>
                </select>
              </div>
              <div className="form-field">
                <label>Rate</label>
                <input type="number" step="0.01" value={item.rate || ""} onChange={(e) => updateItem(idx, "rate", Number(e.target.value))} />
              </div>
              <div className="form-field">
                <label>Amount</label>
                <input type="number" step="0.01" value={item.amount || ""} readOnly className="readonly" />
              </div>
            </div>
          </div>
        ))}
        <button className="btn-add" onClick={addItem}>+ Add Item</button>
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Tax Settings</h3>
        <div className="form-grid">
          <div className="form-field">
            <label>CGST (%)</label>
            <input type="number" step="0.1" value={cgstPercent} onChange={(e) => setCgstPercent(Number(e.target.value))} />
          </div>
          <div className="form-field">
            <label>SGST (%)</label>
            <input type="number" step="0.1" value={sgstPercent} onChange={(e) => setSgstPercent(Number(e.target.value))} />
          </div>
        </div>
      </div>

      <button className="btn-generate" onClick={handleGenerate}>Generate Invoice</button>
    </div>
  )
}
