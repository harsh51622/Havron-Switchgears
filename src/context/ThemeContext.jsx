import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  // Theme logic
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) return savedTheme === 'dark'
    // check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Wishlist logic
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist')
    return saved ? JSON.parse(saved) : []
  })

  // Compare logic
  const [compareList, setCompareList] = useState(() => {
    const saved = localStorage.getItem('compareList')
    return saved ? JSON.parse(saved) : []
  })

  // Side-panel quick quote state
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)

  // Sync theme to class list and local storage
  useEffect(() => {
    const root = window.document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  // Sync wishlist to local storage
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    localStorage.setItem('compareList', JSON.stringify(compareList))
  }, [compareList])

  const toggleTheme = () => setDarkMode(prev => !prev)

  // Wishlist handlers
  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id)
      if (exists) {
        return prev.filter(item => item.id !== product.id)
      } else {
        return [...prev, product]
      }
    })
  }

  const isInWishlist = (id) => wishlist.some(item => item.id === id)

  // Compare handlers
  const addToCompare = (product) => {
    setCompareList(prev => {
      if (prev.some(item => item.id === product.id)) return prev
      if (prev.length >= 3) {
        // limit to 3 products
        alert('You can compare a maximum of 3 products at a time.')
        return prev
      }
      return [...prev, product]
    })
  }

  const removeFromCompare = (id) => {
    setCompareList(prev => prev.filter(item => item.id !== id))
  }

  const isInCompare = (id) => compareList.some(item => item.id === id)
  const clearCompare = () => setCompareList([])

  return (
    <ThemeContext.Provider value={{
      darkMode,
      toggleTheme,
      wishlist,
      toggleWishlist,
      isInWishlist,
      compareList,
      addToCompare,
      removeFromCompare,
      isInCompare,
      clearCompare,
      isQuoteOpen,
      setIsQuoteOpen
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within a ThemeProvider')
  return context
}
