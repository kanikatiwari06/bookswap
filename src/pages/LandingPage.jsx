import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import FeaturedBooks from '../components/FeaturedBooks'
import HowItWorks from '../components/HowItWorks'
import AboutSection from '../components/AboutSection'
import Footer from '../components/Footer'

import Book1 from '../assets/images/book1.jpg'
import Book5 from '../assets/images/book5.jpg'
import Book10 from '../assets/images/book10.jpg'

export default function LandingPage() {
  const sampleBooks = [
    { title: "Dorothy and The Wizard of Oz", image: Book1 },
    { title: "The Kite Runner", image: Book5 },
    { title: "Conan", image: Book10 }
  ]

  return (
    <div className="min-h-screen pt-20">
      <Header />
      <HeroSection />
      <FeaturedBooks books={sampleBooks} />
      <HowItWorks />
      <AboutSection />
      <Footer />
    </div>
  )
}