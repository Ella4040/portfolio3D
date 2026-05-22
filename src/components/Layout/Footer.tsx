'use client'

import { motion } from 'framer-motion'
import { Heart, Code2, Coffee, Mail, Github, Linkedin, Youtube, Instagram,  Twitter, ArrowUp } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="relative mt-20 bg-dark-card border-t border-white/10">
      {/* Gradient decorative line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Brand section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-primary" />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-xl border border-primary/30"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gradient">Ella DOSSOU<span className="text-primary">.</span></h3>
                <p className="text-sm text-gray-400 mt-1">Ingénieure logiciel</p>
              </div>
            </div>
            
            <p className="text-gray-400 max-w-md">
              Je crée des expériences web 3D immersives qui transforment vos idées en réalité numérique.
              Spécialisé en Next.js, Three.js et animations modernes.
            </p>
            
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Coffee className="w-4 h-4" />
                <span>Disponible pour missions</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-400" />
                <span>Abomey-Calavi, Bénin</span>
              </div>
            </div>
          </motion.div>

          {/* Quick links section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="grid gap-8 md:grid-cols-3">
              {/* Navigation */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Navigation</h4>
                <ul className="space-y-3">
                  {['Accueil', 'À propos', 'Compétences', 'Projets', 'Services', 'Contact'].map((item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase().replace('à', 'a').replace(' ', '-')}`}
                        className="text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-2 group"
                      >
                        <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Technologies</h4>
                <div className="space-y-3">
                  {['Spring boot', 'React', 'Three.js', 'GraphQL API',  'TypeScript', 'Next.js 14', 'Tailwind CSS', 'Framer Motion'].map((tech) => (
                    <div key={tech} className="text-gray-400 hover:text-white transition-colors">
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              {/* Social & Contact */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Connectons-nous</h4>
                <div className="space-y-4">
                  <a
                    href="mailto:usouella@yahoo.fr"
                    className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-medium">usouell@yahoo.fr</div>
                      <div className="text-sm text-gray-500">Réponse sous 24h</div>
                    </div>
                  </a>
                  
                  <div className="flex gap-3 pt-2">
                    {[
                      { 
                        icon: Github, 
                        label: 'GitHub',
                        url: 'https://github.com/Ella4040',
                        color: 'hover:bg-gray-900 hover:text-white'
                      },
                      { 
                        icon: Linkedin, 
                        label: 'LinkedIn',
                        url: 'https://www.linkedin.com/in/sourouelladossou',
                        color: 'hover:bg-blue-600 hover:text-white'
                      },
                      { 
                        icon: Twitter, 
                        label: 'Twitter / X',
                        url: 'https://x.com/ella_dossou',
                        color: 'hover:bg-sky-500 hover:text-white'
                      },
                      { 
                        icon: Instagram, 
                        label: 'Instagram',
                        url: 'https://instagram.com/ella.dossou',
                        color: 'hover:bg-pink-600 hover:text-white'
                      },
                      { 
                        icon: Youtube, 
                        label: 'YouTube',
                        url: 'https://youtube.com/c/EllaDossou',
                        color: 'hover:bg-red-600 hover:text-white'
                      }
                    ].map((social) => (
                      <motion.a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        whileHover={{ y: -5, scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative"
                        aria-label={`${social.label} - Nouvelle fenêtre`}
                      >
                        <div className={`
                          w-10 h-10 rounded-full 
                          bg-dark-card border border-white/10 
                          flex items-center justify-center
                          text-gray-400
                          transition-all duration-300
                          group-hover:border-transparent
                          ${social.color}
                        `}>
                          <social.icon className="w-5 h-5" />
                        </div>
                        
                        {/* Tooltip au hover */}
                        <div className="
                          absolute -top-8 left-1/2 transform -translate-x-1/2
                          px-2 py-1 bg-dark text-xs text-white rounded
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300
                          whitespace-nowrap pointer-events-none
                        ">
                          {social.label}
                        </div>
                      </motion.a>
                    ))}
                  </div> 
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          {/* Copyright */}
          <div className="text-gray-500 text-sm">
            © {currentYear} Ella DOSSOU. Tous droits réservés.
            <span className="mx-2">•</span>
            <span>Fait avec</span>
            <Heart className="w-4 h-4 text-red-400 inline mx-1" />
            <span>et passion</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-primary transition-colors">
              Mentions légales
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Conditions d'utilisation
            </a>
          </div>

          {/* Back to top button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-primary hover:border-primary/40 transition-all duration-300 flex items-center gap-2 group"
          >
            <span className="text-sm font-medium">Retour en haut</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* 3D Developer badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border border-white/5">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-gray-400">
              Développeuse freelance • Disponible pour nouveaux projets
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}