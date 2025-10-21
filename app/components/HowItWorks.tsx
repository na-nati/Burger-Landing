import { FaUtensils, FaTruck, FaBox } from "react-icons/fa";

export default function HowItWorks() {
  return (
    <section className="bg-gradient-to-r from-[#FFAF68] to-[#FFCDA2] py-20">
      <div className="container mx-auto px-4 text-center">
        {/* Title */}
        <h2 className="text-white text-2xl md:text-3xl font-semibold tracking-wider mb-16 relative">
          — HOW DOES IT WORKS —
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl shadow-xl p-10 relative hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-[#FF6947] p-5 rounded-2xl">
              <FaUtensils className="text-white text-3xl" />
            </div>
            <h3 className="text-[#FF6947] text-xl font-bold mt-8 mb-3">Choose Your Meals</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do
              Eiusmod Tempor
            </p>
            <div className="text-[#FF6947] text-2xl mt-4">→</div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl shadow-xl p-10 relative hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-[#FF6947] p-5 rounded-2xl">
              <FaTruck className="text-white text-3xl" />
            </div>
            <h3 className="text-[#FF6947] text-xl font-bold mt-8 mb-3">Track Order</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do
              Eiusmod Tempor
            </p>
            <div className="text-[#FF6947] text-2xl mt-4">→</div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl shadow-xl p-10 relative hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-[#FF6947] p-5 rounded-2xl">
              <FaBox className="text-white text-3xl" />
            </div>
            <h3 className="text-[#FF6947] text-xl font-bold mt-8 mb-3">Collect Order</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do
              Eiusmod Tempor
            </p>
            <div className="text-[#FF6947] text-2xl mt-4">→</div>
          </div>
        </div>
      </div>
    </section>
  );
}
