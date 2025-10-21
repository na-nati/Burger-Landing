"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Johnson",
    text: "The burgers were amazing! Fresh, flavorful, and perfectly cooked. I’ll definitely be coming back!",
  },
  {
    name: "Mark Williams",
    text: "Loved the veggie options! The taste and texture are just right — even better than traditional burgers.",
  },
  {
    name: "Emily Brown",
    text: "Incredible service and a great atmosphere. The staff made sure we had an amazing experience.",
  },
  {
    name: "David Miller",
    text: "The perfect place for burger lovers! Delicious, affordable, and eco-friendly.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 80000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="bg-[linear-gradient(to_right,#FFAF68,#FFCDA2)] py-16 overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white">-What Our Customers Say-</h2>
      </div>

      {/* Carousel Wrapper */}
      <div className="relative flex justify-center items-center overflow-hidden h-[350px]">

        {/* Prev Button */}
        <div className="absolute top-1/2 left-4 -translate-y-1/2 z-30">
          <button
            onClick={prevSlide}
            className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100  text-orange-400 text-2xl"
          >
            ‹
          </button>
        </div>

        {/* Next Button */}
        <div className="absolute top-1/2 right-4 -translate-y-1/2 z-30">
          <button
            onClick={nextSlide}
            className="bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 text-orange-400 text-2xl"
          >
            ›
          </button>
        </div>

        {/* Slides */}
        <AnimatePresence initial={false}>
          {testimonials.map((t, index) => {
            const position =
              index === current
                ? "center"
                : index === (current + 1) % testimonials.length
                ? "right"
                : index === (current - 1 + testimonials.length) % testimonials.length
                ? "left"
                : "hidden";

            const offset = 420; // adjust based on card width

            return (
              <motion.div
                key={index}
                className={`absolute transition-all duration-700 ${
                  position === "center"
                    ? "z-20 scale-100 opacity-100"
                    : position === "left" || position === "right"
                    ? "z-10 scale-75 opacity-60"
                    : "opacity-0 pointer-events-none"
                }`}
                initial={{ x: position === "center" ? 0 : position === "left" ? -offset : offset, opacity: 0.6 }}
                animate={{
                  x:
                    position === "center"
                      ? 0
                      : position === "left"
                      ? -offset
                      : position === "right"
                      ? offset
                      : 0,
                  scale: position === "center" ? 1 : 0.8,
                  opacity: position === "center" ? 1 : 0.6,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <div className="bg-white rounded-3xl shadow-2xl p-8 w-[320px] md:w-[400px] text-center">
                  <p className="text-gray-700 text-lg italic mb-4">“{t.text}”</p>
                  <h4 className="text-orange-600 font-semibold text-xl">— {t.name}</h4>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
