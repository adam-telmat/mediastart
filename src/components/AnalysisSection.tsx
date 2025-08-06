import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Shield, Lightbulb, AlertTriangle, BarChart3 } from 'lucide-react'

const AnalysisSection: React.FC = () => {
  const marketStats = [
    { label: 'Croissance RP digitales', value: '+15%', desc: 'annuel' },
    { label: 'Médias partenaires', value: '700+', desc: 'premium' },
    { label: 'TPE/PME cherchent visibilité', value: '80%', desc: 'post-COVID' },
  ]

  const swotData = {
    forces: [
      'Réseau étendu et qualitatif de plus de 700 médias partenaires, incluant des titres prestigieux nationaux et internationaux',
      'Innovation marquante avec la plateforme 123.media, unique en France, facilitant l\'achat d\'articles sponsorisés pour les TPE/PME',
      'Culture d\'entreprise reconnue, avec une excellente réputation interne (2e place HappyIndex®AtWork 2023), favorisant l\'engagement et la fidélisation des collaborateurs',
      'Croissance rapide et structurée : effectifs doublés en 2 ans, augmentation significative du capital et expansion des locaux'
    ],
    faiblesses: [
      'Jeune entreprise (créée en 2022), encore en phase d\'affirmation et de structuration sur certains processus',
      'Présence physique concentrée en région Provence-Alpes-Côte d\'Azur (à Marseille), même si la couverture nationale est assurée via le digital et les pages locales',
      'Pôle Lead Generation en développement, avec des approches d\'automatisation et data-driven qui évoluent encore vers la maturité',
      'Forte influence des fondateurs dans la direction, ce qui est classique dans les startups en croissance mais peut représenter un enjeu de scalabilité managériale'
    ],
    opportunites: [
      'Expansion rapide à l\'échelle nationale grâce à une stratégie digitale bien pensée et des pages locales optimisées qui améliorent la visibilité partout en France',
      'Essor des technologies d\'intelligence artificielle et d\'automatisation, offrant un levier de performance important sur la génération de leads et la qualification client',
      'Marché des TPE/PME en forte demande de visibilité digitale, un segment souvent sous-servi par les grandes agences parisiennes',
      'Perspectives de développement produit autour du matching intelligent entre médias et clients grâce à l\'IA, qui peut renforcer la valeur ajoutée de l\'agence'
    ],
    menaces: [
      'Évolutions constantes et parfois pénalisantes des algorithmes Google, affectant la visibilité organique et la performance des campagnes digitales',
      'Concurrence accrue dans le secteur des relations presse digitales, avec des acteurs bien implantés comme WellCom, Yucatan et d\'autres spécialistes des PME/TPE',
      'Enjeux réglementaires liés au RGPD nécessitant une vigilance permanente et une adaptation constante des pratiques, notamment autour de la prospection automatisée',
      'Risque de saturation du marché français des relations presse digitales, impliquant la nécessité d\'innovation et de différenciation continue'
    ]
  }

  const projectionData = [
    { metric: 'CA (M€)', values: [5, 8, 12, 15], years: ['2024', '2025', '2026', '2027'] },
    { metric: 'Équipe', values: [30, 45, 70, 100], years: ['2024', '2025', '2026', '2027'] },
    { metric: 'Leads/Mois', values: [1000, 2000, 3500, 5000], years: ['2024', '2025', '2026', '2027'] },
  ]

  return (
    <section id="analysis" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-mediastart-purple/20 border border-mediastart-purple/30 text-mediastart-accent text-sm font-mono mb-6">
            🎯 ANALYSE STRATÉGIQUE
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-mediastart-white mb-4">
            ANALYSE STRATÉGIQUE MEDIASTART
          </h2>
          <p className="text-xl text-mediastart-gray-text max-w-3xl mx-auto">
            Évaluation complète du positionnement et des opportunités de croissance
          </p>
        </motion.div>

        {/* Market Intelligence */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-8 h-8 text-mediastart-accent" />
              <h3 className="text-2xl font-bold text-mediastart-white">INTELLIGENCE MARCHÉ</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {marketStats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center p-6 bg-mediastart-gray/20 rounded-xl"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="text-3xl font-bold text-mediastart-accent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-mediastart-white font-medium mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-mediastart-gray-text">
                    {stat.desc}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-mediastart-purple/10 border border-mediastart-purple/30 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-mediastart-accent mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-mediastart-white">POSITIONNEMENT:</strong>
                  <span className="text-mediastart-gray-text ml-2">
                    MediaStart se positionne comme l'intermédiaire digital innovant entre TPE/PME et médias premium
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SWOT Analysis */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <Shield className="w-8 h-8 text-mediastart-accent" />
              <h3 className="text-2xl font-bold text-mediastart-white">ANALYSE SWOT CRITIQUE</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Forces */}
              <motion.div
                className="bg-green-500/10 border border-green-500/30 rounded-xl p-6"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <h4 className="text-lg font-bold text-green-400">FORCES</h4>
                </div>
                <ul className="space-y-2">
                  {swotData.forces.map((item, index) => (
                    <li key={index} className="text-mediastart-gray-text flex items-start gap-2">
                      <span className="text-green-400 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Faiblesses */}
              <motion.div
                className="bg-red-500/10 border border-red-500/30 rounded-xl p-6"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  <h4 className="text-lg font-bold text-red-400">FAIBLESSES</h4>
                </div>
                <ul className="space-y-2">
                  {swotData.faiblesses.map((item, index) => (
                    <li key={index} className="text-mediastart-gray-text flex items-start gap-2">
                      <span className="text-red-400 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Opportunités */}
              <motion.div
                className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  <h4 className="text-lg font-bold text-blue-400">OPPORTUNITÉS</h4>
                </div>
                <ul className="space-y-2">
                  {swotData.opportunites.map((item, index) => (
                    <li key={index} className="text-mediastart-gray-text flex items-start gap-2">
                      <span className="text-blue-400 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Menaces */}
              <motion.div
                className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-yellow-400" />
                  <h4 className="text-lg font-bold text-yellow-400">MENACES</h4>
                </div>
                <ul className="space-y-2">
                  {swotData.menaces.map((item, index) => (
                    <li key={index} className="text-mediastart-gray-text flex items-start gap-2">
                      <span className="text-yellow-400 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Projection 2024-2027 */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="w-8 h-8 text-mediastart-accent" />
              <h3 className="text-2xl font-bold text-mediastart-white">PROJECTION 2024-2027</h3>
            </div>

            <div className="space-y-8">
              {projectionData.map((data, index) => (
                <motion.div
                  key={index}
                  className="bg-mediastart-gray/20 rounded-xl p-6"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-mediastart-white">{data.metric}</h4>
                    <div className="text-sm text-mediastart-gray-text font-mono">
                      Evolution projetée
                    </div>
                  </div>
                  
                  <div className="flex items-end justify-between h-24 mb-4">
                    {data.values.map((value, valueIndex) => (
                      <div key={valueIndex} className="flex flex-col items-center flex-1">
                        <motion.div
                          className="bg-gradient-to-t from-mediastart-purple to-mediastart-accent rounded-t w-8 mx-1"
                          initial={{ height: 0 }}
                          whileInView={{ height: `${(value / Math.max(...data.values)) * 80}px` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.8 + valueIndex * 0.2, duration: 0.8 }}
                        />
                        <div className="text-xs text-mediastart-accent font-bold mt-2">
                          {typeof value === 'number' && value >= 1000 ? `${value/1000}k` : value}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between text-xs text-mediastart-gray-text font-mono">
                    {data.years.map((year, yearIndex) => (
                      <span key={yearIndex}>{year}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Vision Statement */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="glass-effect rounded-2xl p-8 border-2 border-mediastart-accent/30">
            <h3 className="text-3xl font-bold gradient-text mb-4">
              "MediaStart – Plateforme Innovante de Relations Presse"
            </h3>
            <p className="text-lg text-mediastart-gray-text max-w-4xl mx-auto">
              MediaStart se distingue par son approche innovante combinant réseau médias premium et technologie digitale. 
              La plateforme 123.media représente un avantage concurrentiel unique, permettant aux TPE/PME d'accéder 
              à une visibilité médiatique de qualité. L'évolution vers des solutions d'automatisation et d'IA 
              offre des perspectives de croissance significatives dans un marché en pleine transformation.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AnalysisSection