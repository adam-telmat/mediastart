import React from 'react'
import { motion } from 'framer-motion'
import { User, MapPin, Briefcase, MessageSquare, AlertCircle, Target } from 'lucide-react'

const PersonasSection: React.FC = () => {
  const personas = [
    {
      name: 'Alex',
      title: 'CEO Startup Tech',
      age: '34 ans',
      location: 'Marseille',
      avatar: '👨‍💻',
      background: 'Ex-ingénieur, lance SaaS IA. Budget marketing 10k€/an',
      needs: 'Visibilité pour pitch investors',
      behaviors: 'Actif LinkedIn (5 posts/sem), ouvre 40% emails outbound',
      objections: '"Trop cher pour startup"',
      approach: 'Séquence LinkedIn + email automatisé : "Boostez votre funding avec Forbes à -50% – cas étude similaire"',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10 border-blue-500/30'
    },
    {
      name: 'Marie',
      title: 'Dirigeante PME Retail',
      age: '48 ans',
      location: 'Aix-en-Provence',
      avatar: '👩‍💼',
      background: 'Hérite entreprise familiale, CA 3M€',
      needs: 'Branding national pour e-commerce',
      behaviors: 'Recherche Google "RP PME abordable", 20% CTR ads',
      objections: '"Pas de temps pour setup"',
      approach: 'Outbound email + call SDR : "Gagnez 30% visibilité en 1 mois via Le Point – automatisé"',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10 border-green-500/30'
    },
    {
      name: 'Julien',
      title: 'CMO Scale-up',
      age: '42 ans',
      location: 'Paris',
      avatar: '👨‍💼',
      background: 'Expérience big tech, focus data',
      needs: 'ROI mesurable sur RP internationales',
      behaviors: 'Utilise HubSpot, analyse KPI quotidien',
      objections: '"Manque de data-proof"',
      approach: 'Navigator LinkedIn + démo dashboard : "Prédisez ROI avec notre IA – +150% conversions"',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-500/10 border-purple-500/30'
    }
  ]

  const personaInsights = [
    {
      icon: Target,
      title: 'APPROCHE PERSONNALISÉE',
      description: 'Chaque persona nécessite un canal et un message spécifique pour maximiser le taux de conversion'
    },
    {
      icon: MessageSquare,
      title: 'OBJECTIONS PRÉDICTIBLES',
      description: 'Les objections sont anticipées et intégrées dans les séquences d\'automation pour un closing optimal'
    },
    {
      icon: Briefcase,
      title: 'TIMING OPTIMAL',
      description: 'Les comportements analysés permettent d\'identifier les meilleurs moments pour engager chaque persona'
    }
  ]

  return (
    <section id="personas" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-mediastart-purple/20 border border-mediastart-purple/30 text-mediastart-accent text-sm font-mono mb-6">
            👤 PERSONAS DÉTAILLÉS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-mediastart-white mb-4">
            PERSONAS DÉTAILLÉS
          </h2>
          <p className="text-xl text-mediastart-gray-text max-w-3xl mx-auto">
            3 profils types pour une prospection B2B optimisée, enrichis d'insights data et comportements IA-prédits
          </p>
        </motion.div>

        {/* Personas Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {personas.map((persona, index) => (
            <motion.div
              key={index}
              className={`glass-effect rounded-2xl p-8 ${persona.bgColor} border hover:scale-105 transition-all duration-300`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              {/* Avatar and Basic Info */}
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{persona.avatar}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{persona.name}</h3>
                <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${persona.color} text-white font-semibold text-sm mb-2`}>
                  {persona.title}
                </div>
                <div className="flex items-center justify-center gap-4 text-sm text-gray-300">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {persona.age}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {persona.location}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase className="w-4 h-4 text-mediastart-accent" />
                    <h4 className="font-bold text-white text-sm">Background</h4>
                  </div>
                  <p className="text-gray-300 text-sm">{persona.background}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-mediastart-accent" />
                    <h4 className="font-bold text-white text-sm">Besoins</h4>
                  </div>
                  <p className="text-gray-300 text-sm">{persona.needs}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="w-4 h-4 text-mediastart-accent" />
                    <h4 className="font-bold text-white text-sm">Comportements</h4>
                  </div>
                  <p className="text-gray-300 text-sm">{persona.behaviors}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                    <h4 className="font-bold text-white text-sm">Objection</h4>
                  </div>
                  <p className="text-red-300 text-sm italic">{persona.objections}</p>
                </div>

                <div className="bg-mediastart-dark/50 rounded-lg p-4 mt-4">
                  <h4 className="font-bold text-mediastart-accent text-sm mb-2">🎯 APPROCHE PROSPECTION</h4>
                  <p className="text-gray-300 text-sm">{persona.approach}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Persona Insights */}
        <motion.div
          className="glass-effect rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-mediastart-white mb-8 text-center">
            INSIGHTS STRATÉGIQUES PERSONAS
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {personaInsights.map((insight, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-mediastart-purple/10 border border-mediastart-purple/30 rounded-xl"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <insight.icon className="w-8 h-8 text-mediastart-accent mx-auto mb-3" />
                <h4 className="font-bold text-mediastart-white mb-2">{insight.title}</h4>
                <p className="text-mediastart-gray-text text-sm">{insight.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Conversion Matrix */}
          <div className="bg-mediastart-dark/50 rounded-xl p-6">
            <h4 className="text-xl font-bold text-mediastart-white mb-6 text-center">
              MATRICE DE CONVERSION PRÉDICTIVE
            </h4>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-mediastart-purple/30">
                    <th className="text-left pb-3 text-mediastart-accent">Persona</th>
                    <th className="text-center pb-3 text-mediastart-accent">Canal Principal</th>
                    <th className="text-center pb-3 text-mediastart-accent">Taux Ouverture</th>
                    <th className="text-center pb-3 text-mediastart-accent">Taux Réponse</th>
                    <th className="text-center pb-3 text-mediastart-accent">Temps Conversion</th>
                  </tr>
                </thead>
                <tbody className="text-mediastart-gray-text">
                  <tr className="border-b border-mediastart-gray/20">
                    <td className="py-3 font-semibold text-mediastart-white">Alex (CEO Startup)</td>
                    <td className="py-3 text-center">LinkedIn + Email</td>
                    <td className="py-3 text-center text-green-400">40%</td>
                    <td className="py-3 text-center text-green-400">15%</td>
                    <td className="py-3 text-center">2-3 semaines</td>
                  </tr>
                  <tr className="border-b border-mediastart-gray/20">
                    <td className="py-3 font-semibold text-mediastart-white">Marie (PME Retail)</td>
                    <td className="py-3 text-center">Email + Call SDR</td>
                    <td className="py-3 text-center text-yellow-400">25%</td>
                    <td className="py-3 text-center text-yellow-400">8%</td>
                    <td className="py-3 text-center">4-6 semaines</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold text-mediastart-white">Julien (CMO Scale-up)</td>
                    <td className="py-3 text-center">LinkedIn + Démo</td>
                    <td className="py-3 text-center text-green-400">35%</td>
                    <td className="py-3 text-center text-green-400">20%</td>
                    <td className="py-3 text-center">1-2 semaines</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Key Takeaways */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="glass-effect rounded-2xl p-8 border-2 border-mediastart-accent/30">
            <h3 className="text-2xl font-bold gradient-text mb-4">
              STRATÉGIE MULTI-PERSONAS
            </h3>
            <p className="text-lg text-mediastart-gray-text max-w-4xl mx-auto mb-6">
              L'approche personnalisée par persona permet d'optimiser chaque touchpoint du funnel, 
              avec des messages adaptés aux objections spécifiques et des canaux privilégiés pour 
              maximiser le ROI de chaque segment.
            </p>
            <div className="flex justify-center gap-4 text-sm font-mono">
              <span className="bg-mediastart-purple/20 px-3 py-1 rounded-full">
                Conversion moyenne: +25%
              </span>
              <span className="bg-mediastart-purple/20 px-3 py-1 rounded-full">
                Cycle de vente: -30%
              </span>
              <span className="bg-mediastart-purple/20 px-3 py-1 rounded-full">
                ROI campagnes: +150%
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PersonasSection