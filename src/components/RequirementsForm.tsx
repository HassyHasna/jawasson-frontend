import React, { useState, useEffect } from 'react';
import { PropertyRequirements, Currency, Language } from '../types';

interface Props {
  requirements: PropertyRequirements;
  onRequirementsChange: (requirements: PropertyRequirements) => void;
  currency: Currency;
  onCurrencyChange: (newCurrency: Currency) => void;
  isReadyProperty: boolean;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export const RequirementsForm: React.FC<Props> = ({
  requirements,
  onRequirementsChange,
  currency,
  onCurrencyChange,
  isReadyProperty = false,
  language,
  onLanguageChange,
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState(currency);

  const currencies: Currency[] = [
    { code: 'AED', name: 'UAE Dirham', symbol: 'AED ', rate: 1 },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹', rate: 0.2 },
    { code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.2 },
    { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs ', rate: 82 },
    { code: 'USD', name: 'US Dollar', symbol: '$', rate: 0.27 },
  ];

  const languages: Language[] = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
  ];

  const bedrooms = ['S', '1', '2', '3', '4', '5', '6', '7', '8'];
  const downPayments = ['100000', '150000', '200000', '250000', '300000', '350000'];
  const monthlyPayments = ['5000', '6000', '7000', '8000', '9000', '10000', '11000', '12000'];
  const waitingPeriods = isReadyProperty
    ? ['1 Month', '3 Months', '6 Months', '9 Months', '12 Months']
    : ['6 Months', '1 Year', '1.5 Years', '2 Years', '2.5 Years', '3 Years'];
  const budgetRanges = ['1000-2000', '2000-3000', '3000-4000', '4000-5000', '5000-6000'];

  const convertToCurrency = (value: string) => {
    const base = parseInt(value.replace(/,/g, ''));
    const selected = currencies.find(curr => curr.code === selectedCurrency.code);
    if (!selected) return `${base.toLocaleString()}`;
    return `${selected.symbol}${Math.round(base * selected.rate).toLocaleString()}`;
  };

  const handleChange = (field: string, value: string) => {
    onRequirementsChange({ ...requirements, [field]: value });
  };

  const handleBudgetRangeChange = (range: string) => {
    const [min, max] = range.split('-');
    onRequirementsChange({
      ...requirements,
      minBudget: min,
      maxBudget: max,
    });
  };

  const handleCurrencyChange = (newCurrency: Currency) => {
    setSelectedCurrency(newCurrency);
    onCurrencyChange(newCurrency);
  };

  useEffect(() => {
    setSelectedCurrency(currency);
  }, [currency]);

  return (
    <div className="space-y-3 p-4 bg-white rounded-lg shadow-sm">
      {/* Language Selector */}
      <div className="flex justify-end">
        <select
          value={language.code}
          onChange={(e) => {
            const lang = languages.find(l => l.code === e.target.value);
            if (lang) onLanguageChange(lang);
          }}
          className="border px-2 py-1 rounded-md text-sm"
        >
          {languages.map(lang => (
            <option key={lang.code} value={lang.code}>
              {lang.flag} {lang.name}
            </option>
          ))}
        </select>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-gray-900 flex items-center justify-center -mt-1">
        <span className="mr-2 text-lg">📋</span>
        {language.code === 'en'
          ? 'Property Requirements'
          : language.code === 'ar'
          ? 'متطلبات العقار'
          : 'Exigences de propriété'}
      </h3>

      {/* Currency */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {language.code === 'en' ? 'Currency' : language.code === 'ar' ? 'العملة' : 'Devise'}
        </label>
        <div className="flex flex-wrap gap-2">
          {currencies.map(curr => (
            <button
              key={curr.code}
              onClick={() => handleCurrencyChange(curr)}
              className={`py-1 px-3 border rounded-md text-sm ${
                selectedCurrency.code === curr.code
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {curr.code}
            </button>
          ))}
        </div>
      </div>

      {/* Waiting Period + Bedrooms side by side */}
      <div className="grid grid-cols-2 gap-3">
        {/* Waiting Period */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {language.code === 'en' ? 'Waiting Period' : language.code === 'ar' ? 'مدة الانتظار' : "Période d'attente"}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {waitingPeriods.map(period => (
              <button
                key={period}
                onClick={() => handleChange('waitingPeriod', period)}
                className={`py-1 px-2 border rounded-md text-sm text-center ${
                  requirements.waitingPeriod === period
                    ? 'bg-cyan-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {language.code === 'en' ? 'Bedrooms' : language.code === 'ar' ? 'عدد الغرف' : 'Chambres'}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {bedrooms.map(bedroom => (
              <button
                key={bedroom}
                onClick={() => handleChange('bedrooms', bedroom)}
                className={`py-1 px-2 border rounded-md text-sm text-center ${
                  requirements.bedrooms === bedroom
                    ? 'bg-cyan-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {bedroom}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Budget / Payments */}
      <div className="grid grid-cols-2 gap-3">
        {isReadyProperty ? (
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {language.code === 'en' ? 'Budget Range' : language.code === 'ar' ? 'نطاق الميزانية' : 'Plage de budget'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {budgetRanges.map(range => {
                const [min, max] = range.split('-');
                const isSelected = requirements.minBudget === min && requirements.maxBudget === max;
                return (
                  <button
                    key={range}
                    onClick={() => handleBudgetRangeChange(range)}
                    className={`py-1 px-2 border rounded-md text-sm text-center ${
                      isSelected ? 'bg-cyan-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {convertToCurrency(min)} - {convertToCurrency(max)}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            {/* Down Payment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language.code === 'en' ? 'Down Payment Range' : language.code === 'ar' ? 'نطاق الدفعة المقدمة' : 'Plage de paiement initial'}
              </label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <span className="text-xs text-gray-500">Min</span>
                  <select
                    value={requirements.minDownPayment || downPayments[0]}
                    onChange={(e) => handleChange('minDownPayment', e.target.value)}
                    className="w-full border px-2 py-1 rounded-md text-sm"
                  >
                    {downPayments.map(payment => (
                      <option key={`min-${payment}`} value={payment}>{convertToCurrency(payment)}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <span className="text-xs text-gray-500">Max</span>
                  <select
                    value={requirements.maxDownPayment || downPayments[downPayments.length - 1]}
                    onChange={(e) => handleChange('maxDownPayment', e.target.value)}
                    className="w-full border px-2 py-1 rounded-md text-sm"
                  >
                    {downPayments.map(payment => (
                      <option key={`max-${payment}`} value={payment}>{convertToCurrency(payment)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Monthly Payment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {language.code === 'en' ? 'Monthly Payment Range' : language.code === 'ar' ? 'نطاق الدفعة الشهرية' : 'Plage de paiement mensuel'}
              </label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <span className="text-xs text-gray-500">Min</span>
                  <select
                    value={requirements.minMonthlyPayment || monthlyPayments[0]}
                    onChange={(e) => handleChange('minMonthlyPayment', e.target.value)}
                    className="w-full border px-2 py-1 rounded-md text-sm"
                  >
                    {monthlyPayments.map(payment => (
                      <option key={`min-month-${payment}`} value={payment}>{convertToCurrency(payment)}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <span className="text-xs text-gray-500">Max</span>
                  <select
                    value={requirements.maxMonthlyPayment || monthlyPayments[monthlyPayments.length - 1]}
                    onChange={(e) => handleChange('maxMonthlyPayment', e.target.value)}
                    className="w-full border px-2 py-1 rounded-md text-sm"
                  >
                    {monthlyPayments.map(payment => (
                      <option key={`max-month-${payment}`} value={payment}>{convertToCurrency(payment)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Extra Requirements */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {language.code === 'en' ? 'Extra Requirements' : language.code === 'ar' ? 'متطلبات إضافية' : 'Exigences supplémentaires'}
        </label>
        <textarea
          value={requirements.extraRequirements}
          onChange={e => handleChange('extraRequirements', e.target.value)}
          className="w-full p-2 border rounded-md text-sm"
          rows={3}
          placeholder={language.code === 'en' ? 'Additional requirements...' : language.code === 'ar' ? 'متطلبات إضافية...' : 'Exigences supplémentaires...'}
        />
      </div>
    </div>
  );
};
