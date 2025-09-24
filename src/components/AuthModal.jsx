import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { X, Mail, Lock, User } from 'lucide-react'

const AuthModal = ({ onClose }) => {
  const { login } = useApp()
  const [isSignUp, setIsSignUp] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Mock authentication
    const userData = {
      id: Date.now(),
      email: formData.email,
      subscriptionTier: 'Free'
    }
    
    login(userData)
    onClose()
  }

  const subscriptionPlans = [
    {
      name: 'Free',
      price: '$0',
      features: ['Basic compatibility checker', 'Limited game optimization', 'Deal browsing']
    },
    {
      name: 'Pro',
      price: '$5/month',
      features: ['Full compatibility analysis', 'Advanced game optimization', 'Deal alerts', 'Price tracking']
    },
    {
      name: 'Premium',
      price: '$10/month',
      features: ['All Pro features', 'Personalized ROI analysis', 'Priority support', 'Early access to new features']
    }
  ]

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        
        <div className="relative bg-white rounded-lg shadow-modal max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="absolute top-4 right-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className="text-text-secondary">
                {isSignUp 
                  ? 'Join thousands of PC builders optimizing their systems'
                  : 'Sign in to access your builds and preferences'
                }
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Auth Form */}
              <div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="input-field pl-10"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="password"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                        className="input-field pl-10"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  {isSignUp && (
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="password"
                          required
                          value={formData.confirmPassword}
                          onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                          className="input-field pl-10"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full btn-primary"
                  >
                    {isSignUp ? 'Create Account' : 'Sign In'}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <button
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-primary-600 hover:text-primary-700 text-sm"
                  >
                    {isSignUp 
                      ? 'Already have an account? Sign in'
                      : "Don't have an account? Sign up"
                    }
                  </button>
                </div>
              </div>

              {/* Subscription Plans */}
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Choose Your Plan
                </h3>
                <div className="space-y-4">
                  {subscriptionPlans.map((plan, index) => (
                    <div
                      key={plan.name}
                      className={`p-4 border rounded-lg ${
                        index === 1 ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold">{plan.name}</h4>
                        <span className="font-bold text-primary-600">{plan.price}</span>
                      </div>
                      <ul className="text-sm text-text-secondary space-y-1">
                        {plan.features.map((feature, idx) => (
                          <li key={idx}>✓ {feature}</li>
                        ))}
                      </ul>
                      {index === 1 && (
                        <div className="mt-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                            Most Popular
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <p className="text-xs text-text-secondary mt-4">
                  Start with Free plan, upgrade anytime. All plans include access to our community and basic features.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthModal