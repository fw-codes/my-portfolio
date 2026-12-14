import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/Nav"

export const metadata: Metadata = {
  title: "Faariah Waseem | Computer Engineering & Software Development",
  description: "Portfolio of Faariah Waseem — Computer Engineering undergraduate, full-stack developer and AI/LLM enthusiast at Aligarh Muslim University.",
  openGraph: {
    title: "Faariah Waseem | Developer Portfolio",
    description: "Software, AI experiments, projects and research.",
    type: "website"
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <div className="content">{children}</div>
        <footer className="site-footer">DESIGNED & BUILT BY FAARIAH WASEEM · © {new Date().getFullYear()}</footer>
      </body>
    </html>
  )
}