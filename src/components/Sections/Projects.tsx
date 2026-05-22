'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowRight, Zap, Users } from 'lucide-react'
import { useState } from 'react'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Plateforme d\'investissement',
      description: 'Plateforme d\'investissement avec des rendements quotidiens garantis.',
      category: 'fullstack',
      tags: ['Javascript', 'Symfony', 'Script', 'MySQL', 'Docker'],
      image: '/images/black.png',
      liveUrl: 'https://blackrockinvestment.eu/',
      githubUrl: 'https://github.com/Ella4040/blackinvestment',
      features: [
        'Investissement, Dépôt Retrait',
        'Système de transaction en temps réel',
        'Paiement sécurisé Stripe',
        'Dashboard admin complet'
      ]
    },
    {
      id: 2,
      title: 'Application Mobile de Fitness',
      description: 'Application mobile avec suivi d\'activités et planification d\'entraînements.',
      category: 'mobile',
      tags: ['Flutter', 'Firebase', 'Python', 'MySQL', 'Docker'],
      image: '/projects/fitness.jpg',
      liveUrl: 'https://play.google.com/store/apps/details?id=com.fitness.app',
      githubUrl: 'https://github.com/votre-profil/fitness-app',
      features: [
        'Suivi GPS des activités sportives',
        'Planification intelligente d\'entraînements',
        'Intégration avec wearables',
        'Statistiques détaillées'
      ]
    },
    {
      id: 3,
      title: 'Dashboard pour Patient & Gycologue',
      description: 'Tableau de bord de visualisation de données des patients.',
      category: 'fullstack',
      tags: ['Django', 'TypeScript', 'Symfony', 'MySQL', 'Javascript'],
      image: '/images/calendar.png',
      liveUrl: 'https://analytics-demo.fr',
      githubUrl: 'https://github.com/votre-profil/analytics-dashboard',
      features: [
        'Visualisation de données en temps réel',
        'Graphiques interactifs',
        'Planification de rendez-vous',
        'Multi-utilisateurs avec rôles'
      ]
    },
    {
      id: 4,
      title: 'Portfolio ',
      description: 'Site portfolio interactif avec animations 3D et expérience utilisateur unique.',
      category: 'frontend',
      tags: ['React', 'Three.js', 'Framer Motion', 'Tailwind', 'Vite'],
      image: '/images/portfolio.png',
      liveUrl: 'https://portfolio-3d.fr',
      githubUrl: 'https://github.com/votre-profil/portfolio-3d',
      features: [
        'Animations 3D avec Three.js',
        'Design responsive et moderne',
        'Optimisation des performances',
        'Intégration CMS headless'
      ]
    },
    {
      id: 5,
      title: 'API de Gestion de Contenu',
      description: 'API RESTful complète pour système de gestion de contenu d\'entreprise.',
      category: 'backend',
      tags: ['Python', 'Django REST', 'PostgreSQL', 'Docker', 'JWT'],
      image: '/projects/api.jpg',
      liveUrl: 'https://api-docs.demo.fr',
      githubUrl: 'https://github.com/votre-profil/content-api',
      features: [
        'Authentification JWT/OAuth2',
        'Documentation Swagger/OpenAPI',
        'Rate limiting et cache',
        'Tests automatisés complets'
      ]
    },
    {
      id: 6,
      title: 'Jeu Éducatif Web',
      description: 'Jeu interactif pour l\'apprentissage de la programmation pour enfants.',
      category: 'frontend',
      tags: ['JavaScript', 'HTML5 Canvas', 'Node.js', 'Socket.io', 'MongoDB'],
      image: '/projects/game.jpg',
      liveUrl: 'https://edu-game.fr',
      githubUrl: 'https://github.com/votre-profil/educational-game',
      features: [
        'Moteur de jeu personnalisé',
        'Multi-joueurs en temps réel',
        'Système de progression',
        'Interface adaptée aux enfants'
      ]
    }
  ]

  const filters = [
    { id: 'all', label: 'Tous les projets' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'mobile', label: 'Mobile' }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Mes Réalisations</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Projets <span className="text-gradient">Notables</span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            Découvrez une sélection de projets sur lesquels j'ai travaillé, 
            démontrant mon expertise technique et ma capacité à livrer des solutions complètes.
          </p>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-linear-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-dark-card border border-white/10 text-gray-400 hover:border-primary/50'
                }`}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect rounded-2xl overflow-hidden hover-lift group"
            >
              {/* Project Image - CHANGÉ ICI */}
              <div className="h-48 relative overflow-hidden bg-dark">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback si l'image ne charge pas
                    e.currentTarget.style.display = 'none'
                    const parent = e.currentTarget.parentElement
                    if (parent) {
                      parent.innerHTML = `
                        <div class="absolute inset-0 bg-linear-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                          <div class="text-5xl font-bold text-white/20">${project.title.charAt(0)}</div>
                        </div>
                        <div class="absolute top-4 right-4 flex gap-2">
                          ${project.tags.slice(0, 2).map(tag => 
                            `<span class="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white">${tag}</span>`
                          ).join('')}
                        </div>
                      `
                    }
                  }}
                />
                
                {/* Overlay pour les tags */}
                <div className="absolute top-4 right-4 flex gap-2">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Overlay gradient au hover */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  </div>
                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary"
                        aria-label="Voir en ligne"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-300"
                        aria-label="Code source"
                      >
                        <Github className="w-5 h-5" />
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-dark border border-white/10 rounded-full text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Category Badge */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="text-sm">
                    <span className="text-gray-500">Catégorie: </span>
                    <span className="text-primary font-medium capitalize">{project.category}</span>
                  </div>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-sm text-primary font-medium flex items-center gap-1 group"
                  >
                    Voir les détails
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Vous avez un projet en tête ?
            </h3>
            <p className="text-gray-400 mb-6">
              Que ce soit un site web, une application mobile, ou une solution sur mesure, 
              je serais ravi de discuter de votre projet et de vous aider à le concrétiser.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-linear-to-r from-primary to-secondary text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
              >
                <Users className="w-5 h-5" />
                Discuter de votre projet
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/10 transition-colors"
              >
                Voir plus de projets
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}