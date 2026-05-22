'use client'

import { motion } from 'framer-motion'
import { Code2, Database, Palette, Server, Smartphone, Cloud } from 'lucide-react'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend & Mobile',
      icon: Smartphone,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'JavaScript/ES6+', level: 95 },
        { name: 'React.js/Next.js', level: 90 },
        { name: 'HTML5/CSS3/Tailwind', level: 92 },
        { name: 'Flutter/Dart', level: 85 },
        { name: 'TypeScript', level: 88 },
        { name: 'Three.js/WebGL', level: 80 }
      ]
    },
    {
      title: 'Backend & API',
      icon: Server,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Python/Django', level: 88 },
        { name: 'Node.js/Express', level: 85 },
        { name: 'Java – Spring Boot (Spring MVC, Spring Security, Spring Data JPA)', level: 82 },
        { name: 'REST/GraphQL API', level: 90 },
        { name: 'Authentication (JWT/OAuth)', level: 87 },
        { name: 'WebSockets', level: 78 }
      ]
    },
    {
      title: 'Bases de Données',
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'MongoDB', level: 83 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'Redis', level: 75 },
        { name: 'ORM (Prisma, Mongoose)', level: 82 },
        { name: 'Optimisation SQL', level: 78 }
      ]
    },
    {
      title: 'DevOps & Outils',
      icon: Cloud,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Docker', level: 80 },
        { name: 'Git/GitHub/GitLab', level: 92 },
        { name: 'CI/CD', level: 78 },
        { name: 'AWS/Heroku/Vercel', level: 75 },
        { name: 'Webpack/Vite', level: 85 },
        { name: 'Testing (Jest, Cypress)', level: 80 }
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Mes Compétences</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Expertise <span className="text-gradient">Technique</span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Des compétences couvrant l’ensemble du cycle de développement : 
            frontend, backend, bases de données et outils d’intégration.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect rounded-2xl p-6 hover-lift"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                    <p className="text-sm text-gray-400">
                      {category.skills.length} compétences maîtrisées
                    </p>
                  </div>
                </div>

                {/* Skills List */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-primary font-semibold">{skill.level}%</span>
                      </div>
                      
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            duration: 1, 
                            delay: (categoryIndex * 0.2) + (skillIndex * 0.05),
                            ease: "easeOut"
                          }}
                          viewport={{ once: true }}
                          className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>Niveau moyen: {Math.round(category.skills.reduce((acc, s) => acc + s.level, 0) / category.skills.length)}%</span>
                    <span className="text-primary">Expert</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="grid md:grid-cols-3 gap-6">
            {/* Learning Mindset */}
            <div className="glass-effect rounded-2xl p-6 hover-lift">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
                <Code2 className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Apprentissage Continu</h4>
              <p className="text-gray-400 text-sm">
                Veille constante et mise à jour régulière des compétences techniques.
              </p>
            </div>

            {/* Problem Solving */}
            <div className="glass-effect rounded-2xl p-6 hover-lift">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mb-4">
                <Palette className="w-6 h-6 text-green-400" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Résolution de Problèmes</h4>
              <p className="text-gray-400 text-sm">
                Analyse et optimisation de solutions fiables et performantes.
              </p>
            </div>

            {/* Collaboration */}
            <div className="glass-effect rounded-2xl p-6 hover-lift">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4">
                <Cloud className="w-6 h-6 text-purple-400" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Collaboration Agile</h4>
              <p className="text-gray-400 text-sm">
                Travail efficace en équipe avec les méthodes Agile.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}