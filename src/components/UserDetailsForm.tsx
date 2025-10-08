import React from 'react';
import { UserDetails, Language } from '../types';

interface Props {
  userDetails: UserDetails;
  onUserDetailsChange: (userDetails: UserDetails) => void;
  isReadyProperty?: boolean;
  language: Language;
}

export const UserDetailsForm: React.FC<Props> = ({
  userDetails,
  onUserDetailsChange,
  isReadyProperty = false,
  language,
}) => {
  const handleChange = (field: string, value: string) => {
   
    onUserDetailsChange({ ...userDetails, [field]: value });
  };

  const translations: Record<string, Record<string, string>> = {
    en: {
      fullName: 'Full Name *',
      email: 'Email Address *',
      phone: 'Phone Number *',
      whatsapp: 'WhatsApp Number',
      contactDetails: 'Contact Details',
    },
    ar: {
      fullName: 'الاسم الكامل *',
      email: 'عنوان البريد الإلكتروني *',
      phone: 'رقم الهاتف *',
      whatsapp: 'رقم واتساب',
      contactDetails: 'تفاصيل الاتصال',
    },
    fr: {
      fullName: 'Nom complet *',
      email: 'Adresse e-mail *',
      phone: 'Numéro de téléphone *',
      whatsapp: 'Numéro WhatsApp',
      contactDetails: 'Détails du contact',
    },
  };

  return (
    <div className="space-y-4 p-4">
      <h3 className="text-xl font-semibold text-gray-900 flex items-center justify-center">
        <span className="mr-2 text-lg">📇</span> 
        {translations[language.code].contactDetails}
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{translations[language.code].fullName}</label>
        <input
          type="text"
          value={userDetails.name}
          onChange={e => handleChange('name', e.target.value)}
          className="w-full p-2 border rounded-md text-sm"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{translations[language.code].email}</label>
        <input
          type="email"
          value={userDetails.email}
          onChange={e => handleChange('email', e.target.value)}
          className="w-full p-2 border rounded-md text-sm"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{translations[language.code].phone}</label>
        <input
          type="tel"
          value={userDetails.phoneNumber}
          onChange={e => handleChange('phoneNumber', e.target.value)}
          className="w-full p-2 border rounded-md text-sm"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{translations[language.code].whatsapp}</label>
        <input
          type="tel"
          value={userDetails.whatsappNumber}
          onChange={e => handleChange('whatsappNumber', e.target.value)}
          className="w-full p-2 border rounded-md text-sm"
        />
      </div>
    </div>
  );
};