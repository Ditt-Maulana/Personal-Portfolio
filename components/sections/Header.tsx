'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../ui/Button'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 inset-x-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60 border-b border-white/10 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/80' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <a href="#" className="font-semibold tracking-wide text-fuchsia-300 glow">
          Ditt Maulana
        </a>
        
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#about" className="nav-link">Tentang</a>
          <a href="#projects" className="nav-link">Proyek</a>
          <a href="#skills" className="nav-link">Keahlian</a>
          <a href="#contact" className="nav-link">Kontak</a>
        </nav>
        
        <Button href="#contact" size="sm" icon={<i className="fa-solid fa-paper-plane" />}>
          Hire Me
        </Button>
      </div>
    </motion.header>
  )
} 