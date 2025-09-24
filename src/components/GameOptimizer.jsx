import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Monitor, Settings, Gamepad2, TrendingUp } from 'lucide-react'
import { popularGames, getPerformanceData, getUpgradeRecommendations } from '../data/mockData'

const GameOptimizer = () => {
  const { user } = useApp()
  const [selectedGames, setSelectedGames] = useState([])
  const [targetResolution, setTargetResolution] = useState('1080p')
  const [targetSettings, setTargetSettings] = useState('High')
  const [currentSpecs, setCurrentSpecs] = useState({
    cpu: '',
    gpu: '',
    ram: ''
  })
  const [recommendations, setRecommendations] = useState(null)

  const resolutions = ['1080p', '1440p', '4K']
  const qualitySettings = ['Medium', 'High', 'Ultra']

  const handleGameToggle = (gameId) => {
    setSelectedGames(prev => 
      prev.includes(gameId) 
        ? prev.filter(id => id !== gameId)
        : [...prev, gameId]
    )
  }

  const generateRecommendations = () => {
    if (selectedGames.length === 0) return

    const performanceData = getPerformanceData(selectedGames, targetResolution, targetSettings)
    const upgradeRecs = getUpgradeRecommendations(currentSpecs, performanceData)
    setRecommendations({ performanceData, upgradeRecs })
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-text-primary mb-4">
          Game-Specific Performance Optimizer
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Select your favorite games and performance goals. Get tailored hardware recommendations 
          based on actual benchmark data for the games you play most.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Game Selection */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Gamepad2 className="h-5 w-5 mr-2" />
            Select Games
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {popularGames.map(game => (
              <label key={game.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedGames.includes(game.id)}
                  onChange={() => handleGameToggle(game.id)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">{game.name}</p>
                  <p className="text-xs text-text-secondary">{game.genre}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Performance Goals */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Monitor className="h-5 w-5 mr-2" />
            Performance Goals
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Target Resolution
              </label>
              <select
                value={targetResolution}
                onChange={(e) => setTargetResolution(e.target.value)}
                className="select-field"
              >
                {resolutions.map(res => (
                  <option key={res} value={res}>{res}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Graphics Quality
              </label>
              <select
                value={targetSettings}
                onChange={(e) => setTargetSettings(e.target.value)}
                className="select-field"
              >
                {qualitySettings.map(setting => (
                  <option key={setting} value={setting}>{setting}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Current GPU (Optional)
              </label>
              <input
                type="text"
                value={currentSpecs.gpu}
                onChange={(e) => setCurrentSpecs(prev => ({ ...prev, gpu: e.target.value }))}
                placeholder="e.g., RTX 3070"
                className="input-field"
              />
            </div>

            <button
              onClick={generateRecommendations}
              disabled={selectedGames.length === 0}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Get Recommendations
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Performance Analysis
          </h3>
          
          {!recommendations ? (
            <div className="text-center py-8 text-text-secondary">
              <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select games and click "Get Recommendations"</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Performance Summary */}
              <div className="p-3 bg-blue-50 rounded-md">
                <p className="font-medium text-blue-900 text-sm">Expected Performance</p>
                <p className="text-2xl font-bold text-blue-700">
                  {recommendations.performanceData.averageFps} FPS
                </p>
                <p className="text-sm text-blue-600">
                  Average across selected games
                </p>
              </div>

              {/* Game-specific FPS */}
              <div>
                <p className="font-medium text-sm mb-2">Game Performance</p>
                <div className="space-y-2">
                  {recommendations.performanceData.gamesFps.map((game, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <span>{game.name}</span>
                      <span className="font-medium">{game.fps} FPS</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upgrade Recommendations */}
              {recommendations.upgradeRecs.length > 0 && (
                <div>
                  <p className="font-medium text-sm mb-2">Recommended Upgrades</p>
                  <div className="space-y-2">
                    {recommendations.upgradeRecs.map((rec, index) => (
                      <div key={index} className="p-2 border rounded text-sm">
                        <p className="font-medium">{rec.component}</p>
                        <p className="text-text-secondary">{rec.recommendation}</p>
                        <p className="text-success-500 text-xs mt-1">
                          +{rec.fpsGain} FPS improvement
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!user && (
                <div className="p-3 bg-accent-50 rounded-md border border-accent-200">
                  <p className="text-sm text-accent-700">
                    <strong>Pro tip:</strong> Sign up for detailed benchmark comparisons and personalized recommendations!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default GameOptimizer