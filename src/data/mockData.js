// Mock data for PC Build Optimizer

// Hardware Components Database
export const hardwareComponents = {
  cpus: [
    {
      id: 'cpu-1',
      name: 'Intel Core i5-13600K',
      price: 319,
      specs: {
        cores: 14,
        threads: 20,
        baseClock: '3.5 GHz',
        boostClock: '5.1 GHz',
        socket: 'LGA1700',
        tdp: 125,
        architecture: 'Raptor Lake'
      }
    },
    {
      id: 'cpu-2',
      name: 'AMD Ryzen 7 7700X',
      price: 349,
      specs: {
        cores: 8,
        threads: 16,
        baseClock: '4.5 GHz',
        boostClock: '5.4 GHz',
        socket: 'AM5',
        tdp: 105,
        architecture: 'Zen 4'
      }
    },
    {
      id: 'cpu-3',
      name: 'Intel Core i7-13700K',
      price: 419,
      specs: {
        cores: 16,
        threads: 24,
        baseClock: '3.4 GHz',
        boostClock: '5.4 GHz',
        socket: 'LGA1700',
        tdp: 125,
        architecture: 'Raptor Lake'
      }
    }
  ],
  gpus: [
    {
      id: 'gpu-1',
      name: 'RTX 4060 Ti',
      price: 399,
      specs: {
        vram: '16GB',
        baseClock: '2310 MHz',
        boostClock: '2535 MHz',
        memoryType: 'GDDR6X',
        powerDraw: 165,
        architecture: 'Ada Lovelace'
      }
    },
    {
      id: 'gpu-2',
      name: 'RTX 4070',
      price: 599,
      specs: {
        vram: '12GB',
        baseClock: '1920 MHz',
        boostClock: '2475 MHz',
        memoryType: 'GDDR6X',
        powerDraw: 200,
        architecture: 'Ada Lovelace'
      }
    },
    {
      id: 'gpu-3',
      name: 'RX 7700 XT',
      price: 449,
      specs: {
        vram: '12GB',
        baseClock: '1700 MHz',
        boostClock: '2544 MHz',
        memoryType: 'GDDR6',
        powerDraw: 245,
        architecture: 'RDNA 3'
      }
    }
  ],
  motherboards: [
    {
      id: 'mb-1',
      name: 'ASUS ROG STRIX B760-F',
      price: 249,
      specs: {
        socket: 'LGA1700',
        chipset: 'B760',
        ramSlots: 4,
        maxRam: '128GB',
        ramType: 'DDR5',
        pciSlots: 3,
        formFactor: 'ATX'
      }
    },
    {
      id: 'mb-2',
      name: 'MSI MAG B650 TOMAHAWK',
      price: 199,
      specs: {
        socket: 'AM5',
        chipset: 'B650',
        ramSlots: 4,
        maxRam: '128GB',
        ramType: 'DDR5',
        pciSlots: 2,
        formFactor: 'ATX'
      }
    }
  ],
  rams: [
    {
      id: 'ram-1',
      name: 'Corsair Vengeance DDR5-5600 32GB',
      price: 149,
      specs: {
        capacity: '32GB',
        type: 'DDR5',
        speed: '5600 MHz',
        kit: '2x16GB',
        latency: 'CL36'
      }
    },
    {
      id: 'ram-2',
      name: 'G.Skill Trident Z5 DDR5-6000 32GB',
      price: 189,
      specs: {
        capacity: '32GB',
        type: 'DDR5',
        speed: '6000 MHz',
        kit: '2x16GB',
        latency: 'CL30'
      }
    }
  ],
  psus: [
    {
      id: 'psu-1',
      name: 'Corsair RM850x',
      price: 139,
      specs: {
        wattage: 850,
        efficiency: '80+ Gold',
        modular: 'Fully Modular',
        warranty: '10 years'
      }
    },
    {
      id: 'psu-2',
      name: 'EVGA SuperNOVA 750 G6',
      price: 119,
      specs: {
        wattage: 750,
        efficiency: '80+ Gold',
        modular: 'Fully Modular',
        warranty: '10 years'
      }
    }
  ],
  storage: [
    {
      id: 'ssd-1',
      name: 'Samsung 980 PRO 2TB',
      price: 149,
      specs: {
        capacity: '2TB',
        type: 'NVMe SSD',
        interface: 'PCIe 4.0',
        readSpeed: '7000 MB/s',
        writeSpeed: '5100 MB/s'
      }
    },
    {
      id: 'ssd-2',
      name: 'WD Black SN770 1TB',
      price: 89,
      specs: {
        capacity: '1TB',
        type: 'NVMe SSD',
        interface: 'PCIe 3.0',
        readSpeed: '3500 MB/s',
        writeSpeed: '3000 MB/s'
      }
    }
  ]
}

// Popular Games Database
export const popularGames = [
  { id: 'game-1', name: 'Cyberpunk 2077', genre: 'RPG' },
  { id: 'game-2', name: 'Call of Duty: Modern Warfare III', genre: 'FPS' },
  { id: 'game-3', name: 'Baldur\'s Gate 3', genre: 'RPG' },
  { id: 'game-4', name: 'Starfield', genre: 'RPG' },
  { id: 'game-5', name: 'Counter-Strike 2', genre: 'FPS' },
  { id: 'game-6', name: 'Hogwarts Legacy', genre: 'Action' },
  { id: 'game-7', name: 'Elden Ring', genre: 'Action RPG' },
  { id: 'game-8', name: 'Spider-Man Remastered', genre: 'Action' },
  { id: 'game-9', name: 'Red Dead Redemption 2', genre: 'Action' },
  { id: 'game-10', name: 'The Witcher 3', genre: 'RPG' }
]

// Compatibility Checker Logic
export const checkCompatibility = (build) => {
  const issues = []
  let overallStatus = 'compatible'
  
  // Get component details
  const cpu = hardwareComponents.cpus.find(c => c.id === build.cpu)
  const gpu = hardwareComponents.gpus.find(g => g.id === build.gpu)
  const motherboard = hardwareComponents.motherboards.find(m => m.id === build.motherboard)
  const ram = hardwareComponents.rams.find(r => r.id === build.ram)
  const psu = hardwareComponents.psus.find(p => p.id === build.psu)

  // Check CPU-Motherboard compatibility
  if (cpu && motherboard && cpu.specs.socket !== motherboard.specs.socket) {
    issues.push({
      component: 'CPU & Motherboard',
      severity: 'incompatible',
      message: `Socket mismatch: ${cpu.specs.socket} CPU with ${motherboard.specs.socket} motherboard`,
      suggestion: 'Choose a motherboard with compatible socket or different CPU'
    })
    overallStatus = 'incompatible'
  }

  // Check RAM compatibility
  if (ram && motherboard && ram.specs.type !== motherboard.specs.ramType) {
    issues.push({
      component: 'RAM & Motherboard',
      severity: 'incompatible',
      message: `Memory type mismatch: ${ram.specs.type} RAM with ${motherboard.specs.ramType} motherboard`,
      suggestion: 'Select compatible RAM type for your motherboard'
    })
    overallStatus = 'incompatible'
  }

  // Check power requirements
  if (cpu && gpu && psu) {
    const estimatedPower = cpu.specs.tdp + gpu.specs.powerDraw + 100 // +100W for other components
    const psuCapacity = psu.specs.wattage
    
    if (estimatedPower > psuCapacity * 0.9) { // 90% rule
      issues.push({
        component: 'Power Supply',
        severity: estimatedPower > psuCapacity ? 'incompatible' : 'warning',
        message: `Power draw (${estimatedPower}W) exceeds safe PSU capacity`,
        suggestion: 'Consider a higher wattage PSU for safe operation'
      })
      if (estimatedPower > psuCapacity) overallStatus = 'incompatible'
      else if (overallStatus === 'compatible') overallStatus = 'warning'
    }
  }

  // Check GPU clearance (mock check)
  if (gpu && motherboard) {
    if (gpu.specs.powerDraw > 250 && motherboard.specs.formFactor === 'Mini-ITX') {
      issues.push({
        component: 'GPU & Case Size',
        severity: 'warning',
        message: 'High-power GPU may have clearance issues in compact builds',
        suggestion: 'Verify GPU dimensions fit in your case'
      })
      if (overallStatus === 'compatible') overallStatus = 'warning'
    }
  }

  // If no issues found
  if (issues.length === 0) {
    issues.push({
      component: 'All Components',
      severity: 'compatible',
      message: 'All selected components are compatible!',
      suggestion: 'Great build combination!'
    })
  }

  const powerUsage = cpu && gpu && psu ? {
    estimated: cpu.specs.tdp + gpu.specs.powerDraw + 100,
    psuCapacity: psu.specs.wattage
  } : null

  return {
    overall: overallStatus,
    issues,
    powerUsage
  }
}

// Performance Data and Recommendations
export const getPerformanceData = (gameIds, resolution, settings) => {
  // Mock performance data based on resolution and settings
  const basePerformance = {
    '1080p': { medium: 90, high: 75, ultra: 60 },
    '1440p': { medium: 70, high: 55, ultra: 45 },
    '4K': { medium: 45, high: 35, ultra: 25 }
  }

  const settingsKey = settings.toLowerCase()
  const baseFps = basePerformance[resolution]?.[settingsKey] || 60

  const gamesFps = gameIds.map(gameId => {
    const game = popularGames.find(g => g.id === gameId)
    // Add some variation per game
    const variation = Math.random() * 20 - 10 // ±10 FPS
    return {
      name: game?.name || 'Unknown Game',
      fps: Math.max(30, Math.round(baseFps + variation))
    }
  })

  return {
    averageFps: Math.round(gamesFps.reduce((sum, game) => sum + game.fps, 0) / gamesFps.length),
    gamesFps
  }
}

export const getUpgradeRecommendations = (currentSpecs, performanceData) => {
  const recommendations = []

  if (performanceData.averageFps < 60) {
    recommendations.push({
      component: 'Graphics Card',
      recommendation: 'Upgrade to RTX 4070 or better for 60+ FPS',
      fpsGain: 25
    })
  }

  if (performanceData.averageFps < 45) {
    recommendations.push({
      component: 'CPU',
      recommendation: 'Consider CPU upgrade for better frame times',
      fpsGain: 15
    })
  }

  return recommendations
}

// Deal Aggregator Data
export const getDeals = () => {
  return [
    {
      id: 'deal-1',
      name: 'Intel Core i5-13600K',
      category: 'CPU',
      price: 289,
      originalPrice: 319,
      retailer: 'Amazon',
      url: '#',
      shipping: 'Free shipping',
      discount: 9.4
    },
    {
      id: 'deal-2',
      name: 'RTX 4070 Gaming OC',
      category: 'GPU',
      price: 549,
      originalPrice: 599,
      retailer: 'Newegg',
      url: '#',
      shipping: 'Free shipping',
      discount: 8.3
    },
    {
      id: 'deal-3',
      name: 'Corsair Vengeance DDR5-5600 32GB',
      category: 'RAM',
      price: 129,
      originalPrice: 149,
      retailer: 'Best Buy',
      url: '#',
      shipping: 'Free shipping',
      discount: 13.4
    },
    {
      id: 'deal-4',
      name: 'Samsung 980 PRO 2TB',
      category: 'Storage',
      price: 139,
      originalPrice: 179,
      retailer: 'Amazon',
      url: '#',
      shipping: 'Free shipping',
      discount: 22.3
    },
    {
      id: 'deal-5',
      name: 'ASUS ROG STRIX B760-F',
      category: 'Motherboard',
      price: 219,
      originalPrice: 249,
      retailer: 'Micro Center',
      url: '#',
      shipping: 'Store pickup available',
      discount: 12.0
    },
    {
      id: 'deal-6',
      name: 'Corsair RM850x 850W',
      category: 'PSU',
      price: 119,
      originalPrice: 139,
      retailer: 'Newegg',
      url: '#',
      shipping: 'Free shipping',
      discount: 14.4
    }
  ]
}

export const filterDeals = (deals, filters, searchTerm) => {
  return deals.filter(deal => {
    // Category filter
    if (filters.category !== 'all' && deal.category !== filters.category) {
      return false
    }

    // Price range filter
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(p => 
        p === '' ? Infinity : parseInt(p.replace('+', ''))
      )
      if (min && deal.price < min) return false
      if (max && max !== Infinity && deal.price > max) return false
    }

    // Retailer filter
    if (filters.retailer !== 'all' && deal.retailer !== filters.retailer) {
      return false
    }

    // Search term filter
    if (searchTerm && !deal.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }

    return true
  })
}

// ROI Calculator Logic
export const getPerformanceUplift = (currentSystem, upgradeComponent, targetGames) => {
  // Mock performance uplift calculation
  const baselinePerformance = {
    cpu: 60,
    gpu: 80,
    ram: 75,
    storage: 70
  }

  const upgradeMultipliers = {
    cpu: { low: 1.1, mid: 1.25, high: 1.4 },
    gpu: { low: 1.2, mid: 1.5, high: 1.8 },
    ram: { low: 1.05, mid: 1.15, high: 1.25 },
    storage: { low: 1.1, mid: 1.2, high: 1.3 }
  }

  const priceRanges = {
    cpu: { low: 200, mid: 400, high: 600 },
    gpu: { low: 300, mid: 600, high: 900 },
    ram: { low: 100, mid: 200, high: 400 },
    storage: { low: 80, mid: 150, high: 300 }
  }

  const componentType = upgradeComponent.type
  const price = upgradeComponent.price
  
  let tier = 'low'
  if (price > priceRanges[componentType].high) tier = 'high'
  else if (price > priceRanges[componentType].mid) tier = 'mid'

  const multiplier = upgradeMultipliers[componentType][tier]
  const currentFps = baselinePerformance[componentType]
  const newFps = Math.round(currentFps * multiplier)
  const performanceGain = ((newFps - currentFps) / currentFps) * 100

  return {
    currentFps,
    newFps,
    performanceGain: Math.round(performanceGain),
    fpsGain: newFps - currentFps
  }
}

export const calculateROI = (upgradeCost, performanceUplift, systemValue) => {
  const { performanceGain, fpsGain, currentFps, newFps } = performanceUplift
  
  // Calculate cost per FPS
  const costPerFps = Math.round(upgradeCost / fpsGain)
  
  // Calculate value rating (0-100)
  const costRatio = upgradeCost / systemValue
  const performanceRatio = performanceGain / 100
  
  // Complex ROI scoring algorithm
  let valueRating = 50 // Base score
  
  // Performance bonus
  if (performanceGain > 30) valueRating += 20
  else if (performanceGain > 15) valueRating += 10
  
  // Cost efficiency bonus/penalty
  if (costRatio < 0.3) valueRating += 15
  else if (costRatio > 0.6) valueRating -= 20
  
  // Cost per FPS efficiency
  if (costPerFps < 10) valueRating += 15
  else if (costPerFps > 25) valueRating -= 15
  
  valueRating = Math.max(0, Math.min(100, valueRating))
  
  // Overall ROI score
  const overallScore = Math.round((valueRating + (performanceGain * 2)) / 3)
  
  // Generate game performance data
  const gamePerformance = popularGames.slice(0, 3).map(game => ({
    name: game.name,
    currentFps: currentFps + Math.round(Math.random() * 10 - 5),
    newFps: newFps + Math.round(Math.random() * 10 - 5),
    fpsGain: fpsGain + Math.round(Math.random() * 5 - 2)
  }))
  
  // Generate insights
  const insights = []
  if (performanceGain > 25) {
    insights.push('Significant performance improvement expected')
  }
  if (costPerFps < 15) {
    insights.push('Excellent price-to-performance ratio')
  }
  if (costRatio > 0.5) {
    insights.push('High cost relative to current system value')
  }
  if (overallScore > 70) {
    insights.push('Highly recommended upgrade')
  } else if (overallScore < 40) {
    insights.push('Consider waiting for better deals or alternative components')
  }
  
  // Generate recommendation
  let recommendation = ''
  if (overallScore >= 80) recommendation = 'Excellent upgrade choice!'
  else if (overallScore >= 60) recommendation = 'Good value upgrade'
  else if (overallScore >= 40) recommendation = 'Moderate upgrade value'
  else recommendation = 'Consider other options'
  
  return {
    overallScore: Math.min(100, overallScore),
    performanceGain: Math.round(performanceGain),
    costPerFps,
    valueRating,
    gamePerformance,
    insights,
    recommendation
  }
}