import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: Request) {
  try {
    const { to, subject, text, pdfBase64, filename, invoiceNo, buyerName, grandTotal } = await request.json()

    if (!to) {
      return NextResponse.json({ error: "Recipient email is required" }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      requireTLS: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1e3a5f; color: #fff; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">SHREE SANTOSHI GASES</h1>
          <p style="margin: 4px 0 0; font-size: 14px;">Tax Invoice</p>
        </div>
        <div style="padding: 20px; background: #f9f9f9;">
          <p style="font-size: 14px;">Dear ${buyerName || "Customer"},</p>
          <p style="font-size: 14px;">Please find attached your tax invoice <strong>${
            invoiceNo || ""
          }</strong> for <strong>₹${grandTotal || "0.00"}</strong>.</p>
          <p style="font-size: 14px;">Thank you for your business!</p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
          <p style="font-size: 12px; color: #666;">
            <strong>SHREE SANTOSHI GASES</strong><br />
            Ground Floor, Plot at KH No-52/1/10,<br />
            Village Bijwasan Behind Railway Station,<br />
            New Delhi-110077<br />
            GSTIN: 07AEXFS1514A1Z4
          </p>
        </div>
      </div>
    `

    const mailOptions: nodemailer.SendMailOptions = {
      from: `"Shree Santoshi Gases" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to,
      subject: subject || `Invoice ${invoiceNo} from Shree Santoshi Gases`,
      text: text || `Please find attached invoice ${invoiceNo} for ₹${grandTotal}.`,
      html: htmlBody,
    }

    if (pdfBase64) {
      mailOptions.attachments = [
        {
          filename: filename || "invoice.pdf",
          content: pdfBase64,
          encoding: "base64",
        },
      ]
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Email send error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to send email" },
      { status: 500 }
    )
  }
}
