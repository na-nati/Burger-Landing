import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="bg-[linear-gradient(to_right,#FFAF68,#FFCDA2)] py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <p className="text-xl md:text-2xl font-light tracking-widest text-orange-500 uppercase relative inline-block">
            — <span className="mx-4 text-gray-800 font-medium">WHO WE ARE</span> —
          </p>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-center relative">
          {/* Text Section */}
          <div className="lg:w-1/2 lg:pr-16 space-y-8 mb-12 lg:mb-0">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed border-l-4 border-[#FF6947] pl-4">
              <strong className="font-semibold text-gray-900">Community-Focused Initiatives</strong> such as partnerships with local farms or environmental organizations.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed border-l-4 border-[#FF6947] pl-4">
              <strong className="font-semibold text-gray-900">Social Media Integration</strong> for sharing photos, reviews, and engaging with the Veggie Burger community.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed border-l-4 border-[#FF6947] pl-4">
              <strong className="font-semibold text-gray-900">Nutritional Information Provided</strong> for each menu item, catering to health-conscious customers.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed border-l-4 border-[#FF6947] pl-4">
              <strong className="font-semibold text-gray-900">Wide Range Of Veggie Burger Options</strong> including classic, gourmet, and customizable choices.
            </p>

            <div className="pt-4 flex items-center">
              <svg
                className="w-6 h-6 text-[#FF6947] mr-2 transform rotate-45"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                ></path>
              </svg>
              <span className="text-xl font-script text-[#FF6947]">Sher</span>
            </div>
          </div>

          {/* Image Section */}
          <div className="lg:w-1/2 flex justify-center items-center relative">
            {/* Background box - slightly smaller height */}
            <div className="relative bg-[#FF6947] rounded-3xl shadow-2xl overflow-hidden w-4/5 h-[400px] md:h-[450px] z-0 bottom-5">
              <div className="absolute inset-0 bg-orange-600 opacity-20"></div>
            </div>

            {/* Image - positioned above and larger than box */}
            <div className="absolute w-[1600px] h-[800px] md:w-[900px] md:h-[850px] z-10 -left-40 bottom-2">
  <Image
    src="/images/burger-man.png"
    alt="A friendly chef holding a delicious veggie burger"
    fill
    className="object-contain scale-150"
    priority
  />
</div>

          </div>
        </div>
      </div>
    </section>
  );
}
