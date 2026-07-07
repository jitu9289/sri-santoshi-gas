# Shree Santoshi Gases - Invoice System

A Next.js web application for creating, downloading, and emailing tax invoices for Shree Santoshi Gases.

## Features

- **Create Invoices** — Fill in buyer details, line items, and tax rates through an intuitive form
- **Preview** — See the invoice rendered in real-time using the official template
- **Download PDF** — Generate and download invoices as PDF files
- **Print** — Print invoices directly from the browser
- **Email** — Send invoices via email with PDF attachment

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- html2canvas + jsPDF (PDF generation)
- Nodemailer (email sending)

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.local` and configure:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=.next
```

Or connect your Git repository to Netlify for automatic deploys.
