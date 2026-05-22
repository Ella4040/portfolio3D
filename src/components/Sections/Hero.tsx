import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Code2, Globe } from 'lucide-react'
import Scene from '../ThreeD/Scene'
import GradientButton from '../UI/GradientButton'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen pt-20 md:pt-0 relative overflow-hidden">
      <div className="section-padding py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Disponible pour missions freelance</span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="block text-gradient">Ingénieure Logiciel</span>
              <span className="block">Web & Mobile</span>
              <span className="block text-gradient">Créative</span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl">
              Étudiant en 4ᵉ année d’ingénierie logicielle et développeur web & mobile, je transforme les idées en expériences numériques immersives. 
              Je crée des projets innovants côté client et serveur en appliquant les meilleures pratiques de l’ingénierie logicielle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <GradientButton 
                href="#contact"
                icon={ArrowRight}
                variant="primary"
              >
                Démarrer un projet
              </GradientButton>
              
              <GradientButton 
                href="#projects"
                variant="outline"
              >
                Voir mes réalisations
              </GradientButton>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center p-4 rounded-xl glass-effect">
                <div className="text-3xl font-bold text-gradient">50+</div>
                <div className="text-sm text-gray-400">Projets livrés</div>
              </div>
              <div className="text-center p-4 rounded-xl glass-effect">
                <div className="text-3xl font-bold text-gradient">100%</div>
                <div className="text-sm text-gray-400">Satisfaction client</div>
              </div>
              <div className="text-center p-4 rounded-xl glass-effect">
                <div className="text-3xl font-bold text-gradient">3 ans</div>
                <div className="text-sm text-gray-400">Expérience</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <Scene />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
              
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}