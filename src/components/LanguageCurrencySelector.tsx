import React, { useState } from 'react';
import { ChevronDown, Globe, DollarSign } from 'lucide-react';
import { Language, Currency } from '../types';

interface Props {
  selectedLanguage: Language;
  selectedCurrency: Currency;
  onLanguageChange: (language: Language) => void;
  onCurrencyChange: (currency: Currency) => void;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'العربية', flag: '🇦🇪' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'si', name: 'සිංහල', flag: '🇱🇰' },
];

const currencies: Currency[] = [
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', rate: 1 },
  { code: 'USD', name: 'US Dollar', symbol: '$', rate: 0.27 },
  { code: 'EUR', name: 'Euro', symbol: '€', rate: 0.25 },
  { code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.22 },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', rate: 22.5 },
];

export const LanguageCurrencySelector: React.FC<Props> = ({
  selectedLanguage,
  selectedCurrency,
  onLanguageChange,
  onCurrencyChange,
}) => {
  const [showLang, setShowLang] = useState(false);
  const [showCurrency, setShowCurrency] = useState(false);

  const toggleLang = () => {
    setShowLang(!showLang);
    setShowCurrency(false);
  };

  const toggleCurrency = () => {
    setShowCurrency(!showCurrency);
    setShowLang(false);
  };

  const handleLanguageSelect = (lang: Language) => {
    onLanguageChange(lang);
    setShowLang(false);
  };

  const handleCurrencySelect = (currency: Currency) => {
    onCurrencyChange(currency);
    setShowCurrency(false);
  };

  return (
    <div className="relative flex items-center space-x-4 z-50">
      {/* Language Selector */}
      <div className="relative">
        <button
          onClick={toggleLang}
          className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
        >
          <Globe className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium">
            {selectedLanguage.flag} {selectedLanguage.name}
          </span>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </button>

        {showLang && (
          <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageSelect(language)}
                className="w-full px-4 py-2 text-left hover:bg-blue-50 flex items-center space-x-2 first:rounded-t-lg last:rounded-b-lg"
              >
                <span>{language.flag}</span>
                <span className="text-sm">{language.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Currency Selector */}
      <div className="relative">
        <button
          onClick={toggleCurrency}
          className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
        >
          <DollarSign className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium">{selectedCurrency.code}</span>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </button>

        {showCurrency && (
          <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
            {currencies.map((currency) => (
              <button
                key={currency.code}
                onClick={() => handleCurrencySelect(currency)}
                className="w-full px-4 py-2 text-left hover:bg-blue-50 flex items-center space-x-2 first:rounded-t-lg last:rounded-b-lg"
              >
                <span className="text-sm font-medium">{currency.symbol}</span>
                <span className="text-sm">{currency.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
