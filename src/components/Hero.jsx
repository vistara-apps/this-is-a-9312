import React from 'react'
import { Cpu, Gamepad2, DollarSign, TrendingUp } from 'lucide-react'

const Hero = () => {
  const features = [
    {
      icon: Cpu,
      title: 'AI Compatibility Check',
      description: 'Ensure perfect hardware compatibility'
    },
    {
      icon: Gamepad2,
      title: 'Game Optimization',
      description: 'Optimize for your favorite games'
    },
    {
      icon: DollarSign,
      title: 'Best Deals',
      description: 'Find the best hardware prices'
    },
    {
      icon: TrendingUp,
      title: 'ROI Calculator',
      description: 'Calculate upgrade value'
    }
  ]

  return (
    <div className="bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
            Build Smarter,{' '}
            <span className="text-primary-500">Game Better</span>
          </h1>
          <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto mb-12">
            AI-powered web app that helps PC gamers optimize their builds and find the best hardware deals.
            Get compatibility checks, performance optimization, and ROI analysis all in one place.
          </p>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-primary-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero