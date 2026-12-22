import type { ReactNode } from 'react'
import { FloatingWhatsApp } from './FloatingWhatsApp'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen bg-[#090f1d] text-slate-100">
      {/* Subtle geometric grid + radial ambient glow texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-editorial-grid opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-brand-glow"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </div>
  )
}
