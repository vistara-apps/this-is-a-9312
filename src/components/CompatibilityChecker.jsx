import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { CheckCircle, XCircle, AlertTriangle, Plus } from 'lucide-react'
import { hardwareComponents, checkCompatibility } from '../data/mockData'

const CompatibilityChecker = () => {
  const { user, addToWishlist } = useApp()
  const [selectedBuild, setSelectedBuild] = useState({
    cpu: '',
    gpu: '',
    motherboard: '',
    ram: '',
    psu: '',
    storage: ''
  })
  const [compatibilityResults, setCompatibilityResults] = useState(null)

  const componentCategories = [
    { key: 'cpu', label: 'CPU', components: hardwareComponents.cpus },
    { key: 'gpu', label: 'GPU', components: hardwareComponents.gpus },
    { key: 'motherboard', label: 'Motherboard', components: hardwareComponents.motherboards },
    { key: 'ram', label: 'RAM', components: hardwareComponents.rams },
    { key: 'psu', label: 'Power Supply', components: hardwareComponents.psus },
    { key: 'storage', label: 'Storage', components: hardwareComponents.storage }
  ]

  const handleComponentChange = (category, componentId) => {
    const newBuild = { ...selectedBuild, [category]: componentId }
    setSelectedBuild(newBuild)
    
    // Run compatibility check
    const results = checkCompatibility(newBuild)
    setCompatibilityResults(results)
  }

  const getCompatibilityIcon = (status) => {
    switch (status) {
      case 'compatible':
        return <CheckCircle className="h-5 w-5 text-success-500" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-warning-500" />
      case 'incompatible':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-text-primary mb-4">
          AI-Powered Compatibility Checker
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Select your PC components and our AI will analyze compatibility, flagging potential issues 
          like power delivery limitations, physical constraints, and chipset incompatibilities.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Component Selection */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-6">Select Components</h3>
          <div className="space-y-4">
            {componentCategories.map(category => (
              <div key={category.key}>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  {category.label}
                </label>
                <select
                  value={selectedBuild[category.key]}
                  onChange={(e) => handleComponentChange(category.key, e.target.value)}
                  className="select-field"
                >
                  <option value="">Select {category.label}</option>
                  {category.components.map(component => (
                    <option key={component.id} value={component.id}>
                      {component.name} - ${component.price}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Compatibility Results */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-6">Compatibility Analysis</h3>
          
          {!compatibilityResults ? (
            <div className="text-center py-8 text-text-secondary">
              <Cpu className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select components to see compatibility analysis</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <span className="font-medium">Overall Compatibility</span>
                <div className="flex items-center space-x-2">
                  {getCompatibilityIcon(compatibilityResults.overall)}
                  <span className="capitalize text-sm font-medium">
                    {compatibilityResults.overall}
                  </span>
                </div>
              </div>

              {compatibilityResults.issues.map((issue, index) => (
                <div key={index} className="p-3 border rounded-md">
                  <div className="flex items-start space-x-3">
                    {getCompatibilityIcon(issue.severity)}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{issue.component}</p>
                      <p className="text-sm text-text-secondary mt-1">{issue.message}</p>
                      {issue.suggestion && (
                        <p className="text-sm text-primary-600 mt-2">
                          💡 {issue.suggestion}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {compatibilityResults.powerUsage && (
                <div className="p-3 bg-blue-50 rounded-md">
                  <p className="text-sm font-medium text-blue-900">Power Analysis</p>
                  <p className="text-sm text-blue-700 mt-1">
                    Estimated Usage: {compatibilityResults.powerUsage.estimated}W / 
                    PSU Capacity: {compatibilityResults.powerUsage.psuCapacity}W
                  </p>
                  <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ 
                        width: `${(compatibilityResults.powerUsage.estimated / compatibilityResults.powerUsage.psuCapacity) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
              )}

              {user && (
                <button
                  onClick={() => {
                    // Add entire build to wishlist
                    const buildComponents = Object.entries(selectedBuild)
                      .filter(([_, id]) => id)
                      .map(([category, id]) => {
                        const categoryData = componentCategories.find(c => c.key === category)
                        return categoryData.components.find(comp => comp.id === id)
                      })
                    
                    buildComponents.forEach(comp => addToWishlist(comp))
                  }}
                  className="w-full btn-primary"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Save Build to Wishlist
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CompatibilityChecker