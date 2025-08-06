import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, Store, TrendingUp, Sprout } from 'lucide-react'

const ICPSection: React.FC = () => {
  const icpData = [
    {
      icon: Rocket,
      title: 'Startups Tech/Inno',
      percentage: '30%',
      profile: 'TPE <50 salariés, CA <2M€',
      geo: 'PACA/Île-de-France',
      need: 'Visibilité pour levées de fonds',
      valueProp: 'Articles Forbes à -50% via 123.media, boost visibilité investisseurs',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10 border-blue-500/30'
    },
    {
      icon: Store,
      title: 'PME Traditionnelles',
      percentage: '40%',
      profile: '50-250 salariés, CA 2-10M€',
      geo: 'Secteurs retail/industrie, provinciales',
      need: 'Branding local-national',
      valueProp: 'RP Le Figaro + WebTV pour notoriété, automatisée via HubSpot',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10 border-green-500/30'
    },
    {
      icon: TrendingUp,
      title: 'Scale-ups Digitales',
      percentage: '20%',
      profile: '>250 salariés, CA >10M€',
      geo: 'Focus export international',
      need: 'Crédibilité internationale',
      valueProp: 'Matching IA médias + analytics ROI en temps réel',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-500/10 border-purple-500/30'
    },
    {
      icon: Sprout,
      title: 'Nouveaux Entrants',
      percentage: '10%',
      profile: 'Freelances/TPE naissantes',
      geo: 'CA <500k€',
      need: 'Visibilité rapide/low-cost',
      valueProp: 'Ventes flash -50% via 123.media',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10 border-orange-500/30'
    }
  ]

  const detailedICP = [
    {
      id: 'ICP1',
      title: 'CEO Startup Tech',
      description: 'Jeune entreprise tech (ex: SaaS Marseille), CEO 25-40 ans, ambitieux',
      criteria: 'CA <1M€, <20 employés, funding stage',
      painPoints: 'Accès médias nationaux cher/saturé',
      valueProp: 'Articles Forbes à -50% via 123.media, boost visibilité investisseurs'
    },
    {
      id: 'ICP2',
      title: 'Dirigeant PME Retail',
      description: 'PME familiale en PACA, dirigeant 40-55 ans, focus croissance locale',
      criteria: 'CA 2-5M€, 50-100 employés, secteur commerce',
      painPoints: 'Visibilité limitée vs. grands concurrents',
      valueProp: 'RP Le Figaro + WebTV pour notoriété, automatisée via HubSpot'
    },
    {
      id: 'ICP3',
      title: 'CMO Scale-up',
      description: 'Entreprise digitale en expansion EU, CMO data-driven',
      criteria: 'CA >10M€, >100 employés, international',
      painPoints: 'ROI faible sur RP traditionnelles',
      valueProp: 'Matching IA médias + analytics ROI en temps réel'
    }
  ]

  return (
    <section id="icp" className="py-20 bg-mediastart-gray/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-mediastart-purple/20 border border-mediastart-purple/30 text-mediastart-accent text-sm font-mono mb-6">
            👥 ICP & SEGMENTATION
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-mediastart-white mb-4">
            ICP & SEGMENTATION CLIENTS
          </h2>
          <p className="text-xl text-mediastart-gray-text max-w-3xl mx-auto">
            4 segments cibles pour une approche data-driven
          </p>
        </motion.div>

        {/* Segmentation Overview */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass-effect rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-mediastart-white mb-6 text-center">
              SEGMENTATION CLIENTS
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {icpData.map((segment, index) => (
                <motion.div
                  key={index}
                  className={`${segment.bgColor} rounded-xl p-6 border transition-all duration-300 hover:scale-105`}
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="text-center mb-4">
                    <segment.icon className="w-12 h-12 mx-auto mb-3 text-white" />
                    <h4 className="text-lg font-bold text-white mb-2">
                      {segment.title}
                    </h4>
                    <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${segment.color} text-white font-bold text-sm`}>
                      {segment.percentage}
                    </div>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div>
                      <strong className="text-white">Profil:</strong>
                      <p className="text-gray-300">{segment.profile}</p>
                    </div>
                    <div>
                      <strong className="text-white">Géo/Secteur:</strong>
                      <p className="text-gray-300">{segment.geo}</p>
                    </div>
                    <div>
                      <strong className="text-white">Besoin:</strong>
                      <p className="text-gray-300">{segment.need}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <strong className="text-white text-xs">Value Prop:</strong>
                    <p className="text-gray-300 text-xs mt-1">{segment.valueProp}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Detailed ICP Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-mediastart-white mb-8 text-center">
              ICP DÉTAILLÉS
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-mediastart-purple/30">
                    <th className="pb-4 text-mediastart-accent font-bold">ICP</th>
                    <th className="pb-4 text-mediastart-accent font-bold">Description</th>
                    <th className="pb-4 text-mediastart-accent font-bold">Critères Clés</th>
                    <th className="pb-4 text-mediastart-accent font-bold">Pain Points</th>
                    <th className="pb-4 text-mediastart-accent font-bold">Value Prop MediaStart</th>
                  </tr>
                </thead>
                <tbody>
                  {detailedICP.map((icp, index) => (
                    <motion.tr
                      key={index}
                      className="border-b border-mediastart-gray/20"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <td className="py-4 pr-4">
                        <div className="font-bold text-mediastart-white">{icp.id}:</div>
                        <div className="text-mediastart-accent font-semibold">{icp.title}</div>
                      </td>
                      <td className="py-4 pr-4 text-mediastart-gray-text text-sm">
                        {icp.description}
                      </td>
                      <td className="py-4 pr-4 text-mediastart-gray-text text-sm">
                        {icp.criteria}
                      </td>
                      <td className="py-4 pr-4 text-mediastart-gray-text text-sm">
                        {icp.painPoints}
                      </td>
                      <td className="py-4 text-mediastart-gray-text text-sm">
                        {icp.valueProp}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Key Insights */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="glass-effect rounded-2xl p-8 border-2 border-mediastart-accent/30">
            <h3 className="text-2xl font-bold gradient-text mb-4">
              INSIGHTS STRATÉGIQUES
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="bg-mediastart-purple/10 border border-mediastart-purple/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-mediastart-accent text-lg">🎯</span>
                  <div>
                    <strong className="text-mediastart-white">FOCUS PME TRADITIONNELLES:</strong>
                    <span className="text-mediastart-gray-text ml-2">
                      40% du portefeuille - segment le plus rentable avec besoins récurrents
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-mediastart-purple/10 border border-mediastart-purple/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-mediastart-accent text-lg">🚀</span>
                  <div>
                    <strong className="text-mediastart-white">OPPORTUNITÉ STARTUPS:</strong>
                    <span className="text-mediastart-gray-text ml-2">
                      30% du marché en forte croissance, sensibles aux offres flash -50%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ICPSection