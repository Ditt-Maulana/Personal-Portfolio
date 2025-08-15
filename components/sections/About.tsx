'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function About() {
  const [counts, setCounts] = useState({
    years: 0,
    experience: 0,
    projects: 0
  })

  useEffect(() => {
    const targets = { years: 18, experience: 1, projects: 10 }
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setCounts({
        years: Math.floor(targets.years * progress),
        experience: Math.floor(targets.experience * progress),
        projects: Math.floor(targets.projects * progress)
      })

      if (currentStep >= steps) {
        clearInterval(timer)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="about" className="py-16 md:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Tentang Saya</h2>
          <p className="mt-4 text-slate-300/80">
            Saya adalah mahasiswa baru di Universitas Dian Nuswantoro (UDINUS) Fakultas Ilmu Komputer Program studi Teknik Informatika. 
            Meminati pengembangan web, aplikasi mobile, dan game. Saya suka membangun UI yang rapi, cepat, dan mudah digunakan.
          </p>
          <ul className="mt-6 space-y-3 list-disc list-inside text-slate-300/80">
            <li>Fokus: pengembangan web, mobile, dan game.</li>
            <li>Stack favorit: HTML5, CSS3, JavaScript, React, Node.js, Python.</li>
            <li>Domisili: Semarang, Indonesia.</li>
          </ul>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="stats">
            <div>
              <span className="num">{counts.years}</span>
              <small>Years Old</small>
            </div>
            <div>
              <span className="num">{counts.experience}</span>
              <small>Years Experience</small>
            </div>
            <div>
              <span className="num">{counts.projects}</span>
              <small>Projects</small>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 