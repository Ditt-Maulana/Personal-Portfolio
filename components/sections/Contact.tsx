'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../ui/Button'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-white/10">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Hubungi Saya
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-slate-300/80"
        >
          Ready to collaborate. Semarang, Indonesia.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 space-y-2 text-slate-300/90"
        >
          <div><i className="fa-regular fa-envelope me-2"></i>gaharu0473@.com</div>
          <div><i className="fa-brands fa-whatsapp me-2"></i>+62 852-9076-2822</div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 flex justify-center gap-4 text-xl"
        >
          <a className="link" href="https://github.com/Ditt-Maulana" target="_blank" aria-label="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>
          <a className="link" href="https://id.linkedin.com/in/ditt-maulana-78b5b9356 " target="_blank" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a className="link" href="https://www.instagram.com/adi7_ya_" target="_blank" aria-label="Instagram">
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a className="link" href="https://www.tiktok.com/@adtzen" target="_blank" aria-label="TikTok">
            <i className="fa-brands fa-tiktok"></i>
          </a>
          <a className="link" href="https://wa.me/6285290762822" target="_blank" aria-label="WhatsApp">
            <i className="fa-brands fa-whatsapp"></i>
          </a>
        </motion.div>
        
        <motion.form 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          onSubmit={handleSubmit}
          className="mt-8 grid gap-4 text-left max-w-xl mx-auto"
        >
          <input
            type="text"
            name="name"
            placeholder="Nama"
            value={formData.name}
            onChange={handleChange}
            className="input"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="input"
            required
          />
          <textarea
            name="message"
            rows={5}
            placeholder="Pesan"
            value={formData.message}
            onChange={handleChange}
            className="input"
            required
          />
          <Button type="submit" className="w-full" icon={<i className="fa-regular fa-paper-plane" />}>
            Kirim
          </Button>
        </motion.form>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 text-xs opacity-60"
        >
          © {new Date().getFullYear()} Aditya Iman Maulana.
        </motion.p>
      </div>
    </section>
  )
} 