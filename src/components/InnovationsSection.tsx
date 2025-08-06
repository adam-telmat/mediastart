import React from 'react';
import { Brain, Zap, Trophy, Leaf, Eye, TrendingUp, Clock, Target, Shield, Rocket } from 'lucide-react';

const InnovationsSection: React.FC = () => {
  const innovations = [
    {
      id: 1,
      title: "IA Media Matcher",
      subtitle: "Agent IA temps réel pour ciblage ultra-personnalisé",
      description: "Système d'intelligence artificielle qui analyse en temps réel les besoins clients et propose automatiquement les médias les plus adaptés.",
      techStack: ["Python", "n8n", "GPT-4", "API REST"],
      impact: {
        roi: "+200%",
        time: "-80%",
        accuracy: "+95%"
      },
      timeline: "6 mois",
      status: "En développement",
      icon: Brain,
      color: "from-purple-600 to-blue-600",
      unique: "Unique en France"
    },
    {
      id: 2,
      title: "Gamification 123.media",
      subtitle: "Système points/badges pour fidélisation client",
      description: "Plateforme gamifiée avec système de points, badges et niveaux pour augmenter l'engagement et la fidélité client.",
      techStack: ["React", "Node.js", "Gamification Engine", "Analytics"],
      impact: {
        roi: "+120%",
        time: "-40%",
        accuracy: "+85%"
      },
      timeline: "8 mois",
      status: "En conception",
      icon: Trophy,
      color: "from-yellow-500 to-orange-500",
      unique: "Mécanisme unique"
    },
    {
      id: 3,
      title: "RP Green Partnerships",
      subtitle: "Offre RP dédiée aux médias écoresponsables",
      description: "Service spécialisé de relations presse pour médias écoresponsables, aligné sur les enjeux RSE des PME engagées.",
      techStack: ["ESG Analytics", "Green Media DB", "Sustainability API"],
      impact: {
        roi: "+180%",
        time: "-50%",
        accuracy: "+92%"
      },
      timeline: "10 mois",
      status: "Phase étude",
      icon: Leaf,
      color: "from-green-500 to-emerald-500",
      unique: "Leader RSE RP"
    },
    {
      id: 4,
      title: "VR WebTV Immersive",
      subtitle: "Regards de Dirigeants en VR/360°",
      description: "Transformation de l'émission 'Regards de Dirigeants' en expérience VR immersive avec streaming 360°.",
      techStack: ["VR/AR", "Streaming 360°", "Unity", "WebRTC"],
      impact: {
        roi: "+300%",
        time: "-70%",
        accuracy: "+98%"
      },
      timeline: "18 mois",
      status: "Phase R&D",
      icon: Eye,
      color: "from-indigo-600 to-purple-600",
      unique: "Pionnier VR RP"
    }
  ];

  return (
    <section id="innovations" className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Innovations <span className="text-purple-400">Révolutionnaires</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            MediaStart va transformer l'industrie des relations presse avec des technologies de pointe 
            et une approche disruptive unique en Europe.
          </p>
        </div>

        {/* Global Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 rounded-xl text-center">
            <TrendingUp className="w-12 h-12 text-white mx-auto mb-4" />
            <div className="text-3xl font-bold text-white">+500%</div>
            <div className="text-purple-200">Différenciation</div>
          </div>
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-xl text-center">
            <Shield className="w-12 h-12 text-white mx-auto mb-4" />
            <div className="text-3xl font-bold text-white">2-3 ans</div>
            <div className="text-orange-200">Avance marché</div>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 rounded-xl text-center">
            <Target className="w-12 h-12 text-white mx-auto mb-4" />
            <div className="text-3xl font-bold text-white">Leader</div>
            <div className="text-green-200">Européen</div>
          </div>
                     <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-xl text-center">
             <Rocket className="w-12 h-12 text-white mx-auto mb-4" />
             <div className="text-3xl font-bold text-white">4</div>
             <div className="text-indigo-200">Innovations</div>
           </div>
        </div>

        {/* Innovations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {innovations.map((innovation) => {
            const IconComponent = innovation.icon;
            return (
              <div key={innovation.id} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${innovation.color}`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{innovation.title}</h3>
                      <p className="text-purple-300">{innovation.subtitle}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-purple-600 text-white text-sm rounded-full">
                    {innovation.unique}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {innovation.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {innovation.techStack.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Impact Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{innovation.impact.roi}</div>
                    <div className="text-xs text-gray-400">ROI</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{innovation.impact.time}</div>
                    <div className="text-xs text-gray-400">Temps</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">{innovation.impact.accuracy}</div>
                    <div className="text-xs text-gray-400">Précision</div>
                  </div>
                </div>

                {/* Timeline & Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">{innovation.timeline}</span>
                  </div>
                  <span className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full">
                    {innovation.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        
      </div>
    </section>
  );
};

export default InnovationsSection;
