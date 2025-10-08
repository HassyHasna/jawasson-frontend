import React, { useEffect, useState } from 'react';
import bg1 from '../assests/b1.jpg';
import bg2 from '../assests/b2.jpg';
import bg3 from '../assests/b3.avif';
import bg4 from '../assests/b4.jpg';
import bg5 from '../assests/b5.webp';
import bg6 from '../assests/b6.jpg';
import bg7 from '../assests/b7.jpg';
import bg8 from '../assests/b8.webp';
// import { PropertySearchForm } from './PropertySearchForm';
import { Currency, Language } from '../types/index';

interface HeroProps {
  currency: Currency;
  language: Language;
  onFormSubmit: (properties: any[]) => void;
  onPropertySearchClick: () => void;
  showPropertySearch: boolean;
  setShowPropertySearch: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Hero: React.FC<HeroProps> = ({
  // currency,
  // language,
  // onFormSubmit,
  onPropertySearchClick,
  // showPropertySearch,
  // setShowPropertySearch,
}) => {
  const heroImages = [bg1, bg2, bg3, bg4, bg5, bg6, bg7, bg8];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden text-center py-20">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImages[currentImage]}
          alt="Hero Background"
          className="w-full h-full object-cover transition-opacity duration-1000"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6">

        {/* New Hero Section Text */}
        <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] mb-2">
          Start Your Property Journey
        </h2>
        <p className="text-lg text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] mb-6">
          Choose your preferred property category to get started
        </p>
        <button
          onClick={onPropertySearchClick}
          className="bg-blue-600 text-white px-8 md:px-12 py-3 md:py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors transform hover:scale-105 mb-4"
        >
          Find Your Perfect Property
        </button>

      </div>
    </section>
  );
};
