import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface GradientButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  icon?: LucideIcon
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
}

export default function GradientButton({ 
  children, 
  onClick, 
  href, 
  icon: Icon, 
  variant = 'primary',
  className = '' 
}: GradientButtonProps) {
  const baseClasses =
    "relative px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden group"

  const variants = {
    primary:
      "bg-gradient-to-r from-primary via-secondary to-accent text-white hover:shadow-[0_0_40px_rgba(0,217,255,0.5)]",
    secondary:
      "bg-dark-card border border-primary/30 text-primary hover:border-primary hover:bg-primary/10",
    outline:
      "border-2 border-white/20 text-white hover:border-primary hover:text-primary"
  }

  const Component = href ? 'a' : 'button'

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block"
    >
      <Component
        href={href}
        onClick={onClick}
        className={`${baseClasses} ${variants[variant]} ${className}`}
      >
        <span className="relative z-10">{children}</span>
        {Icon && <Icon className="w-5 h-5 relative z-10" />}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      </Component>
    </motion.div>
  )
}
