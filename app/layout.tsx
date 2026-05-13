import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChurnGuard — Predict customer churn before it happens',
  description: 'Analyzes user behavior patterns to predict which customers are likely to churn in the next 30 days. Built for SaaS startup founders and growth teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="74e87fa7-e4e4-474e-ab65-7d67915fcf30"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
