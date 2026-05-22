import { motion } from 'framer-motion'
import { Check, Zap, Rocket, Palette, Cpu, Globe } from 'lucide-react'
import GradientButton from '../UI/GradientButton'

const services = [
  {
    icon: Rocket,
    title: "Applications 3D Web",
    description: "Développement d'applications 3D interactives avec performances optimisées",
    features: ["Three.js / React Three Fiber", "Animations fluides 60fps", "Responsive design", "SEO intégré"],
    price: "À partir de 1000€",
    popular: true,
  },
  {
    icon: Palette,
    title: "Portfolio 3D Immersif",
    description: "Création de portfolios interactifs avec animations 3D pour startups",
    features: ["Design unique", "Animations personnalisées", "Backend intégré", "Optimisé mobile"],
    price: "À partir de 2000€",
    popular: false,
  },
  {
    icon: Cpu,
    title: "Expériences Web AR/VR",
    description: "Développement d'expériences de réalité augmentée et virtuelle",
    features: ["WebXR compatible", "Performance mobile", "UI/UX avancée", "Analytics"],
    price: "À partir de 3500€",
    popular: false,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 relative overflow-hidden">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Mes services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Des solutions sur mesure pour transformer vos idées en expériences digitales mémorables
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`relative rounded-2xl p-8 hover-lift ${
                service.popular 
                  ? 'gradient-border bg-dark-card' 
                  : 'glass-effect'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center gap-2 px-4 py-1 bg-gradient-to-r from-primary to-secondary text-white rounded-full text-sm font-semibold">
                    <Zap className="w-4 h-4" />
                    Populaire
                  </div>
                </div>
              )}

              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.description}</p>

              <div className="space-y-3 mb-8">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gradient">{service.price}</div>
                  <div className="text-sm text-gray-500">Prix estimé</div>
                </div>
                <GradientButton 
                  href="#contact"
                  variant={service.popular ? "primary" : "secondary"}
                  className="text-sm px-6 py-2"
                >
                  Demander un devis
                </GradientButton>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl gradient-border"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Projet sur mesure ?</h3>
              <p className="text-gray-400">
                Discutons de votre vision et créons une solution unique adaptée à vos besoins
              </p>
            </div>
            <GradientButton 
              href="#contact"
              icon={Globe}
              variant="primary"
              className="whitespace-nowrap"
            >
              Planifier un appel
            </GradientButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}