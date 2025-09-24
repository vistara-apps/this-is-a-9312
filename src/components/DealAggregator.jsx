import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { ShoppingCart, ExternalLink, Heart, Filter, Search } from 'lucide-react'
import { getDeals, filterDeals } from '../data/mockData'

const DealAggregator = () => {
  const { user, addToWishlist, wishlist } = useApp()
  const [deals, setDeals] = useState([])
  const [filteredDeals, setFilteredDeals] = useState([])
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: 'all',
    retailer: 'all'
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to fetch deals
    setTimeout(() => {
      const dealsData = getDeals()
      setDeals(dealsData)
      setFilteredDeals(dealsData)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    const filtered = filterDeals(deals, filters, searchTerm)
    setFilteredDeals(filtered)
  }, [deals, filters, searchTerm])

  const categories = ['all', 'CPU', 'GPU', 'RAM', 'Motherboard', 'Storage', 'PSU']
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-100', label: 'Under $100' },
    { value: '100-300', label: '$100 - $300' },
    { value: '300-600', label: '$300 - $600' },
    { value: '600+', label: '$600+' }
  ]
  const retailers = ['all', 'Amazon', 'Newegg', 'Best Buy', 'Micro Center']

  const isInWishlist = (dealId) => {
    return wishlist.some(item => item.id === dealId)
  }

  const getDiscountPercentage = (originalPrice, salePrice) => {
    return Math.round(((originalPrice - salePrice) / originalPrice) * 100)
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-text-primary mb-4">
          Curated Hardware Deals
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Find the best prices on PC hardware from trusted retailers. Our deal aggregator 
          searches multiple stores to bring you real-time pricing and discounts.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for components..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          
          <select
            value={filters.category}
            onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
            className="select-field"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <select
            value={filters.priceRange}
            onChange={(e) => setFilters(prev => ({ ...prev, priceRange: e.target.value }))}
            className="select-field"
          >
            {priceRanges.map(range => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>

          <select
            value={filters.retailer}
            onChange={(e) => setFilters(prev => ({ ...prev, retailer: e.target.value }))}
            className="select-field"
          >
            {retailers.map(retailer => (
              <option key={retailer} value={retailer}>
                {retailer === 'all' ? 'All Retailers' : retailer}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Deals Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-32 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDeals.map(deal => (
            <div key={deal.id} className="card hover:shadow-lg transition-shadow">
              <div className="relative">
                {deal.discount > 0 && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                    -{getDiscountPercentage(deal.originalPrice, deal.price)}%
                  </div>
                )}
                
                <div className="aspect-video bg-gray-100 rounded-md mb-4 flex items-center justify-center">
                  <span className="text-4xl">{deal.category === 'GPU' ? '🎮' : '💻'}</span>
                </div>

                <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
                  {deal.name}
                </h3>

                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-primary-600">
                      ${deal.price}
                    </span>
                    {deal.originalPrice > deal.price && (
                      <span className="text-sm text-gray-500 line-through">
                        ${deal.originalPrice}
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-text-secondary">{deal.retailer}</span>
                </div>

                <div className="flex items-center space-x-2 mt-4">
                  <a
                    href={deal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-sm flex items-center justify-center"
                  >
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    Buy Now
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </a>
                  
                  {user && (
                    <button
                      onClick={() => addToWishlist(deal)}
                      className={`p-2 rounded ${
                        isInWishlist(deal.id)
                          ? 'bg-red-100 text-red-600'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isInWishlist(deal.id) ? 'fill-current' : ''}`} />
                    </button>
                  )}
                </div>

                {deal.shipping && (
                  <p className="text-xs text-success-600 mt-2">
                    ✅ {deal.shipping}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredDeals.length === 0 && !loading && (
        <div className="text-center py-12">
          <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <p className="text-text-secondary">No deals found matching your criteria.</p>
        </div>
      )}

      {!user && (
        <div className="card bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-200">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-primary-900 mb-2">
              Get Deal Alerts & Price Tracking
            </h3>
            <p className="text-primary-700 mb-4">
              Sign up to get notified when your wishlist items go on sale and track price history.
            </p>
            <button className="btn-primary">
              Sign Up for Pro Features
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DealAggregator