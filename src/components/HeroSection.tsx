import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, TrendingUp, Users, Target, Award } from 'lucide-react'

const HeroSection: React.FC = () => {
  const stats = [
    { icon: TrendingUp, value: '5.2M€', label: 'CA Actuel 2024', growth: '+45%' },
    { icon: Users, value: '30+', label: 'Équipe Actuelle', growth: 'x2' },
    { icon: Target, value: '700+', label: 'Médias Partenaires', growth: '+15%' },
    { icon: Award, value: '123.media', label: 'Plateforme Tech', growth: 'LIVE' },
  ]

  const scrollToNext = () => {
    document.getElementById('analysis')?.scrollIntoView({ behavior: 'smooth' })
  }



  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-mediastart-darker via-mediastart-dark to-mediastart-purple/20" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-mediastart-accent/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Content */}
          <div className="text-center lg:text-left">
            {/* Mission badge */}
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-mediastart-purple/20 border border-mediastart-purple/30 text-mediastart-accent text-sm font-mono mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              📊 PLAN STRATÉGIQUE GROWTH
            </motion.div>

            {/* Main title */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-mediastart-white">ADAM TELMAT</span>
              <br />
              <span className="text-mediastart-gray-text text-2xl md:text-3xl lg:text-4xl">STRATÉGIE</span>
              <br />
              <span className="gradient-text">GROWTH MEDIASTART</span>
            </motion.h1>

            {/* Mission brief */}
            <motion.div
              className="glass-effect rounded-2xl p-6 mb-8 text-left"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="space-y-3 text-mediastart-gray-text">
                <div className="flex items-start gap-3">
                  <span className="text-mediastart-accent">📈</span>
                  <div>
                    <strong className="text-mediastart-white">OBJECTIF STRATÉGIQUE:</strong> Optimiser l'acquisition et la conversion des leads B2B
                  </div>
                </div>
                                 <div className="flex items-start gap-3">
                   <span className="text-mediastart-accent">🔧</span>
                   <div>
                     <strong className="text-mediastart-white">STACK TECHNIQUE:</strong> HubSpot CRM, LinkedIn Sales Navigator, Google Ads, Meta Ads, Google Analytics, Power BI
                   </div>
                 </div>
                <div className="flex items-start gap-3">
                  <span className="text-mediastart-accent">📊</span>
                  <div>
                    <strong className="text-mediastart-white">APPROCHE DATA-DRIVEN:</strong> Automatisation et optimisation continue des processus
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <button
                onClick={scrollToNext}
                className="group relative px-8 py-4 bg-gradient-to-r from-mediastart-purple to-mediastart-accent rounded-full font-bold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-mediastart-accent/25"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Rocket className="w-5 h-5" />
                  DÉCOUVRIR LA STRATÉGIE
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-mediastart-accent to-mediastart-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              

            </motion.div>
          </div>

          {/* Right column - Stats */}
          <div className="lg:pl-8">
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="glass-effect rounded-2xl p-6 text-center group hover:border-mediastart-accent/50 transition-all duration-300"
                  whileHover={{ y: -5, scale: 1.02 }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <stat.icon className="w-8 h-8 text-mediastart-accent mx-auto mb-3" />
                  <div className="text-3xl font-bold text-mediastart-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-mediastart-gray-text mb-2">
                    {stat.label}
                  </div>
                  <div className="text-xs text-green-400 font-mono">
                    {stat.growth}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Hologram effect */}
            <motion.div
              className="mt-8 relative"
              animate={{ 
                rotateY: [0, 5, 0, -5, 0],
                rotateX: [0, 2, 0, -2, 0] 
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <div className="glass-effect rounded-2xl p-6 border-2 border-mediastart-accent/30">
                <div className="text-center">
                  <div className="text-mediastart-accent font-mono text-sm mb-2">
                    ÉVOLUTION CA 2024-2027
                  </div>
                  <div className="flex justify-between items-end h-20">
                    {[5, 8, 12, 15].map((value, index) => (
                      <motion.div
                        key={index}
                        className="flex flex-col items-center"
                      >
                        <motion.div
                          className="bg-gradient-to-t from-mediastart-purple to-mediastart-accent rounded-t"
                          style={{ width: '20px' }}
                          initial={{ height: 0 }}
                          animate={{ height: `${(value / 15) * 60}px` }}
                          transition={{ delay: 1 + index * 0.2, duration: 0.8 }}
                        />
                        <div className="text-xs text-mediastart-gray-text mt-2 font-mono">
                          {2024 + index}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-mediastart-accent rounded-full flex justify-center">
          <div className="w-1 h-3 bg-mediastart-accent rounded-full mt-2 animate-pulse" />
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection