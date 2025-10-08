import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PropertySearchForm } from './components/PropertySearchForm';
import { Services } from './components/Services';
import { CEO } from './components/CEO';
import { Partners } from './components/Partners';
import { SocialMedia } from './components/SocialMedia';
import { LatestUpdates } from './components/LatestUpdates';
import { LiveChat } from './components/LiveChat';
import { Footer } from './components/Footer';
import { Currency, Language } from './types/index';

// Property interface removed (unused)

function App() {
  const [selectedLanguage] = useState<Language>({
    code: 'en',
    name: 'English',
    flag: '🇺🇸',
  });

  const [selectedCurrency] = useState<Currency>({
    code: 'AED',
    name: 'UAE Dirham',
    symbol: 'د.إ',
    rate: 1,
  });

  const [showPropertySearch, setShowPropertySearch] = useState(false);

  const handleFormSubmit = () => {
    setShowPropertySearch(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePropertySearchClick = () => {
    setShowPropertySearch(true);
    const target = document.querySelector('#properties');
    if (target) {
      const headerHeight = 48; 
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    } else {
      console.warn('Properties section not found');
    }
  };

  return (
    <div className=" min-h-screen bg-white">
      <Header />
      <div className='px-8'>
      <section id="hero" className="pt-12">
        <Hero
          currency={selectedCurrency}
          language={selectedLanguage}
          onFormSubmit={handleFormSubmit}
          onPropertySearchClick={handlePropertySearchClick}
          showPropertySearch={showPropertySearch}
          setShowPropertySearch={setShowPropertySearch}
        />
      </section>

      <section id="properties" className={`${showPropertySearch ? 'block' : 'hidden'}`}>
        <section className="py-4 sm:py-5 lg:py-6 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-">
            <div className="mb-3 sm:mb-4">
              <button
                onClick={() => setShowPropertySearch(false)}
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                ← Back to Home
              </button>
            </div>
            <PropertySearchForm
              currency={selectedCurrency}
              language={selectedLanguage}
              onFormSubmit={handleFormSubmit}
            />
          </div>
        </section>
      </section>

      <section id="services" className="py-0">
        <Services />
      </section>

      <section id="partners" className="py-0">
        <Partners />
      </section>

      <section id="latest-updates" className="py-0">
        <LatestUpdates />
      </section>

      <section id="social-media" className="py-0">
        <SocialMedia />
      </section>

      <section id="ceo" className="py-0">
        <CEO />
      </section>
      </div>

      <section id="contact" className="py-0">
        <Footer />
      </section>
      <LiveChat />
    </div>
  );
}

export default App;