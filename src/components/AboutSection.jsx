import { motion, useScroll, useTransform } from 'framer-motion'
import { FiBookOpen, FiHeart } from 'react-icons/fi'
import BibliophileImage from '../assets/images/bibliophile.svg?react'



export default function AboutSection() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FFFBE4BF]">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 mix-blend-multiply opacity-15"
      >
        <div className="absolute left-10 top-1/4 text-[#74456F] text-6xl">
          <FiBookOpen />
        </div>
        <div className="absolute right-20 top-1/3 text-[#BC6D82] text-8xl rotate-12">
          <FiHeart />
        </div>
      </motion.div>

      <div className="relative z-10 container mx-auto px-4 py-24 min-h-screen flex items-center">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="-mt-4">
              <h2 className="font-gilda text-5xl text-[#74456F] leading-tight">
                Where Stories<br/> 
                <span className="text-[#AA4069]">Find New Adventures</span>
              </h2>
            </div>
            
            <p className="font-poppins text-lg text-[#2A2B2A] leading-relaxed">
              "Between the pages of a book, time bends, worlds collide, and stories breathe life."
              Here, we don’t just read books—we travel through them. Each story is a doorway to another world, waiting to be opened.
              Here, books don’t gather dust on shelves. They find new hands, new hearts, and new adventures. Whether you’re swapping an old favorite, lending a hidden gem, or discovering your next great escape, this is your haven.
              From the enchanted forests of fantasy to the untold truths of history, every book holds an experience waiting to be lived.
              Join us. Open a book. Step into another world.
            </p>

            <motion.button 
              whileHover={{ scale: 1.05, rotate: "-2deg" }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto bg-gradient-to-r from-[#D0509C] to-[#AA4069] px-8 py-4 rounded-full text-[#FFFBE4BF] font-poppins font-medium text-lg shadow-lg hover:shadow-xl transition-all group"
            >
              <span className="inline-block group-hover:-rotate-3 transition-transform">
                Turn the page
              </span>
              <span className="ml-2 inline-block group-hover:animate-bounce">
                → 
              </span>
            </motion.button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] flex items-center justify-center"
          >
            <BibliophileImage
              className="w-full h-full object-contain"
              alt="Bibliophile illustration"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}