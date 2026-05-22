import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, CheckCircle } from 'lucide-react'
import emailjs from "@emailjs/browser";
import GradientButton from '../UI/GradientButton'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Remplacez par vos IDs EmailJS
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        {
          from_name: formData.name,
          from_email: formData.email,
          company: formData.company,
          budget: formData.budget,
          message: formData.message,
        },
        'YOUR_USER_ID'
      )
      setIsSubmitted(true)
      setFormData({ name: '', email: '', company: '', budget: '', message: '' })
    } catch (error) {
      console.error('Error:', error)
      alert('Erreur d\'envoi. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section id="contact" className="py-20">
        <div className="section-padding">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Message envoyé !</h2>
            <p className="text-gray-400 mb-8">
              Je vous répondrai dans les 24 heures pour discuter de votre projet.
            </p>
            <GradientButton 
              onClick={() => setIsSubmitted(false)}
              variant="outline"
            >
              Nouveau message
            </GradientButton>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-20">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Travaillons ensemble</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Prêt à donner vie à votre projet ? Parlons-en dès maintenant.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8">Contact rapide</h3>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4 p-4 rounded-xl glass-effect hover-lift">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Email</h4>
                  <p className="text-gray-400">usouella@yahoo.fr</p>
                  <p className="text-sm text-gray-500">Réponse sous 24h</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl glass-effect hover-lift">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Téléphone</h4>
                  <p className="text-gray-400">+229 01 65 94 95 89</p>
                  <p className="text-sm text-gray-500">Lun-Sam, 9h-18h</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl glass-effect hover-lift">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">Localisation</h4>
                  <p className="text-gray-400">Abomey-Calavi, Bénin</p>
                  <p className="text-sm text-gray-500">Travail à distance</p>
                </div>
              </div>
            </div>
              {/*  je te commente d'abord
            <div className="p-6 rounded-2xl glass-effect">
              <h4 className="text-xl font-bold mb-4">Pourquoi me choisir ?</h4>
              <ul className="space-y-3">
                {[
                  "Expertise technique avancée",
                  "Communication transparente",
                  "Livraison dans les délais",
                  "Support post-projet",
                  "Solutions innovantes",
                  "Approche centrée client"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
             */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg glass-effect border border-white/5 focus:border-primary/50 focus:outline-none transition-colors"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg glass-effect border border-white/5 focus:border-primary/50 focus:outline-none transition-colors"
                    placeholder="contact@entreprise.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Entreprise
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg glass-effect border border-white/5 focus:border-primary/50 focus:outline-none transition-colors"
                    placeholder="Nom de votre entreprise"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Budget estimé *
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg glass-effect border border-white/5 focus:border-primary/50 focus:outline-none transition-colors"
                  >
                    <option value="">Sélectionnez</option>
                    <option value="1k-3k">1 000€ - 3 000€</option>
                    <option value="3k-5k">2 000€ - 5 000€</option>
                    <option value="5k-10k">3500 € - 8000 €</option>
                    <option value="10k+">8 000€+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Décrivez votre projet *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg glass-effect border border-white/5 focus:border-primary/50 focus:outline-none transition-colors resize-none"
                  placeholder="Décrivez votre projet, vos objectifs et vos attentes..."
                />
              </div>

              <GradientButton
                type="submit"
                disabled={isSubmitting}
                icon={Send}
                variant="primary"
                className="w-full"
              >
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
              </GradientButton>

              <p className="text-sm text-gray-500 text-center">
                Je traite toutes les demandes dans les 24 heures ouvrables
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}