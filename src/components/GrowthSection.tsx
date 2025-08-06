import React from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Linkedin, 
  Search, 
  Target, 
  Users as HandshakeIcon, 
  Bot, 
  BarChart3, 
  Zap,
  TrendingUp,
  Users,
  DollarSign
} from 'lucide-react'

const GrowthSection: React.FC = () => {
  const channels = [
    {
      icon: Mail,
      name: 'Email Outbound',
      allocation: 40,
      description: 'Automatisé via HubSpot, focus séquences personnalisées',
      metrics: ['400 emails/jour', '30% ouverture', '10% CTR'],
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: Linkedin,
      name: 'LinkedIn Sales Navigator',
      allocation: 30,
      description: 'Prospection B2B ciblée (décideurs PME)',
      metrics: ['300 connexions/sem', '15% acceptation', '25% réponse'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Search,
      name: 'SEO/Contenu',
      allocation: 15,
      description: 'Blog "RP pour PME" pour inbound organique',
      metrics: ['50k vues/mois', '2% conversion', 'CPL: 0€'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Target,
      name: 'Ads (Meta/Google)',
      allocation: 10,
      description: 'Retargeting leads froids',
      metrics: ['ROAS: 4:1', 'CTR: 3.5%', 'CPL: 12€'],
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: HandshakeIcon,
      name: 'Partenariats',
      allocation: 5,
      description: 'Co-marketing avec chambres commerce PACA',
      metrics: ['10 partenaires', '50 leads/mois', 'Coût: 0€'],
      color: 'from-pink-500 to-rose-500'
    }
  ]

  const kpis = [
    { icon: Mail, label: 'Taux Ouverture', value: '30%', target: 30 },
    { icon: Target, label: 'CTR', value: '10%', target: 10 },
    { icon: HandshakeIcon, label: 'Conversions', value: '5%', target: 5 },
    { icon: DollarSign, label: 'CPL', value: '<15€', target: 85 },
    { icon: TrendingUp, label: 'ROI', value: '300%', target: 100 },
    { icon: Users, label: 'Leads/Mois', value: '2000', target: 100 }
  ]

  const funnelStages = [
    {
      name: 'AWARENESS',
      volume: 2000,
      description: 'leads/mois via scraping/SEO/Ads',
      tactics: 'Scraping LinkedIn + Contenu blog/RP cas',
      conversion: '15%'
    },
    {
      name: 'CONSIDERATION',
      volume: 300,
      description: 'qualified leads',
      tactics: 'Nurturing emails, démos 123.media',
      conversion: '5%'
    },
    {
      name: 'DECISION',
      volume: 15,
      description: 'conversions/mois',
      tactics: 'Offre personnalisée, closing SDR',
      conversion: null
    }
  ]

  const automationSteps = [
    {
      icon: Linkedin,
      title: 'Scraping & Enrichissement',
      description: 'PhantomBuster/TexAu + Hunter.io',
      details: '1000 leads/jour, rotation API, emails vérifiés',
      color: 'text-blue-400'
    },
    {
      icon: Bot,
      title: 'Segmentation Data-driven',
      description: 'SQL/Sheets + Tagging dynamique',
      details: 'Score ICP, listes "prêtes à shooter"',
      color: 'text-green-400'
    },
    {
      icon: Mail,
      title: 'Séquences Multicanales',
      description: 'Lemlist + LinkedIn + SMS',
      details: 'J1:Value, J3:Cas, J5:LinkedIn, J7:CTA',
      color: 'text-orange-400'
    },
    {
      icon: Zap,
      title: 'Triggers Intelligents',
      description: 'Notif SDR + Enrichissement CRM',
      details: 'Si ouverture>50% ou clic, Slack alert',
      color: 'text-purple-400'
    },
    {
      icon: BarChart3,
      title: 'Analyse & Dashboards',
      description: 'Power BI + Tests A/B continus',
      details: 'KPIs temps réel, optimisation IA',
      color: 'text-cyan-400'
    },
    {
      icon: TrendingUp,
      title: 'Optimisation IA-Powered',
      description: 'GPT-4 + Feedback Loop',
      details: 'Copy IA, scoring leads, itérations auto',
      color: 'text-pink-400'
    }
  ]

  return (
    <section id="growth" className="py-20 bg-mediastart-gray/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-mediastart-purple/20 border border-mediastart-purple/30 text-mediastart-accent text-sm font-mono mb-6">
            🚀 STRATÉGIE GROWTH
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-mediastart-white mb-4">
            STRATÉGIE D'ACQUISITION & GROWTH
          </h2>
          <p className="text-xl text-mediastart-gray-text max-w-3xl mx-auto">
            Canaux scalables et data-driven pour 2000 leads/mois
          </p>
        </motion.div>

        {/* Channel Allocation */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-mediastart-white mb-8 text-center">
              RÉPARTITION DES CANAUX
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Channel bars */}
              <div className="space-y-6">
                {channels.map((channel, index) => (
                  <motion.div
                    key={index}
                    className="space-y-2"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <channel.icon className="w-5 h-5 text-mediastart-accent" />
                        <span className="font-semibold text-mediastart-white">{channel.name}</span>
                      </div>
                      <span className="font-bold text-mediastart-accent">{channel.allocation}%</span>
                    </div>
                    
                    <div className="w-full bg-mediastart-dark/50 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${channel.color} rounded-full`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${channel.allocation}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                      />
                    </div>
                    
                    <p className="text-sm text-mediastart-gray-text">{channel.description}</p>
                    
                    <div className="flex gap-2 flex-wrap">
                      {channel.metrics.map((metric, metricIndex) => (
                        <span
                          key={metricIndex}
                          className="text-xs bg-mediastart-purple/20 px-2 py-1 rounded-full text-mediastart-accent"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Channel pie visualization */}
              <div className="flex items-center justify-center">
                <motion.div
                  className="relative w-64 h-64"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {channels.map((channel, index) => {
                      const prevSum = channels.slice(0, index).reduce((sum, ch) => sum + ch.allocation, 0)
                      const strokeDasharray = `${channel.allocation} ${100 - channel.allocation}`
                      const strokeDashoffset = 100 - prevSum
                      
                      return (
                        <motion.circle
                          key={index}
                          cx="50"
                          cy="50"
                          r="15.9"
                          fill="transparent"
                          stroke={`url(#gradient${index})`}
                          strokeWidth="8"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.8 + index * 0.2, duration: 1 }}
                        />
                      )
                    })}
                    <defs>
                      {channels.map((channel, index) => (
                        <linearGradient key={index} id={`gradient${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={channel.color.split(' ')[1]} />
                          <stop offset="100%" stopColor={channel.color.split(' ')[3]} />
                        </linearGradient>
                      ))}
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-mediastart-white">100%</div>
                      <div className="text-sm text-mediastart-gray-text">Coverage</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Funnel Visualization */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-mediastart-white mb-8 text-center">
              FUNNEL D'ACQUISITION B2B
            </h3>
            
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
              {funnelStages.map((stage, index) => (
                <React.Fragment key={index}>
                  <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.2 }}
                  >
                    <div className={`
                      bg-gradient-to-b from-mediastart-purple to-mediastart-accent
                      ${index === 0 ? 'w-32 h-24' : index === 1 ? 'w-24 h-20' : 'w-16 h-16'}
                      rounded-lg flex items-center justify-center mb-4 mx-auto
                    `}>
                      <div className="text-center">
                        <div className="text-white font-bold text-lg">{stage.volume}</div>
                        <div className="text-white text-xs">{stage.description}</div>
                      </div>
                    </div>
                    
                    <h4 className="font-bold text-mediastart-accent mb-2">{stage.name}</h4>
                    <p className="text-sm text-mediastart-gray-text mb-2">{stage.tactics}</p>
                    {stage.conversion && (
                      <div className="text-xs text-green-400 font-mono">
                        Conversion: {stage.conversion}
                      </div>
                    )}
                  </motion.div>
                  
                  {index < funnelStages.length - 1 && (
                    <div className="hidden lg:block text-3xl text-mediastart-accent animate-pulse">
                      →
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </motion.div>

        {/* KPI Dashboard */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-mediastart-white mb-8 text-center">
              KPI TARGETS & DASHBOARD
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {kpis.map((kpi, index) => (
                <motion.div
                  key={index}
                  className="text-center p-4 bg-mediastart-dark/50 rounded-xl"
                  whileHover={{ scale: 1.05, y: -5 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <kpi.icon className="w-8 h-8 text-mediastart-accent mx-auto mb-3" />
                  <div className="text-xl font-bold text-mediastart-white mb-1">
                    {kpi.value}
                  </div>
                  <div className="text-sm text-mediastart-gray-text mb-3">
                    {kpi.label}
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-mediastart-gray/30 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-mediastart-purple to-mediastart-accent h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${kpi.target}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Automation Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-mediastart-white mb-8 text-center">
              WORKFLOW D'AUTOMATISATION
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {automationSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="glass-effect rounded-xl p-6 border border-mediastart-purple/30"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-mediastart-dark/50 rounded-full flex items-center justify-center border-2 border-mediastart-purple/30">
                      <step.icon className={`w-6 h-6 ${step.color}`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-mediastart-white text-lg">{step.title}</h4>
                      <p className="text-sm text-mediastart-accent font-mono">{step.description}</p>
                    </div>
                  </div>
                  <p className="text-sm text-mediastart-gray-text leading-relaxed">{step.details}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <div className="inline-flex items-center px-4 py-2 bg-mediastart-purple/20 border border-mediastart-purple/30 rounded-full text-mediastart-accent text-sm font-mono">
                <Bot className="w-4 h-4 mr-2" />
                WORKFLOW AUTOMATISATION COMPLET
              </div>
              <p className="text-sm text-mediastart-gray-text mt-3 max-w-2xl mx-auto">
                Scraping LinkedIn + Vérif email via PhantomBuster/Hunter.io • Segmentation & Scoring ICP (SQL, Sheets, Tag) • 
                Campagnes Multicanales Personnalisées (Lemlist, LinkedIn, SMS) • Triggers intelligents • 
                Analyse automatique des KPIs • Optimisation automatisée (AI copy, A/B tests, feedback loop rapide)
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default GrowthSection