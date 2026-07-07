"use client"

import { forwardRef } from "react"
import type { InvoiceData } from "@/lib/types"

interface Props {
  data: InvoiceData
}

const InvoicePreview = forwardRef<HTMLDivElement, Props>(function InvoicePreview({ data }, ref) {
  return (
    <div ref={ref} className="invoice-page">
      <table className="invoice">
        <tbody>
          <tr>
            <td colSpan={2}>
              <div className="invoice-header">
                <div className="header-left">
                  GSTIN : 07AEXFS1514A1Z4<br />
                  PAN : AEXFS1514A
                </div>
                <div className="header-center">
                  <div className="header-title">TAX INVOICE</div>
                  <div className="header-company">SHREE SANTOSHI GASES</div>
                  <div className="header-address">
                    GROUND FLOOR, PLOT AT KH NO-52/1/10<br />
                    VILLAGE BIJWASAN BEHIND RAILWAY STATION<br />
                    New Delhi-110077
                  </div>
                </div>
              </div>
            </td>
          </tr>

          <tr>
            <td style={{ width: "50%" }}>
              <b>INVOICE NO :</b> {data.invoiceNo}
            </td>
            <td>
              <b>DATE :</b> {data.invoiceDate}
            </td>
          </tr>

          <tr>
            <td>
              <b>{data.buyer.name}</b><br />
              {data.buyer.address}<br />
              Phone : {data.buyer.phone}<br />
              State : {data.buyer.state}<br />
              State Code : {data.buyer.stateCode}<br />
              GSTIN : {data.buyer.gstin}
            </td>
            <td>
              <b>{data.buyer.name}</b><br />
              {data.buyer.address}<br />
              Phone : {data.buyer.phone}<br />
              State : {data.buyer.state}<br />
              State Code : {data.buyer.stateCode}<br />
              GSTIN : {data.buyer.gstin}
            </td>
          </tr>

          <tr>
            <td colSpan={2}>
              <table className="item-table">
                <thead>
                  <tr>
                    <th>SR NO</th>
                    <th>Description</th>
                    <th>HSN/SAC</th>
                    <th>No. Cyl.</th>
                    <th>KGS/CUM</th>
                    <th>Unit</th>
                    <th>Rate</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item) => (
                    <tr key={item.srNo}>
                      <td>{item.srNo}</td>
                      <td>{item.description}</td>
                      <td>{item.hsn}</td>
                      <td>{item.cylinders}</td>
                      <td>{item.quantity}</td>
                      <td>{item.unit}</td>
                      <td>{item.rate}</td>
                      <td>{item.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={7} className="right">
                      Output Central GST {data.cgstPercent}%
                    </td>
                    <td>{data.cgst.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colSpan={7} className="right">
                      Output State GST {data.sgstPercent}%
                    </td>
                    <td>{data.sgst.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colSpan={7} className="right">
                      Round Off
                    </td>
                    <td>{data.roundOff.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colSpan={7} className="right bold">
                      TOTAL
                    </td>
                    <td className="bold">{data.grandTotal.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <tr>
            <td colSpan={2}>
              <b>Amount in Words :</b> {data.amountInWords}
            </td>
          </tr>

          <tr>
            <td>
              <div className="terms">
                <b>TERMS &amp; CONDITIONS</b>
                <ol className="terms-list" style={{ paddingLeft: "20px", margin: "4px 0" }}>
                  <li>Subject to Delhi jurisdiction only.</li>
                  <li>Goods once sold will not be taken back.</li>
                  <li>Our responsibility ceases as soon as goods are delivered.</li>
                  <li>We are not responsible for breakage &amp; pilferage.</li>
                </ol>
              </div>
            </td>
            <td>
              <div className="signature">
                E. &amp; O. E.
                <br /><br />
                <b>FOR SHREE SANTOSHI GASES</b>
                <br /><br /><br /><br />
                <b>AUTHORISED SIGNATORY</b>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
})

export default InvoicePreview
