'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Card } from '../ui/Card'

const projects = [
  {
    id: 1,
    title: 'Web Portfolio',
    description: 'Web portfolio sederhana dengan HTML, CSS, dan JS.',
    image: '/Asset/web.png',
    url: 'https://web-portofolio-ditt-maulana.vercel.app/',
    tags: ['HTML', 'CSS', 'JS']
  },
  {
    id: 2,
    title: 'Landing Page',
    description: 'Landing page modern dengan animasi ringan dan CTA kuat.',
    image: '/Asset/landing-page.jpg',
    url: 'https://zen-store--mu.vercel.app/#products',
    tags: ['HTML', 'CSS3', 'JS']
  },
  {
    id: 3,
    title: 'Web Kelas',
    description: 'Aplikasi kelas dengan stack Node.js + React + Vite.',
    image: '/Asset/kelas.png',
    url: 'https://web-class-akl1.vercel.app/',
    tags: ['Node.js', 'React', 'Vite']
  }
]

export function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Proyek Unggulan
          </motion.h2>
          <a href="https://github.com/Ditt-Maulana" className="link" target="_blank" rel="noopener">
            <i className="fa-brands fa-github"></i>
          </a>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card variant="project" className="overflow-hidden">
                <>
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block relative group cursor-pointer"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-white text-center">
                        <i className="fa-solid fa-external-link-alt text-2xl mb-2"></i>
                        <p className="text-sm font-medium">Kunjungi Website</p>
                      </div>
                    </div>
                  </a>
                  <div className="project-body">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-slate-300/80 mb-4">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map(tag => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
} 