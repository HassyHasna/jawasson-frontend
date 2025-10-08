import React from 'react';
import { FormData, Currency, Language } from '../types';

interface Props {
  formData: FormData;
  currency: Currency;
  onEdit: (step: number) => void;
  onSubmit: () => void;
  language: Language;
}

export const PreviewForm: React.FC<Props> = ({ formData, currency, onEdit, onSubmit, language }) => {
  const convertToCurrency = (value: string) => {
    const base = parseFloat(value.replace('k', '000'));
    return `${currency.symbol}${Math.round(base * currency.rate).toLocaleString()}`;
  };

  return (
    <div className="space-y-4 p-4">
      <h3 className="text-xl font-semibold text-gray-900 flex items-center justify-center">
        <span className="mr-2 text-lg">👀</span> 
        {language.code === 'en' ? 'Review Your Selection' : language.code === 'ar' ? 'مراجعة اختيارك' : 'Revoir votre sélection'}
      </h3>

      <div className="space-y-4">
        <div>
          <h4 className="text-base font-medium text-gray-900 flex items-center">
            <span className="mr-2 text-lg">🏠</span> 
            {language.code === 'en' ? 'Property Category' : language.code === 'ar' ? 'فئة العقار' : 'Catégorie de propriété'}
          </h4>
          <p className="text-sm text-gray-600">
            {(language.code === 'en' ? formData.mainCategory.charAt(0).toUpperCase() + formData.mainCategory.slice(1) : 
              formData.mainCategory === 'off-plan' ? 'تحت الإنشاء' : formData.mainCategory === 'ready' ? 'جاهز' : '')} -{' '}
            {(language.code === 'en' ? formData.subCategory.charAt(0).toUpperCase() + formData.subCategory.slice(1) : 
              formData.subCategory === 'residential' ? 'سكني' : 
              formData.subCategory === 'commercial' ? 'تجاري' : 
              formData.subCategory === 'cash-buyer' ? 'مشتري نقدي' : 
              formData.subCategory === 'mortgage-approved' ? 'موافقة مسبقة' : 
              formData.subCategory === 'mortgage-waiting' ? 'في انتظار الموافقة' : 
              formData.subCategory === 'mortgage-not-applied' ? 'لم يتقدم بعد' : formData.subCategory)}
          </p>
          <button
            onClick={() => onEdit(1)}
            className="text-blue-600 hover:underline text-xs"
          >
            {language.code === 'en' ? 'Edit' : language.code === 'ar' ? 'تعديل' : 'Modifier'}
          </button>
        </div>

        {formData.mainCategory === 'off-plan' && (
          <div>
            <h4 className="text-base font-medium text-gray-900 flex items-center">
              <span className="mr-2 text-lg">🏠</span> 
              {language.code === 'en' ? 'Property Types' : language.code === 'ar' ? 'أنواع العقارات' : 'Types de propriétés'}
            </h4>
            <p className="text-sm text-gray-600">{formData.requirements.propertyTypes.join(', ')}</p>
            <button
              onClick={() => onEdit(3)}
              className="text-blue-600 hover:underline text-xs"
            >
              {language.code === 'en' ? 'Edit' : language.code === 'ar' ? 'تعديل' : 'Modifier'}
            </button>
          </div>
        )}

        <div>
          <h4 className="text-base font-medium text-gray-900 flex items-center">
            <span className="mr-2 text-lg">📋</span> 
            {language.code === 'en' ? 'Requirements' : language.code === 'ar' ? 'المتطلبات' : 'Exigences'}
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>{language.code === 'en' ? 'Bedrooms' : language.code === 'ar' ? 'غرف النوم' : 'Chambres'}: {formData.requirements.bedrooms}</li>
            {formData.mainCategory === 'ready' ? (
              <>
                <li>{language.code === 'en' ? 'Budget' : language.code === 'ar' ? 'الميزانية' : 'Budget'}: {convertToCurrency(formData.requirements.minBudget || '')} - {convertToCurrency(formData.requirements.maxBudget || '')}</li>
                <li>{language.code === 'en' ? 'Purpose' : language.code === 'ar' ? 'الغرض' : 'Objectif'}: {formData.requirements.purpose}</li>
              </>
            ) : (
              <>
                <li>{language.code === 'en' ? 'Max Down Payment' : language.code === 'ar' ? 'الدفعة الأولية القصوى' : 'Paiement initial maximum'}: {convertToCurrency(formData.requirements.maxDownPayment || '')}</li>
                <li>{language.code === 'en' ? 'Max Monthly Payment' : language.code === 'ar' ? 'الدفعة الشهرية القصوى' : 'Paiement mensuel maximum'}: {convertToCurrency(formData.requirements.maxMonthlyPayment || '')}</li>
              </>
            )}
            <li>{language.code === 'en' ? 'Waiting Period' : language.code === 'ar' ? 'فترة الانتظار' : 'Période d\'attente'}: {formData.requirements.waitingPeriod}</li>
            {formData.requirements.extraRequirements && (
              <li>{language.code === 'en' ? 'Extra Requirements' : language.code === 'ar' ? 'متطلبات إضافية' : 'Exigences supplémentaires'}: {formData.requirements.extraRequirements}</li>
            )}
          </ul>
          <button
            onClick={() => onEdit(formData.mainCategory === 'off-plan' ? 4 : 2)}
            className="text-blue-600 hover:underline text-xs"
          >
            {language.code === 'en' ? 'Edit' : language.code === 'ar' ? 'تعديل' : 'Modifier'}
          </button>
        </div>

        <div>
          <h4 className="text-base font-medium text-gray-900 flex items-center">
            <span className="mr-2 text-lg">📇</span> 
            {language.code === 'en' ? 'Contact Details' : language.code === 'ar' ? 'تفاصيل الاتصال' : 'Détails du contact'}
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>{language.code === 'en' ? 'Name' : language.code === 'ar' ? 'الاسم' : 'Nom'}: {formData.userDetails.name}</li>
            <li>{language.code === 'en' ? 'Email' : language.code === 'ar' ? 'البريد الإلكتروني' : 'Email'}: {formData.userDetails.email}</li>
            <li>{language.code === 'en' ? 'Phone' : language.code === 'ar' ? 'الهاتف' : 'Téléphone'}: {formData.userDetails.phoneNumber}</li>
            <li>{language.code === 'en' ? 'WhatsApp' : language.code === 'ar' ? 'واتساب' : 'WhatsApp'}: {formData.userDetails.whatsappNumber}</li>
            {formData.mainCategory === 'ready' && (
              <>
                {formData.userDetails.homeCountryPhone && (
                  <li>{language.code === 'en' ? 'Home Country Phone' : language.code === 'ar' ? 'رقم هاتف بلد المنشأ' : 'Téléphone du pays d\'origine'}: {formData.userDetails.homeCountryPhone}</li>
                )}
                {formData.userDetails.uaePhone && (
                  <li>{language.code === 'en' ? 'UAE Phone' : language.code === 'ar' ? 'رقم هاتف الإمارات' : 'Téléphone UAE'}: {formData.userDetails.uaePhone}</li>
                )}
                {formData.userDetails.otherPhone && (
                  <li>{language.code === 'en' ? 'Other Phone' : language.code === 'ar' ? 'رقم هاتف آخر' : 'Autre téléphone'}: {formData.userDetails.otherPhone}</li>
                )}
              </>
            )}
          </ul>
          <button
            onClick={() => onEdit(formData.mainCategory === 'off-plan' ? 5 : 3)}
            className="text-blue-600 hover:underline text-xs"
          >
            {language.code === 'en' ? 'Edit' : language.code === 'ar' ? 'تعديل' : 'Modifier'}
          </button>
        </div>
      </div>

      <button
        onClick={onSubmit}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
      >
        {language.code === 'en' ? 'Submit' : language.code === 'ar' ? 'إرسال' : 'Soumettre'}
      </button>
    </div>
  );
};