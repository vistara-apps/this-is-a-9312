import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [userBuilds, setUserBuilds] = useState([])
  const [wishlist, setWishlist] = useState([])

  const login = (userData) => {
    setUser(userData)
  }

  const logout = () => {
    setUser(null)
    setUserBuilds([])
    setWishlist([])
  }

  const addToBuild = (component) => {
    // Add component to current build logic
    console.log('Adding to build:', component)
  }

  const addToWishlist = (component) => {
    setWishlist(prev => [...prev, { ...component, id: Date.now() }])
  }

  const removeFromWishlist = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id))
  }

  const value = {
    user,
    userBuilds,
    wishlist,
    login,
    logout,
    addToBuild,
    addToWishlist,
    removeFromWishlist
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}