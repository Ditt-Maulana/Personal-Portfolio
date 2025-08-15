import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'project' | 'skill'
}

export function Card({ children, className, variant = 'default' }: CardProps) {
  const baseClasses = 'border border-white/10 rounded-xl transition-all duration-300'
  
  const variantClasses = {
    default: 'bg-slate-900/50',
    project: 'bg-slate-900/50 hover:border-fuchsia-500/30 transform hover:scale-105 hover:shadow-xl hover:shadow-fuchsia-500/10',
    skill: 'bg-slate-900/50 hover:border-fuchsia-500/30 transform hover:scale-105 text-center'
  }
  
  const classes = cn(baseClasses, variantClasses[variant], className)
  
  return (
    <div className={classes}>
      {children}
    </div>
  )
} 