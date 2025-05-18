import { motion } from 'framer-motion'
import HomeIllustration from '../assets/images/home.svg?react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#AA4069] to-[#86648F] overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 z-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/10 rounded-full blur-lg"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 min-h-screen flex items-center">
        <div className="grid md:grid-cols-2 gap-12 items-center w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center md:text-left relative z-20 md:mr-24 lg:mr-32"
          >
            <h1 className="font-gilda text-6xl md:text-7xl lg:text-8xl text-soft-cream mb-6">
              Swap Stories,
              <br />
              <span className="ext-soft-cream relative inline-block drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                Share Magic
                <motion.span
                  className="absolute -top-4 -right-6 text-3xl"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  ✨
                </motion.span>
              </span>
            </h1>
            
            <motion.p 
              className="font-poppins text-xl md:text-2xl text-[#FFF8DC] mb-8 max-w-xl md:ml-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Where books take flight and readers reach new heights
            </motion.p>

            <motion.button 
              whileHover={{ scale: 1.05, rotate: '-2deg' }}
              whileTap={{ scale: 0.95 }}
              className="bg-soft-cream text-primary px-8 py-4 rounded-full text-lg font-poppins shadow-lg hover:shadow-xl transition-all group relative overflow-hidden ml-4"
            >
              <span className="relative z-10 inline-block group-hover:-rotate-3 transition-transform">
                Start Your Journey →
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#D0509C]/20 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '0%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative h-[500px]"
          >
            <motion.div 
              animate={{ 
                y: [-10, 10, -10],
                rotate: [-2, 2, -2]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="h-full w-full relative"
            >
              <HomeIllustration className="w-full h-full object-contain drop-shadow-[0_10px_30px_rgba(188,109,130,0.3)]" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}