import { motion } from 'framer-motion'
import { FiBook } from 'react-icons/fi'

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full top-0 z-50 bg-[#FFFBE4BF]/90 backdrop-blur-sm"
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <FiBook className="text-2xl text-[#AA4069]" />
            <span className="font-gilda text-3xl text-[#AA4069]">BookSwap</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Browse', 'How It Works'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="font-poppins text-[#2A2B2A] relative group"
                whileHover={{ color: '#AA4069' }}
              >
                {item}
                <motion.div
                  className="h-0.5 bg-[#AA4069] absolute bottom-0 left-0"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                />
              </motion.a>
            ))}
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="bg-[#AA4069] text-[#FFFBE4BF] font-poppins px-6 py-2 rounded-full"
          >
            Explore
          </motion.button>
        </div>
      </nav>
    </motion.header>
  )
}