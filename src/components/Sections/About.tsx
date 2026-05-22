'use client'

import { motion } from 'framer-motion'
import { User, Target, Rocket, Lightbulb, Users, Clock, ArrowRight } from 'lucide-react'

export default function About() {
  const milestones = [
    {
      year: '2026',
      title: 'Projets Full-Stack',
      description: 'Focus sur les expériences interactives avec Three.js et WebGL'
    },
    {
      year: '2025',
      title: 'Projets Full-Stack',
      description: 'Architectures complètes Django/React avec bases de données avancées'
    },
    {
      year: '2024',
      title: 'Premiers projets professionnels',
      description: 'Applications web et solutions sur mesure pour clients'
    },
    {
      year: '2023',
      title: 'Formation & Découverte',
      description: 'Exploration des technologies web modernes et bonnes pratiques'
    }
  ]

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation Pragmatique',
      description: 'Je choisis la solution la plus adaptée, pas la plus complexe.'
    },
    {
      icon: Users,
      title: 'Collaboration Efficace',
      description: 'Je communique clairement et m\'intègre rapidement aux équipes.'
    },
    {
      icon: Clock,
      title: 'Respect des Délais',
      description: 'Je livre des produits fonctionnels dans les temps impartis.'
    },
    {
      icon: Target,
      title: 'Focus Résultats',
      description: 'Chaque ligne de code doit servir l\'objectif métier.'
    }
  ]

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <User className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Mon histoire</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="text-gradient">Ingénieure Passionnée,</span>
            <br />
            <span className="text-white">Solutionneuse Créative</span>
          </h1>
          
          <p className="text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Je ne me limite pas au code : je conçois des solutions complètes,
            <span className="text-primary font-semibold"> du concept à la livraison,</span> qui apportent une réelle valeur aux utilisateurs et aux projets.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Story & Approach */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            {/* My Story */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white mb-4">
                Du Problème à la Solution
              </h2>
              
              <div className="space-y-4 text-lg">
                <p className="text-gray-300 leading-relaxed">
                  Il y a 4 ans, je me suis plongé dans le développement avec une simple question : 
                  <span className="text-primary font-semibold"> "Comment créer quelque chose de réellement utile ?"</span>
                </p>
                
                <p className="text-gray-300 leading-relaxed">
                  Cette quête m'a conduit à explorer aussi bien le backend solide avec 
                  <span className="text-primary"> Java et Python</span> que les interfaces dynamiques avec 
                  <span className="text-primary"> que les interfaces intuitives côté client. Mais au-delà des technologies,</span>. Mais au-delà des technologies, 
                  j'ai appris une leçon essentielle : 
                </p>
                
                <div className="relative p-6 rounded-2xl bg-linear-to-r from-primary/10 via-secondary/10 to-accent/10 border border-primary/20">
                  <Lightbulb className="absolute -top-3 -left-3 w-8 h-8 text-primary" />
                  <p className="text-white font-semibold text-lg italic">
                    "La meilleure technologie est celle qui répond parfaitement au besoin dans 
                    le cadre d’un projet complet, pas la plus récente ou populaire."
                  </p>
                </div>
                
                <p className="text-gray-300 leading-relaxed">
                  Aujourd'hui, je mets cette approche au service de chaque projet, 
                   du concept à la livraison, qu'il s'agisse d'applications web, 
                   mobiles ou d'expériences interactives.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">
                Mes Principes de Travail
              </h3>
              
              <div className="grid gap-4">
                {values.map((value, index) => {
                  const Icon = value.icon
                  return (
                    <motion.div
                      key={value.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-lg bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">{value.title}</h4>
                        <p className="text-gray-400">{value.description}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Timeline & Differentiator */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            {/* Timeline */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white mb-6">
                Mon Parcours Évolutif
              </h3>
              
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-linear-to-b from-primary via-secondary to-accent" />
                
                <div className="space-y-10">
                  {milestones.map((milestone, index) => (
                    <motion.div
                      key={milestone.year}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="relative flex items-start gap-6"
                    >
                      {/* Year marker */}
                      <div className="relative z-10">
                        <div className="w-12 h-12 rounded-full bg-dark border-2 border-primary flex items-center justify-center shrink-0">
                          <span className="font-bold text-primary">{milestone.year}</span>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="pt-2">
                        <h4 className="text-xl font-semibold text-white mb-2">
                          {milestone.title}
                        </h4>
                        <p className="text-gray-400">
                          {milestone.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* What Makes Me Different */}
            <div className="space-y-6">
              <div className="glass-effect rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Ma Spécificité : La Polyvalence Critique
                </h3>
                
                <div className="space-y-4">
                  <p className="text-gray-300">
                    Plutôt que de me limiter à une seule stack, je m’appuie sur ma capacité à
                    
                    <span className="text-primary font-semibold"> comprendre l’architecture et les enjeux dans leur ensemble</span>.
                  </p>
                  
                  <ul className="space-y-3">
                    {[
                       "Je conçois des architectures backend tout en pensant à l’expérience utilisateur",
                        "J’intègre les problématiques de performance et de données dès la conception",
                        "Je privilégie des choix techniques durables et adaptés",
                        "Je sélectionne Java et Python selon les contraintes fonctionnelles et techniques"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Rocket className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <p className="text-gray-300 pt-4">
                    Cette vision globale me permet de proposer des solutions 
                    <span className="text-primary font-semibold"> cohérentes, maintenables et adaptées </span> 
                     aux besoins réels du projet.
                  </p>
                </div>
              </div>

              {/* Call to Action */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-gray-400 mb-4">
                  Vous cherchez une ingénieure qui comprend le tableau d'ensemble ?
                </p>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-linear-to-r from-primary/10 to-secondary/10 border border-primary/30 text-primary rounded-full font-semibold hover:border-primary hover:bg-primary/20 transition-all"
                >
                  Discutons de votre vision
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 pt-12 border-t border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Projets Livrés", value: "50+", description: "De la POC à la production" },
              { label: "Taux de Satisfaction", value: "100%", description: "Clients heureux" },
              { label: "Stack Maîtrisée", value: "15+", description: "Technologies diverses" },
              { label: "Années d'Évolution", value: "4", description: "Apprentissage continu" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="font-semibold text-white mb-1">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}