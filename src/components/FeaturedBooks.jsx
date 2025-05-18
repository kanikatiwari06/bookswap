export default function FeaturedBooks({ books }) {
  return (
    <section className="py-20 bg-[#FFFBE4BF]">
      <div className="container mx-auto px-4">
        <h2 className="font-gilda text-4xl text-[#2A2B2A] text-center mb-12">
          Recently Added
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {books.map((book, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <img 
                src={book.image} 
                alt={book.title}
                className="h-48 w-full object-cover rounded-lg mb-4"
              />
              <h3 className="font-gilda text-xl text-[#2A2B2A] mb-2">{book.title}</h3>
              <button className="w-full bg-[#057A55] text-white font-poppins py-2 rounded-lg hover:bg-[#915C83] transition-colors">
                Request Swap
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}