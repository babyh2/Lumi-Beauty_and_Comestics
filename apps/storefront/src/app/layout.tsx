import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Lumi Beauty & Cosmetics",
  description: "Discover makeup products from your favorite brands.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
