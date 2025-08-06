import React, { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import HeroSection from './components/HeroSection'
import NavigationBar from './components/NavigationBar'
import AnalysisSection from './components/AnalysisSection'
import ICPSection from './components/ICPSection'
import PersonasSection from './components/PersonasSection'
import GrowthSection from './components/GrowthSection'
import RoadmapSection from './components/RoadmapSection'
import InnovationsSection from './components/InnovationsSection'

import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import ParticleBackground from './components/ParticleBackground'

function App() {
  const [isLoading, setIsLoading] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  useEffect(() => {
    // Simulate loading time (reduced for testing)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-mediastart-darker text-mediastart-white relative overflow-hidden">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-mediastart-purple to-mediastart-accent z-50"
        style={{ scaleX }}
        initial={{ transformOrigin: "0%" }}
      />

      {/* Navigation */}
      <NavigationBar />

                {/* Main content */}
          <main>
            <HeroSection />
            <AnalysisSection />
            <ICPSection />
            <PersonasSection />
            <GrowthSection />
            <RoadmapSection />
            <InnovationsSection />

          </main>

      {/* Footer */}
      <Footer />

      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-mediastart-purple opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-mediastart-accent opacity-10 rounded-full blur-3xl" />
      </div>
    </div>
  )
}

export default App