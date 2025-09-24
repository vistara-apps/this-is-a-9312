import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CompatibilityChecker from './components/CompatibilityChecker'
import GameOptimizer from './components/GameOptimizer'
import DealAggregator from './components/DealAggregator'
import ROICalculator from './components/ROICalculator'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import { AppProvider } from './context/AppContext'

function App() {
  const [activeTab, setActiveTab] = useState('compatibility')
  const [showAuthModal, setShowAuthModal] = useState(false)

  const tabs = [
    { id: 'compatibility', label: 'Compatibility Check', icon: '🔧' },
    { id: 'optimizer', label: 'Game Optimizer', icon: '🎮' },
    { id: 'deals', label: 'Best Deals', icon: '💰' },
    { id: 'roi', label: 'ROI Calculator', icon: '📊' }
  ]

  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <Header onAuthClick={() => setShowAuthModal(true)} />
        
        <main>
          <Hero />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-md transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-500 text-white border-b-2 border-primary-500'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="animate-fade-in">
              {activeTab === 'compatibility' && <CompatibilityChecker />}
              {activeTab === 'optimizer' && <GameOptimizer />}
              {activeTab === 'deals' && <DealAggregator />}
              {activeTab === 'roi' && <ROICalculator />}
            </div>
          </div>
        </main>

        <Footer />
        
        {showAuthModal && (
          <AuthModal onClose={() => setShowAuthModal(false)} />
        )}
      </div>
    </AppProvider>
  )
}

export default App