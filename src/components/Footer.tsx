import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Code, Zap } from 'lucide-react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-gradient-to-br from-mediastart-darker via-mediastart-purple/10 to-mediastart-darker py-12 border-t border-mediastart-purple/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Logo Section */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.img 
              src="/mediastart-logo.png" 
              alt="MediaStart Logo" 
              className="h-16 w-auto"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
              onError={(e) => {
                // Fallback if logo doesn't load
                const target = e.currentTarget as HTMLImageElement;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'block';
              }}
            />
            <div className="text-3xl font-bold gradient-text hidden">
              MediaStart
            </div>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-mediastart-white mb-3">
              📊 PLAN STRATÉGIQUE GROWTH
            </h3>
            <p className="text-mediastart-gray-text max-w-2xl mx-auto leading-relaxed">
              Analyse data-driven et propositions d'optimisation pour MediaStart. 
              Approche méthodique et opérationnelle.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 max-w-lg mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-mediastart-accent">555h</div>
              <div className="text-xs text-mediastart-gray-text">Formation Growth</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-mediastart-accent">700+</div>
              <div className="text-xs text-mediastart-gray-text">Médias Partenaires</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-mediastart-accent">123.media</div>
              <div className="text-xs text-mediastart-gray-text">Plateforme Tech</div>
            </div>
          </motion.div>

          {/* Made with */}
          <motion.div
            className="flex items-center justify-center gap-2 mb-6 text-sm text-mediastart-gray-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span>Créé avec</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-500" />
            </motion.div>
            <span>par</span>
            <strong className="text-mediastart-white">Adam Telmat</strong>
            <span>•</span>
            <Code className="w-4 h-4 text-mediastart-accent" />
            <span>React + TypeScript + Data</span>
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Zap className="w-4 h-4 text-yellow-400" />
            </motion.div>
          </motion.div>

          {/* Copyright */}
          <motion.div
            className="pt-6 border-t border-mediastart-purple/20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-mediastart-gray-muted">
              <div>
                © {currentYear} Plan Stratégique Growth MediaStart. Analyse professionnelle.
              </div>
              <div className="flex items-center gap-4">
                <span className="bg-mediastart-purple/20 px-3 py-1 rounded-full text-mediastart-accent font-mono text-xs">
                  DATA-DRIVEN 📊
                </span>
                <span className="bg-green-500/20 px-3 py-1 rounded-full text-green-400 font-mono text-xs">
                  OPÉRATIONNEL ⚡
                </span>
              </div>
            </div>
          </motion.div>

          {/* Final touch - floating particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-mediastart-accent/50 rounded-full"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + Math.sin(i) * 20}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer