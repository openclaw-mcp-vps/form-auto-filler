import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FormFiller — Smart Auto-Fill for Repetitive Applications',
  description: 'Browser extension that learns from your form submissions and auto-fills job applications, vendor forms, and signup flows in seconds.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1d4e3614-de41-4d2b-9d8f-35f37c5fa6b9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
