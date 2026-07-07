export interface Buyer {
  name: string
  address: string
  phone: string
  state: string
  stateCode: string
  gstin: string
}

export interface InvoiceItem {
  srNo: number
  description: string
  hsn: string
  cylinders: number
  quantity: number
  unit: string
  rate: number
  amount: number
}

export interface InvoiceData {
  invoiceNo: string
  invoiceDate: string
  buyer: Buyer
  items: InvoiceItem[]
  cgstPercent: number
  sgstPercent: number
  cgst: number
  sgst: number
  roundOff: number
  grandTotal: number
  amountInWords: string
}
