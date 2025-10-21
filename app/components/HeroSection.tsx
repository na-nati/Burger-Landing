// app/components/HeroSection.tsx
import Image from 'next/image';

export default function HeroSection() {
  return (
    <div className="bg-[linear-gradient(to_right,#FFAF68,#FFCDA2)] min-h-screen">

      {/* Main Content */}
      <section className="flex flex-col md:flex-row justify-between items-center px-6 py-8 md:px-10 md:py-16">
        {/* Left Text Content */}
        <div className="flex-1 md:pr-10">
         {/* Rating with Rotated Square Background */}
         <div className="relative inline-block mb-8">
            {/* Rotated Square Background */}
            <div className="absolute -inset-3 bg-orange-300 transform rotate-12 rounded-lg -z-10"></div>
            
            {/* White Rating Box */}
            <div className="relative bg-white rounded-lg px-4 py-3 shadow-md">
              <div className="flex items-center mb-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-orange-500 text-xl">★</span>
                ))}
                <span className="text-orange-900 font-bold ml-2">1.4.5</span>
              </div>
              <p className="text-gray-700 font-medium">5K+ Happy Review</p>
            </div>
          </div>
          

          {/* Headings */}
          <h2 className="text-2xl md:text-3xl font-bold text-orange-900 mb-4">
            Crispy, Crunchy, Veggie Deliciousness!
          </h2>
          <h1 className="text-4xl md:text-6xl font-bold text-orange-800 leading-tight mb-8">
            Burgers That <br /> Love the Earth!
          </h1>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-orange-500 text-white px-8 py-4 rounded-xl hover:bg-orange-600 transition text-lg font-bold shadow-lg">
              Explore
            </button>
            <button className="flex items-center space-x-3 text-orange-900 group">
              <div className="w-14 h-14 rounded-full border-2 border-orange-500 flex items-center justify-center group-hover:bg-orange-100 transition">
                <span className="text-orange-500 text-xl">▶</span>
              </div>
              <span className="font-medium">How to get order...</span>
            </button>
          </div>
        </div>

        {/* Right Image with Curved Background */}
        <div className="flex-1 relative mt-12 md:mt-0 flex justify-center">
          {/* Curved Background */}
          <div 
            className="absolute top-1/2 left-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2 bg-orange-400 w-full h-[130%]"
            style={{
              borderRadius: '0 20% 0 65%',
              clipPath: 'ellipse(70% 70% at 50% 50%)'
            }}
          ></div>
          
          {/* Discount Badge - Positioned above image */}
          <div className="absolute top-0 right-0 md:top-20 md:right-20 bg-white w-24 h-24 rounded-full flex flex-col items-center justify-center shadow-lg z-20">
            <span className="text-orange-500 text-2xl font-bold">15%</span>
            <span className="text-orange-500 font-medium">OFF</span>
          </div>
          
          {/* Burger Image */}
          <div className="relative z-10">
            <Image
              src="/images/burger1.png"
              alt="Delicious Burger"
              width={500}
              height={500}
              className="object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}