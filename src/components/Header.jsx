import React from 'react'
import { useApp } from '../context/AppContext'
import { User, Settings, LogOut } from 'lucide-react'

const Header = ({ onAuthClick }) => {
  const { user, logout } = useApp()

  return (
    <header className="bg-surface shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-primary-500">
                🔧 PC Build Optimizer
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-text-secondary">
                  {user.email}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  {user.subscriptionTier}
                </span>
                <button
                  onClick={logout}
                  className="p-2 text-text-secondary hover:text-text-primary"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="btn-primary text-sm"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header