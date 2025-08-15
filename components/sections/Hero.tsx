'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '../ui/Button'

export function Hero() {
  return (
    <section id="home" className="pt-28 md:pt-36 pb-16 relative">
      <div className="absolute inset-0 -z-10">
        <div className="aurora"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-fuchsia-300/80 text-sm uppercase tracking-[0.25em] mb-4">
            Mahasiswa TI & Junior Developer
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            <span className="gradient-text neon-text">Aditya Iman</span>
            <span className="block gradient-text-2">Maulana</span>
          </h1>
          <p className="mt-5 text-slate-300/80 max-w-prose">

          </p>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects" icon={<i className="fa-solid fa-eye" />}>
              Lihat Proyek
            </Button>
            <Button href="#contact" variant="secondary" icon={<i className="fa-regular fa-calendar" />}>
              Jadwalkan Diskusi
            </Button>
          </div>
          
          <div className="mt-10 flex flex-wrap items-center gap-6 opacity-80 text-sm">
            <span><i className='fa-solid fa-circle me-2 text-[8px]'></i>HTML5</span>
            <span><i className='fa-solid fa-circle me-2 text-[8px]'></i>CSS3</span>
            <span><i className='fa-solid fa-circle me-2 text-[8px]'></i>JavaScript</span>
            <span><i className='fa-solid fa-circle me-2 text-[8px]'></i>React</span>
            <span><i className='fa-solid fa-circle me-2 text-[8px]'></i>Node.js</span>
            <span><i className='fa-solid fa-circle me-2 text-[8px]'></i>Python</span>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="floating-card">
            <Image
              src="/Asset/foto3.jpg"
              alt="Aditya Iman Maulana"
              width={600}
              height={400}
              className="rounded-xl shadow-2xl ring-1 ring-white/10 w-full object-cover"
            />
            <div className="card-glow"></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 