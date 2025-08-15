'use client'

import { motion } from 'framer-motion'
import { Card } from '../ui/Card'

const skills = [
  { name: 'HTML5', icon: 'fa-brands fa-html5', description: 'Pengalaman membangun komponen dan tooling seputar HTML5.' },
  { name: 'CSS3', icon: 'fa-brands fa-css3-alt', description: 'Pengalaman membangun komponen dan tooling seputar CSS3.' },
  { name: 'JavaScript', icon: 'fa-brands fa-js', description: 'Pengalaman membangun komponen dan tooling seputar JavaScript.' },
  { name: 'React', icon: 'fa-brands fa-react', description: 'Pengalaman membangun komponen dan tooling seputar React.' },
  { name: 'Node.js', icon: 'fa-brands fa-node-js', description: 'Pengalaman membangun komponen dan tooling seputar Node.js.' },
  { name: 'Python', icon: 'fa-brands fa-python', description: 'Pengalaman membangun komponen dan tooling seputar Python.' },
  { name: 'Git', icon: 'fa-brands fa-git-alt', description: 'Pengalaman membangun komponen dan tooling seputar Git.' },
  { name: 'Docker', icon: 'fa-brands fa-docker', description: 'Pengalaman membangun komponen dan tooling seputar Docker.' },
  { name: 'Vite', icon: 'fa-solid fa-bolt', description: 'Pengalaman membangun komponen dan tooling seputar Vite.' }
]

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="section-title mb-10"
        >
          Keahlian
        </motion.h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card variant="skill" className="p-6">
                <>
                  <i className={`${skill.icon} text-3xl text-fuchsia-300 mb-4`}></i>
                  <h4 className="text-lg font-semibold mb-2">{skill.name}</h4>
                  <p className="text-slate-300/80 text-sm">{skill.description}</p>
                </>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
} 