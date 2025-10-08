import React from 'react';
import { Language } from '../types';

interface Props {
  selectedTypes: string[];
  onTypeChange: (types: string[]) => void;
  category: 'residential' | 'commercial';
  propertyTypes: string[];
  language: Language;
}

export const PropertyTypeSelector: React.FC<Props> = ({
  selectedTypes,
  onTypeChange,
  propertyTypes,
  language,
}) => {
  const translations: Record<string, Record<string, string>> = {
    en: {
      'Apartment': 'Apartment',
      'Villa': 'Villa',
      'Townhouse': 'Townhouse',
      'Penthouse': 'Penthouse',
      'Hotel Apartment': 'Hotel Apartment',
      'Floor': 'Floor',
      'Bulk Units': 'Bulk Units',
      'Buildings': 'Buildings',
      'Villa Plots': 'Villa Plots',
      'Lands': 'Lands',
      'Office': 'Office',
      'Shop': 'Shop',
      'Warehouse': 'Warehouse',
      'Labour Camp': 'Labour Camp',
      'Factory': 'Factory',
      'Industrial Land': 'Industrial Land',
      'Mixed Use Land': 'Mixed Use Land',
      'Showroom': 'Showroom',
    },
    ar: {
      'Apartment': 'شقة',
      'Villa': 'فيلا',
      'Townhouse': 'منزل',
      'Penthouse': 'بنتهاوس',
      'Hotel Apartment': 'شقة فندقية',
      'Floor': 'طابق',
      'Bulk Units': 'وحدات جماعية',
      'Buildings': 'مباني',
      'Villa Plots': 'قطع أراضي للفلل',
      'Lands': 'أراضي',
      'Office': 'مكتب',
      'Shop': 'متجر',
      'Warehouse': 'مستودع',
      'Labour Camp': 'معسكر عمال',
      'Factory': 'مصنع',
      'Industrial Land': 'أرض صناعية',
      'Mixed Use Land': 'أرض متعددة الاستخدامات',
      'Showroom': 'معرض',
    },
    fr: {
      'Apartment': 'Appartement',
      'Villa': 'Villa',
      'Townhouse': 'Maison de ville',
      'Penthouse': 'Penthouse',
      'Hotel Apartment': 'Appartement hôtelier',
      'Floor': 'Étage',
      'Bulk Units': 'Unités en vrac',
      'Buildings': 'Bâtiments',
      'Villa Plots': 'Parcelles pour villas',
      'Lands': 'Terrains',
      'Office': 'Bureau',
      'Shop': 'Magasin',
      'Warehouse': 'Entrepôt',
      'Labour Camp': 'Camp de travailleurs',
      'Factory': 'Usine',
      'Industrial Land': 'Terrain industriel',
      'Mixed Use Land': 'Terrain à usage mixte',
      'Showroom': 'Salle d\'exposition',
    },
  };

  const handleCheckboxChange = (type: string) => {
    if (selectedTypes.includes(type)) {
      onTypeChange(selectedTypes.filter(t => t !== type));
    } else {
      onTypeChange([...selectedTypes, type]);
    }
  };

  return (
    <div className="space-y-4 p-4">
      <h3 className="text-xl font-semibold text-gray-900 flex items-center justify-center">
        <span className="mr-2 text-lg">🏠</span> 
        {language.code === 'en' ? 'Select Property Types' : language.code === 'ar' ? 'اختر أنواع العقارات' : 'Sélectionner les types de propriétés'}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
        {propertyTypes.map(type => (
          <label key={type} className="flex items-center space-x-2 p-2 border border-gray-200 rounded-md hover:bg-gray-50">
            <input
              type="checkbox"
              checked={selectedTypes.includes(type)}
              onChange={() => handleCheckboxChange(type)}
              className="h-4 w-4 text-blue-600"
            />
            <span className="text-sm text-gray-900">{translations[language.code][type] || type}</span>
          </label>
        ))}
      </div>
    </div>
  );
};