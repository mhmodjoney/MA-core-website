import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { LanguageContext } from '../App'
import { translations } from '../translations'

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const { language } = React.useContext(LanguageContext)
  const t = translations[language]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const stats = [
    { number: "50+", label: language === 'ar' ? 'مشروع مكتمل' : 'Projects Completed' },
    { number: "5+", label: language === 'ar' ? 'سنوات خبرة' : 'Years Experience' },
    { number: "100%", label: language === 'ar' ? 'رضا العملاء' : 'Client Satisfaction' },
    { number: "24/7", label: language === 'ar' ? 'دعم متواصل' : 'Support Available' },
  ]

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-neon-blue rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-neon-purple rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-futura font-bold text-white mb-6"
          >
            {t.aboutTitle}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            {t.aboutSubtitle}
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Column - Description */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              {t.aboutDescription}
            </p>
            
            {/* Mission & Vision */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-neon-blue mb-3">
                  {t.mission}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {t.missionText}
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-neon-purple mb-3">
                  {t.vision}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {t.visionText}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Values */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-8">
              {t.values}
            </h3>
            
            <div className="space-y-6">
              <div className={`flex items-start ${language === 'ar' ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                <div className="w-12 h-12 bg-neon-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">
                    {t.innovation}
                  </h4>
                  <p className="text-gray-400">
                    {t.innovationText}
                  </p>
                </div>
              </div>

              <div className={`flex items-start ${language === 'ar' ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                <div className="w-12 h-12 bg-neon-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">
                    {t.quality}
                  </h4>
                  <p className="text-gray-400">
                    {t.qualityText}
                  </p>
                </div>
              </div>

              <div className={`flex items-start ${language === 'ar' ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                <div className="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-neon-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">
                    {t.collaboration}
                  </h4>
                  <p className="text-gray-400">
                    {t.collaborationText}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Location */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 bg-dark-card/50 backdrop-blur-sm rounded-lg px-6 py-4 border border-neon-blue/20">
            <svg className="w-6 h-6 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-white font-medium">
              <span className="text-gray-400">{t.location}: </span>
              {t.locationText}
            </span>
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-neon-blue mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
