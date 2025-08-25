import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AnimatePresence } from 'framer-motion'
import { ThemeContext, LanguageContext } from '../App'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = React.useContext(ThemeContext)
  const { language, toggleLanguage } = React.useContext(LanguageContext)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: language === 'ar' ? 'الرئيسية' : 'Home', href: '#home' },
    { name: language === 'ar' ? 'من نحن' : 'About', href: '#about' },
    { name: language === 'ar' ? 'خدماتنا' : 'Services', href: '#services' },
    { name: language === 'ar' ? 'أعمالنا' : 'Portfolio', href: '#portfolio' },
    { name: language === 'ar' ? 'اتصل بنا' : 'Contact', href: '#contact' }
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dark-bg/90 backdrop-blur-md border-b border-neon-blue/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <h1 className="text-2xl font-futura font-bold gradient-text neon-glow cursor-pointer">
              MA CORE
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className={`flex items-baseline space-x-8 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
              {navItems.map((item) => (
                <motion.button
                  key={item.name}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(item.href)}
                  className="text-gray-300 hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue transition-all duration-300 group-hover:w-full"></span>
                </motion.button>
              ))}
              
              {/* Theme and Language Toggle Buttons */}
              <div className={`flex items-center space-x-4 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
                {/* Language Toggle */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleLanguage}
                  className="px-3 py-2 rounded-md text-sm font-medium bg-dark-card text-neon-blue hover:bg-neon-blue/20 transition-all duration-200 border border-neon-blue/30"
                >
                  {language === 'ar' ? 'EN' : 'عربي'}
                </motion.button>
                
                {/* Theme Toggle with Enhanced Lamp Effect */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleTheme}
                  className="px-3 py-2 rounded-md text-sm font-medium bg-dark-card text-yellow-400 hover:bg-yellow-400/20 transition-all duration-200 border border-yellow-400/30 lamp-effect relative overflow-hidden group"
                >
                  {theme === 'dark' ? '☀️' : '🌙'}
                  {/* Enhanced lamp glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/30 via-orange-400/20 to-amber-400/30 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-md"></div>
                  {/* Coffee-inspired accent */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 via-brown-600/5 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-md"></div>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Theme and Language Toggle for Mobile */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleLanguage}
              className="px-2 py-1 rounded text-xs font-medium bg-dark-card text-neon-blue hover:bg-neon-blue/20 transition-all duration-200 border border-neon-blue/30"
            >
              {language === 'ar' ? 'EN' : 'عربي'}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="px-2 py-1 rounded text-xs font-medium bg-dark-card text-yellow-400 hover:bg-yellow-400/20 transition-all duration-200 border border-yellow-400/30 lamp-effect relative overflow-hidden group"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
              {/* Enhanced lamp glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/30 via-orange-400/20 to-amber-400/30 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded"></div>
              {/* Coffee-inspired accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 via-brown-600/5 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded"></div>
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-neon-blue p-2 rounded-md"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-dark-card/95 backdrop-blur-md border-t border-neon-blue/20"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <motion.button
                  key={item.name}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(item.href)}
                  className="text-gray-300 hover:text-neon-blue block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 w-full text-left"
                >
                  {item.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
