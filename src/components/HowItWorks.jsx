import { FiBook, FiMapPin, FiUsers } from 'react-icons/fi'

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-gilda text-4xl text-[#2A2B2A] text-center mb-16">
          How It Works
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-[#D0509C] rounded-full flex items-center justify-center mx-auto mb-6 hover:scale-110 transition-transform">
              <FiBook className="text-3xl text-[#FFF8DC]" />
            </div>
            <h3 className="font-gilda text-xl text-[#2A2B2A] mb-4">List Your Books</h3>
            <p className="font-poppins text-[#737373] px-4">
              Share books you're ready to pass on to new readers
            </p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-[#057A55] rounded-full flex items-center justify-center mx-auto mb-6 hover:scale-110 transition-transform">
              <FiMapPin className="text-3xl text-[#FFF8DC]" />
            </div>
            <h3 className="font-gilda text-xl text-[#2A2B2A] mb-4">Find Nearby</h3>
            <p className="font-poppins text-[#737373] px-4">
              Discover available books in your local area
            </p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-[#BC6D82] rounded-full flex items-center justify-center mx-auto mb-6 hover:scale-110 transition-transform">
              <FiUsers className="text-3xl text-[#FFF8DC]" />
            </div>
            <h3 className="font-gilda text-xl text-[#2A2B2A] mb-4">Connect & Swap</h3>
            <p className="font-poppins text-[#737373] px-4">
              Arrange meetups and exchange books locally
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}