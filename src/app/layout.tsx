import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Shree Santoshi Gases - Invoice System",
  description: "Create, download and email tax invoices",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
