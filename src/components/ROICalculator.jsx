import React, { useState } from 'react'
import { Calculator, TrendingUp, DollarSign, Zap } from 'lucide-react'
import { calculateROI, getPerformanceUplift } from '../data/mockData'

const ROICalculator = () => {
  const [currentSystem, setCurrentSystem] = useState({
    cpu: '',
    gpu: '',
    ram: '',
    totalValue: 0
  })
  const [upgradeComponent, setUpgradeComponent] = useState({
    type: '',
    name: '',
    price: 0
  })
  const [targetGames, setTargetGames] = useState([])
  const [roiResults, setRoiResults] = useState(null)

  const componentTypes = [
    { value: 'cpu', label: 'CPU' },
    { value: 'gpu', label: 'Graphics Card' },
    { value: 'ram', label: 'Memory (RAM)' },
    { value: 'storage', label: 'Storage (SSD/HDD)' }
  ]

  const sampleUpgrades = {
    cpu: [
      { name: 'Intel Core i5-13600K', price: 319 },
      { name: 'AMD Ryzen 7 7700X', price: 349 },
      { name: 'Intel Core i7-13700K', price: 419 }
    ],
    gpu: [
      { name: 'RTX 4060 Ti', price: 399 },
      { name: 'RTX 4070', price: 599 },
      { name: 'RTX 4070 Ti', price: 799 }
    ],
    ram: [
      { name: '32GB DDR4-3200', price: 89 },
      { name: '32GB DDR5-5600', price: 149 },
      { name: '64GB DDR5-5600', price: 299 }
    ],
    storage: [
      { name: '1TB NVMe SSD', price: 89 },
      { name: '2TB NVMe SSD', price: 149 },
      { name: '4TB NVMe SSD', price: 299 }
    ]
  }

  const handleCalculateROI = () => {
    if (!upgradeComponent.type || !upgradeComponent.name || upgradeComponent.price === 0) {
      return
    }

    const performanceUplift = getPerformanceUplift(
      currentSystem,
      upgradeComponent,
      targetGames
    )
    
    const roiData = calculateROI(
      upgradeComponent.price,
      performanceUplift,
      currentSystem.totalValue
    )

    setRoiResults(roiData)
  }

  const getRoiColor = (value) => {
    if (value >= 80) return 'text-green-600'
    if (value >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-text-primary mb-4">
          Upgrade ROI Calculator
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Calculate the return on investment for hardware upgrades. Get data-driven insights 
          on performance gains versus cost to make smarter purchasing decisions.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          {/* Current System */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Zap className="h-5 w-5 mr-2" />
              Current System
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Current CPU
                </label>
                <input
                  type="text"
                  value={currentSystem.cpu}
                  onChange={(e) => setCurrentSystem(prev => ({ ...prev, cpu: e.target.value }))}
                  placeholder="e.g., Intel Core i5-10600K"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Current GPU
                </label>
                <input
                  type="text"
                  value={currentSystem.gpu}
                  onChange={(e) => setCurrentSystem(prev => ({ ...prev, gpu: e.target.value }))}
                  placeholder="e.g., GTX 1660 Super"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Current RAM
                </label>
                <input
                  type="text"
                  value={currentSystem.ram}
                  onChange={(e) => setCurrentSystem(prev => ({ ...prev, ram: e.target.value }))}
                  placeholder="e.g., 16GB DDR4-3200"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Estimated Current System Value ($)
                </label>
                <input
                  type="number"
                  value={currentSystem.totalValue}
                  onChange={(e) => setCurrentSystem(prev => ({ ...prev, totalValue: parseInt(e.target.value) || 0 }))}
                  placeholder="e.g., 800"
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Upgrade Component */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Upgrade Component
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Component Type
                </label>
                <select
                  value={upgradeComponent.type}
                  onChange={(e) => setUpgradeComponent(prev => ({ ...prev, type: e.target.value, name: '', price: 0 }))}
                  className="select-field"
                >
                  <option value="">Select component type</option>
                  {componentTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              {upgradeComponent.type && (
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Select Upgrade
                  </label>
                  <select
                    value={`${upgradeComponent.name}|${upgradeComponent.price}`}
                    onChange={(e) => {
                      const [name, price] = e.target.value.split('|')
                      setUpgradeComponent(prev => ({ ...prev, name, price: parseInt(price) || 0 }))
                    }}
                    className="select-field"
                  >
                    <option value="">Select specific component</option>
                    {sampleUpgrades[upgradeComponent.type]?.map(component => (
                      <option key={component.name} value={`${component.name}|${component.price}`}>
                        {component.name} - ${component.price}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Custom Price (Optional)
                </label>
                <input
                  type="number"
                  value={upgradeComponent.price}
                  onChange={(e) => setUpgradeComponent(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
                  placeholder="Enter custom price"
                  className="input-field"
                />
              </div>

              <button
                onClick={handleCalculateROI}
                disabled={!upgradeComponent.type || !upgradeComponent.name || upgradeComponent.price === 0}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Calculator className="h-4 w-4 mr-2" />
                Calculate ROI
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-6 flex items-center">
            <DollarSign className="h-5 w-5 mr-2" />
            ROI Analysis
          </h3>

          {!roiResults ? (
            <div className="text-center py-12 text-text-secondary">
              <Calculator className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select an upgrade component and click "Calculate ROI"</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Overall ROI Score */}
              <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-accent-50 rounded-lg">
                <h4 className="text-lg font-semibold text-text-primary mb-2">
                  Overall ROI Score
                </h4>
                <div className={`text-4xl font-bold ${getRoiColor(roiResults.overallScore)}`}>
                  {roiResults.overallScore}/100
                </div>
                <p className="text-sm text-text-secondary mt-2">
                  {roiResults.recommendation}
                </p>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h5 className="font-semibold text-blue-900 text-sm mb-1">
                    Performance Gain
                  </h5>
                  <p className="text-2xl font-bold text-blue-700">
                    +{roiResults.performanceGain}%
                  </p>
                  <p className="text-xs text-blue-600">
                    Average FPS improvement
                  </p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h5 className="font-semibold text-green-900 text-sm mb-1">
                    Cost per FPS
                  </h5>
                  <p className="text-2xl font-bold text-green-700">
                    ${roiResults.costPerFps}
                  </p>
                  <p className="text-xs text-green-600">
                    Price per FPS gained
                  </p>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-3">
                <h5 className="font-semibold text-text-primary">Performance Breakdown</h5>
                
                {roiResults.gamePerformance.map((game, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="text-sm font-medium">{game.name}</span>
                    <div className="text-right">
                      <span className="text-sm font-bold text-success-600">
                        +{game.fpsGain} FPS
                      </span>
                      <p className="text-xs text-text-secondary">
                        {game.currentFps} → {game.newFps} FPS
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Investment Summary */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <h5 className="font-semibold text-text-primary mb-3">Investment Summary</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Upgrade Cost:</span>
                    <span className="font-medium">${upgradeComponent.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Current System Value:</span>
                    <span className="font-medium">${currentSystem.totalValue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>% of System Value:</span>
                    <span className="font-medium">
                      {Math.round((upgradeComponent.price / currentSystem.totalValue) * 100)}%
                    </span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold">
                    <span>Value Rating:</span>
                    <span className={getRoiColor(roiResults.valueRating)}>
                      {roiResults.valueRating > 70 ? 'Excellent' : 
                       roiResults.valueRating > 50 ? 'Good' : 'Poor'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Additional Insights */}
              <div className="p-4 bg-blue-50 rounded-lg">
                <h5 className="font-semibold text-blue-900 mb-2">💡 AI Insights</h5>
                <ul className="text-sm text-blue-800 space-y-1">
                  {roiResults.insights.map((insight, index) => (
                    <li key={index}>• {insight}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ROICalculator