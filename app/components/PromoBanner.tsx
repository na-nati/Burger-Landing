// app/components/PromoBanner.tsx
import Image from "next/image";

export default function PromoBanner() {
  return (
    <div className="bg-orange-400 py-2 text-white relative overflow-hidden">
      <div className="container mx-auto px-2 flex flex-col md:flex-row items-center">
        {/* Text Content - Shifted to the right */}
        <div className="text-center md:text-left mb-8 md:mb-0 z-10 md:ml-8 md:pl-12 md:w-2/5">
          <div className="space-y-1">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Get Up To</h3>
            <h2 className="text-6xl md:text-7xl font-extrabold leading-none">50% OFF</h2>
          </div>
          
          <p className="text-xl md:text-2xl my-3">{"On Your 2 Order's"}</p>
          
          <button className="bg-white text-orange-600 font-bold py-3 px-10 rounded-full hover:bg-orange-100 transition text-lg">
            Order Now
          </button>
        </div>

        {/* Image - Pushed against text */}
        <div className="relative w-full h-104 md:h-[600px] -mt-8 md:-mt-16 md:-mb-46 z-0 md:w-4/5 md:-ml-16">
          <Image
            src="/images/all.png"
            alt="Delicious Burger"
            layout="fill"
            objectFit="contain"
            className="z-0"
          />
        </div>
      </div>
    </div>
  );
}