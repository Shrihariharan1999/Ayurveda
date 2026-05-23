'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Leaf, MessageCircle, Calendar } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 bg-background border-b ${
        isScrolled
          ? 'border-border shadow-md py-3'
          : 'border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary shadow-inner border border-primary/30 group-hover:scale-105 transition-all duration-300">
              <Leaf className="w-6 h-6 stroke-[1.8]" />
            </div>
            <div>
              <span className="block text-xl md:text-2xl font-black heading-font tracking-tight text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
                Amudham Ayush &amp; Research Center
              </span>
              <span className="block text-xs text-primary font-semibold tracking-wider uppercase">
                Co-operative Ayurveda &amp; AYUSH Care
              </span>
            </div>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-semibold text-foreground/90">
            <Link href="/" className="hover:text-primary transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-primary after:transition-all">Home</Link>
            <Link href="/about" className="hover:text-primary transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-primary after:transition-all">About</Link>
            <Link href="/services" className="hover:text-primary transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-primary after:transition-all">Services</Link>
            <Link href="/booking" className="hover:text-primary transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-primary after:transition-all">Booking</Link>
            <Link href="/shop" className="hover:text-primary transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-primary after:transition-all">Shop</Link>
            <Link href="/contact" className="hover:text-primary transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-primary after:transition-all">Contact</Link>
          </nav>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919789563635"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-primary-foreground font-bold text-xs shadow-md hover:shadow-lg hover:opacity-95 hover:-translate-y-0.5 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full border border-primary/50 px-4 py-2.5 text-xs font-bold text-primary bg-transparent hover:bg-primary/5 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Calendar className="w-3.5 h-3.5" /> Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
