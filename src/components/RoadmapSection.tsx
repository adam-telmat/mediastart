import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Target, Users, TrendingUp } from 'lucide-react'

const RoadmapSection: React.FC = () => {
  const roadmapData = [
    {
      quarter: 'Q1',
      period: 'Mois 1-3',
      title: 'SETUP & FOUNDATION',
      status: 'ready',
      objectives: 'Setup HubSpot + Séquences outbound + Tests A/B emails',
      responsibility: 'Adam (Growth Marketer) + Équipe SDR',
      kpis: ['200 leads/mois', 'CPL <20€', '25% taux ouverture'],
      progress: 100,
      color: 'from-green-500 to-emerald-500',
      statusColor: 'text-green-400',
      statusLabel: 'READY TO LAUNCH'
    },
    {
      quarter: 'Q2',
      period: 'Mois 4-6',
      title: 'IA INTEGRATION & DASHBOARD',
      status: 'development',
      objectives: 'Dashboard Power BI + IA Media Matcher + Automation n8n',
      responsibility: 'Adam + Pôle Tech',
      kpis: ['Conversions +20%', 'ROI 200%', 'Automation 80%'],
      progress: 75,
      color: 'from-blue-500 to-cyan-500',
      statusColor: 'text-blue-400',
      statusLabel: 'IN DEVELOPMENT'
    },
    {
      quarter: 'Q3',
      period: 'Mois 7-9',
      title: 'EXPANSION & PARTNERSHIPS',
      status: 'planning',
      objectives: 'SEO/Ads scaling + Partenariats PACA + Team training',
      responsibility: 'Adam + Marketing Team',
      kpis: ['500 leads/mois', '10 partenaires', 'Équipe formée'],
      progress: 50,
      color: 'from-purple-500 to-violet-500',
      statusColor: 'text-purple-400',
      statusLabel: 'PLANNING PHASE'
    },
    {
      quarter: 'Q4',
      period: 'Mois 10-12',
      title: 'SCALE NATIONAL & DOMINATION',
      status: 'vision',
      objectives: 'Expansion Paris + Éval ROI annuel + Prep équipe x2',
      responsibility: 'Adam + Direction',
      kpis: ['1000 leads/mois', 'ROI 300%', 'Équipe x2 ready'],
      progress: 25,
      color: 'from-orange-500 to-red-500',
      statusColor: 'text-orange-400',
      statusLabel: 'VISION PHASE'
    }
  ]



  return (
    <section id="roadmap" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-mediastart-purple/20 border border-mediastart-purple/30 text-mediastart-accent text-sm font-mono mb-6">
            ⏱️ TIMELINE MISSION
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-mediastart-white mb-4">
            ROADMAP 12 MOIS VERS LA DOMINATION
          </h2>
          <p className="text-xl text-mediastart-gray-text max-w-3xl mx-auto">
            Jalons critiques avec KPIs mesurables et responsabilités définies
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mb-16">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-mediastart-purple to-mediastart-accent rounded-full" />

          <div className="space-y-16">
            {roadmapData.map((item, index) => (
              <motion.div
                key={index}
                className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <motion.div
                    className="glass-effect rounded-2xl p-6 border-2 border-mediastart-purple/30"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-5 h-5 text-mediastart-accent" />
                      <span className="text-mediastart-accent font-mono text-sm">{item.period}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-mediastart-white mb-3">
                      {item.title}
                    </h3>
                    
                    <div className="space-y-3 text-sm">
                      <div>
                        <strong className="text-mediastart-white">OBJECTIFS:</strong>
                        <p className="text-mediastart-gray-text mt-1">{item.objectives}</p>
                      </div>
                      
                      <div>
                        <strong className="text-mediastart-white">RESPONSABLE:</strong>
                        <p className="text-mediastart-gray-text mt-1">{item.responsibility}</p>
                      </div>
                      
                      <div>
                        <strong className="text-mediastart-white">KPIs:</strong>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {item.kpis.map((kpi, kpiIndex) => (
                            <span
                              key={kpiIndex}
                              className="bg-mediastart-purple/20 border border-mediastart-purple/30 px-2 py-1 rounded-full text-xs text-mediastart-accent"
                            >
                              {kpi}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-mediastart-gray-text">Progression</span>
                        <span className={`text-xs font-mono ${item.statusColor}`}>
                          {item.statusLabel}
                        </span>
                      </div>
                      <div className="w-full bg-mediastart-dark/50 rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full bg-gradient-to-r ${item.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Quarter marker */}
                <div className="relative z-10">
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-mediastart-purple to-mediastart-accent rounded-full flex items-center justify-center border-4 border-mediastart-dark"
                    whileHover={{ scale: 1.1 }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                  >
                    <span className="text-white font-bold text-lg">{item.quarter}</span>
                  </motion.div>
                  
                  {/* Glow effect */}
                  <motion.div
                    className="absolute inset-0 w-16 h-16 bg-gradient-to-br from-mediastart-purple to-mediastart-accent rounded-full opacity-30 blur-lg"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  />
                </div>

                {/* Empty space for alternating layout */}
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>



        {/* Success Metrics */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.0 }}
        >
          <div className="glass-effect rounded-2xl p-8 border-2 border-mediastart-accent/30">
            <h3 className="text-2xl font-bold gradient-text mb-6">
              OBJECTIFS DE RÉUSSITE 2025
            </h3>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-mediastart-accent mb-2">1000</div>
                <div className="text-sm text-mediastart-gray-text">Leads/Mois</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-mediastart-accent mb-2">300%</div>
                <div className="text-sm text-mediastart-gray-text">ROI</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-mediastart-accent mb-2">80%</div>
                <div className="text-sm text-mediastart-gray-text">Automation</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-mediastart-accent mb-2">x2</div>
                <div className="text-sm text-mediastart-gray-text">Équipe Scalée</div>
              </div>
            </div>
            
            <div className="mt-6 text-mediastart-gray-text">
              <Clock className="w-5 h-5 inline mr-2" />
              Timeline respectée • Jalons mesurables • Responsabilités claires
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default RoadmapSection