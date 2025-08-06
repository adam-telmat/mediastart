import React from 'react'
import { motion } from 'framer-motion'
import { Rocket, Zap } from 'lucide-react'

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-mediastart-darker flex items-center justify-center z-50">
      <div className="text-center">
        {/* Animated rocket */}
        <motion.div
          className="mb-8"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Rocket className="w-16 h-16 text-mediastart-accent mx-auto" />
        </motion.div>

        {/* Loading text */}
        <motion.h1
          className="text-2xl font-bold font-mono text-mediastart-white mb-4"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          INITIALISATION MISSION MEDIASTART...
        </motion.h1>

        {/* Progress bar */}
        <div className="w-80 h-2 bg-mediastart-gray rounded-full overflow-hidden mx-auto">
          <motion.div
            className="h-full bg-gradient-to-r from-mediastart-purple to-mediastart-accent"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </div>

        {/* Loading steps */}
        <motion.div
          className="mt-6 text-sm text-mediastart-gray-text font-mono"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <div className="flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" />
            <span>Chargement des données stratégiques...</span>
          </div>
        </motion.div>
      </div>

      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-mediastart-accent rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default LoadingScreen