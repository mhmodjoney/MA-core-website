import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ParticleBackground from './components/ParticleBackground'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'

// Theme Context
export const ThemeContext = React.createContext()

// Language Context
export const LanguageContext = React.createContext()

const App = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [theme, setTheme] = useState('dark')
  const [language, setLanguage] = useState('en') // 'en' for English, 'ar' for Arabic

  useEffect(() => {
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark'
    setTheme(savedTheme)
    
    // Check for saved language preference or default to English
    const savedLanguage = localStorage.getItem('language') || 'en'
    setLanguage(savedLanguage)
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', savedTheme)
    
    // Apply language to document
    document.documentElement.setAttribute('lang', savedLanguage)
    document.documentElement.setAttribute('dir', savedLanguage === 'ar' ? 'rtl' : 'ltr')
    
    // Loading screen
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'ar' : 'en'
    setLanguage(newLanguage)
    localStorage.setItem('language', newLanguage)
    document.documentElement.setAttribute('lang', newLanguage)
    document.documentElement.setAttribute('dir', newLanguage === 'ar' ? 'rtl' : 'ltr')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-6xl font-futura font-bold gradient-text neon-glow mb-8"
          >
            MA CORE
          </motion.h1>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-neon-blue border-t-transparent rounded-full mx-auto"
          />
        </motion.div>
      </div>
    )
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <LanguageContext.Provider value={{ language, toggleLanguage }}>
        <div className={`App ${theme === 'dark' ? 'dark' : 'light'}`}>
          <ParticleBackground />
          <ScrollProgress />
          <Navbar />
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Contact />
        </div>
      </LanguageContext.Provider>
    </ThemeContext.Provider>
  )
}

export default App
