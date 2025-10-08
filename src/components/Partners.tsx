import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import logos (same as before)
import Logo1 from "../assests/Partner_1.png";
import Logo2 from "../assests/Partner_2.png";
import Logo3 from "../assests/Partner_3.png";
import Logo4 from "../assests/Partner_4.png";
import Logo5 from "../assests/Partner_5.jpg";
import Logo6 from "../assests/Partner_6.png";
import Logo7 from "../assests/Partner_7.png";
import Logo8 from "../assests/Partner_8.png";
import Logo9 from "../assests/Partner_9.png";
import Logo10 from "../assests/Partner_10.png";
import Logo11 from "../assests/Partner_11.avif";
import Logo12 from "../assests/Partner_12.jpg";
import Logo13 from "../assests/Partner_13.webp";
import Logo14 from "../assests/Partner_14.jpg";
import Logo15 from "../assests/Partner_15.webp";
import Logo16 from "../assests/Partner_16.png";
import Logo17 from "../assests/Partner_17.png";
import Logo18 from "../assests/Partner_18.webp";
import Logo19 from "../assests/Partner_19.jpg";
import Logo20 from "../assests/Partner_20.webp";

export const Partners: React.FC = () => {
  const partners = [
    { name: "Bingatti", logo: Logo1 },
    { name: "Damac", logo: Logo2 },
    { name: "Sobha Realty", logo: Logo3 },
    { name: "Imtiaz", logo: Logo4 },
    { name: "Arada", logo: Logo5 },
    { name: "BT Properties", logo: Logo6 },
    { name: "Ellington", logo: Logo7 },
    { name: "Danube", logo: Logo8 },
    { name: "Reportage", logo: Logo9 },
    { name: "Aldar", logo: Logo10 },
    { name: "Tiger", logo: Logo11 },
    { name: "Azizi", logo: Logo12 },
    { name: "Prestige One", logo: Logo13 },
    { name: "DECA", logo: Logo14 },
    { name: "Reef Development", logo: Logo15 },
    { name: "Ajmal Makan City", logo: Logo16 },
    { name: "Al Hamra", logo: Logo17 },
    { name: "Iman Development", logo: Logo18 },
    { name: "OSKA Development", logo: Logo19 },
    { name: "Beyond by Omniyat", logo: Logo20 },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 3) % partners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [partners.length]);

  const visiblePartners = [
    partners[currentIndex],
    partners[(currentIndex + 1) % partners.length],
    partners[(currentIndex + 2) % partners.length],
  ];

  return (
    <section className="py-6 bg-gray-50">
      <div className=" mx-auto px-4 sm:px-6 lg:px-6">
        <div className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Our Trusted Partners
          </h2>
          <p className="text-base text-gray-600 max-w-xl mx-auto ">
            Working with Dubai's leading developers to bring you the best
            properties
          </p>
        </div>

        <div className="relative flex justify-center gap-3">
          <AnimatePresence initial={false} mode="wait">
            {visiblePartners.map((partner) => (
              <motion.div
                key={partner.name + currentIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center p-3 bg-white rounded-md shadow-sm hover:shadow-md transition-shadow w-1/5 min-w-[140px]"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-16 mb-2 object-contain"
                />
                <span className="text-sm font-medium text-gray-700 text-center">
                  {partner.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-4 text-center">
          <p className="text-gray-600 text-base ">
            And many more trusted developers across Dubai
          </p>
        </div>
      </div>
    </section>
  );
};
