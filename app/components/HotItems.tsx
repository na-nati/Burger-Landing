import Image from "next/image";
import { FaHeart, FaShoppingBag } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Veg Crispy Burger",
    price: "₹250.00",
    image: "/images/burger1.png",
  },
  {
    id: 2,
    name: "Spicy Chilly Burger",
    price: "₹210.00",
    image: "/images/burger2.png",
  },
  {
    id: 3,
    name: "Veg Chilly Burger",
    price: "₹250.00",
    image: "/images/burger1.png",
  },
];

export default function HotItems() {
  return (
    <section className="bg-[linear-gradient(to_right,#FFAF68,#FFCDA2)] py-16 text-center px-6">
      <h3 className="text-orange-600 font-bold text-sm mb-2">— HOT ITEMS —</h3>
      <p className="text-gray-600 max-w-xl mx-auto mb-12">
        LOCALLY SOURCED, ORGANIC INGREDIENTS FOR A FRESH AND ECO-FRIENDLY EXPERIENCE
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="relative bg-orange-400 p-6 rounded-[20px] shadow-lg w-64 text-white flex flex-col items-center"
          >
            {/* Heart icon */}
            <FaHeart className="absolute top-4 right-4 text-white/80" />

            {/* Product Image */}
            <Image
              src={item.image}
              alt={item.name}
              width={150}
              height={150}
              className="mx-auto mb-4"
            />

            {/* Name & Price */}
            <h4 className="text-lg font-semibold">{item.name}</h4>
            <p className="text-white text-sm mb-6">{item.price}</p>

            {/* Bottom-right cut shape and cart icon */}
            <div className="absolute bottom-0 left-0 bg-[linear-gradient(to_right,#FFAF68,#FFCDA2)] w-55 h-10  flex items-center justify-center rounded-tr-3xl">
              <FaShoppingBag className="text-white" />
            </div>
            
          </div>
        ))}
      </div>
    </section>
  );
}
