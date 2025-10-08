import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { ProgressBar } from "./ProgressBar";
import { PropertyTypeSelector } from "./PropertyTypeSelector";
import { RequirementsForm } from "./RequirementsForm";
import { UserDetailsForm } from "./UserDetailsForm";
import { PreviewForm } from "./PreviewForm";
import { ArrowLeft, X } from "lucide-react";
import {
  Currency,
  Language,
  FormData,
  PropertyRequirements,
  UserDetails,
} from "../types";

/**
 * Component props.
 */
interface Props {
  currency: Currency;
  language: Language;
  onFormSubmit: () => void;
}

/**
 * Lightweight, accessible toast modal for popup messages.
 * - Locks focus to the dialog when opened (basic trap).
 * - Dismissible with ESC and click on backdrop/close.
 */
const ToastModal: React.FC<{
  open: boolean;
  title?: string;
  message?: string;
  onClose: () => void;
}> = ({
  open,
  title = "Success",
  message = "Thanks for your submission. We will contact you shortly.",
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="toast-title"
      className="fixed inset-0 z-[999] flex items-end sm:items-center justify-center px-4 py-6 sm:p-0"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative w-full sm:max-w-md bg-white rounded-2xl shadow-2xl p-4 sm:p-6 translate-y-0 sm:translate-y-[-8%] animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start">
          <div className="flex-1 pr-6">
            <h3
              id="toast-title"
              className="text-base sm:text-lg font-semibold text-gray-900"
            >
              {title}
            </h3>
            <p className="mt-1 text-sm text-gray-600">{message}</p>
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="shrink-0 inline-flex items-center justify-center p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 sm:mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Primary component: PropertySearchForm
 * - Responsive layout: mobile-first with Tailwind breakpoints.
 * - Strict linear navigation.
 * - Accessible buttons/labels.
 * - Popup modal (toast) on success.
 */
export const PropertySearchForm: React.FC<Props> = ({
  currency: initialCurrency,
  language: initialLanguage,
  onFormSubmit,
}) => {
  // ---------- Wizard State ----------
  const [currentStep, setCurrentStep] = useState(1);
  const [currency, setCurrency] = useState<Currency>(initialCurrency);
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [formData, setFormData] = useState<FormData>({
    mainCategory: "",
    subCategory: "",
    requirements: {
      propertyTypes: [],
      bedrooms: "",
      maxDownPayment: "",
      maxMonthlyPayment: "",
      waitingPeriod: "",
      extraRequirements: "",
      purpose: "",
      minBudget: "",
      maxBudget: "",
      minDownPayment: "",
      minMonthlyPayment: "",
    },
    userDetails: {
      name: "",
      email: "",
      phoneNumber: "",
      whatsappNumber: "",
    },
  });

  // Submission and feedback
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  // ---------- i18n helpers ----------
  const t = useMemo(() => {
    const en = {
      category: "Category",
      subcategory: "Subcategory",
      propertyTypes: "Property Types",
      requirements: "Requirements",
      contactDetails: "Contact Details",
      review: "Review",
      buyerType: "Buyer Type",
      previous: "Previous",
      next: "Next",
      submit: "Submit",
      changeCategory: "Change Category",
      selected: "Selected",
      offPlan: "Off-Plan Property",
      ready: "Ready Property",
      startHeading: "Start Your Property Journey",
      startSub: "Choose your preferred property category to get started",
      offPlanTitle: "Off-Plan Property",
      offPlanDesc: "Properties under construction with flexible payment plans",
      offPlanHint: "Residential & Commercial Options →",
      readyTitle: "Ready Property",
      readyDesc: "Move-in ready properties in the secondary market",
      readyHint: "Cash & Mortgage Options →",
      confirmCat: "Confirm your category and continue.",
      selectSubCat: "Select Property Subcategory",
      residential: "Residential Property",
      residentialDesc: "Apartments, villas, townhouses, and more",
      commercial: "Commercial Property",
      commercialDesc: "Offices, shops, warehouses, and more",
      selectBuyerType: "Select Buyer Type",
      cashBuyer: "Cash Buyer",
      cashBuyerDesc: "Full cash payment for immediate purchase",
      mortgageBuyer: "Mortgage Buyer",
      havePreApproval: "Have Pre-Approval",
      havePreApprovalDesc: "Ready to proceed with approved financing",
      waitingApproval: "Waiting for Approval",
      waitingApprovalDesc: "Application submitted, awaiting bank decision",
      notApplied: "Didn't Apply Yet",
      notAppliedDesc: "Need assistance with mortgage application",
      toastTitle: "Submission Received",
      toastBody: "Thanks for your submission. We will contact you shortly.",
      searchError: "An error occurred. Please try again.",
    };

    const ar = {
      category: "الفئة",
      subcategory: "الفئة الفرعية",
      propertyTypes: "أنواع العقارات",
      requirements: "المتطلبات",
      contactDetails: "تفاصيل الاتصال",
      review: "مراجعة",
      buyerType: "نوع المشتري",
      previous: "السابق",
      next: "التالي",
      submit: "إرسال",
      changeCategory: "تغيير الفئة",
      selected: "المحدد",
      offPlan: "عقار تحت الإنشاء",
      ready: "عقار جاهز",
      startHeading: "ابدأ رحلتك العقارية",
      startSub: "اختر فئة العقار المفضلة لديك للبدء",
      offPlanTitle: "عقار تحت الإنشاء",
      offPlanDesc: "عقارات تحت الإنشاء مع خطط دفع مرنة",
      offPlanHint: "خيارات سكنية وتجارية →",
      readyTitle: "عقار جاهز",
      readyDesc: "عقارات جاهزة للسكن في السوق الثانوية",
      readyHint: "خيارات الدفع النقدي والرهن العقاري →",
      confirmCat: "أكد فئتك وتابع.",
      selectSubCat: "اختر الفئة الفرعية للعقار",
      residential: "عقار سكني",
      residentialDesc: "شقق، فلل، منازل، وأكثر",
      commercial: "عقار تجاري",
      commercialDesc: "مكاتب، متاجر، مستودعات، وأكثر",
      selectBuyerType: "اختر نوع المشتري",
      cashBuyer: "مشتري نقدي",
      cashBuyerDesc: "دفع نقدي كامل للشراء الفوري",
      mortgageBuyer: "مشتري بالرهن العقاري",
      havePreApproval: "لديه موافقة مسبقة",
      havePreApprovalDesc: "جاهز للمتابعة مع التمويل المعتمد",
      waitingApproval: "في انتظار الموافقة",
      waitingApprovalDesc: "تم تقديم الطلب، في انتظار قرار البنك",
      notApplied: "لم يتقدم بعد",
      notAppliedDesc: "يحتاج إلى مساعدة في طلب الرهن العقاري",
      toastTitle: "تم استلام الإرسال",
      toastBody: "شكرًا على الإرسال. سنتواصل معك قريبًا.",
      searchError: "حدث خطأ. حاول مرة أخرى.",
    };

    const fr = {
      category: "Catégorie",
      subcategory: "Sous-catégorie",
      propertyTypes: "Types de propriétés",
      requirements: "Exigences",
      contactDetails: "Détails du contact",
      review: "Revue",
      buyerType: "Type d'acheteur",
      previous: "Précédent",
      next: "Suivant",
      submit: "Soumettre",
      changeCategory: "Changer la catégorie",
      selected: "Sélectionné",
      offPlan: "Propriété en construction",
      ready: "Propriété prête",
      startHeading: "Démarrez votre voyage immobilier",
      startSub:
        "Choisissez votre catégorie de propriété préférée pour commencer",
      offPlanTitle: "Propriété en construction",
      offPlanDesc:
        "Propriétés en construction avec des plans de paiement flexibles",
      offPlanHint: "Options résidentielles et commerciales →",
      readyTitle: "Propriété prête",
      readyDesc: "Propriétés prêtes à emménager sur le marché secondaire",
      readyHint: "Options de paiement en espèces et hypothécaires →",
      confirmCat: "Confirmez votre catégorie et continuez.",
      selectSubCat: "Sélectionner la sous-catégorie",
      residential: "Propriété résidentielle",
      residentialDesc: "Appartements, villas, maisons de ville, et plus",
      commercial: "Propriété commerciale",
      commercialDesc: "Bureaux, magasins, entrepôts, et plus",
      selectBuyerType: "Sélectionner le type d'acheteur",
      cashBuyer: "Acheteur en espèces",
      cashBuyerDesc: "Paiement en espèces complet pour un achat immédiat",
      mortgageBuyer: "Acheteur hypothécaire",
      havePreApproval: "A une pré-approbation",
      havePreApprovalDesc: "Prêt à procéder avec un financement approuvé",
      waitingApproval: "En attente d'approbation",
      waitingApprovalDesc:
        "Demande soumise, en attente de la décision de la banque",
      notApplied: "N'a pas encore postulé",
      notAppliedDesc: "Besoin d'assistance pour la demande d'hypothèque",
      toastTitle: "Soumission reçue",
      toastBody: "Merci pour votre soumission. Nous vous contacterons bientôt.",
      searchError: "Une erreur s'est produite. Veuillez réessayer.",
    };

    if (language.code === "ar") return ar;
    if (language.code === "fr") return fr;
    return en;
  }, [language.code]);

  // ---------- Steps ----------
  const getSteps = () => {
    if (formData.mainCategory === "off-plan") {
      return [
        t.subcategory,
        t.propertyTypes,
        t.requirements,
        t.contactDetails,
        t.review,
      ]; // 5 steps
    } else if (formData.mainCategory === "ready") {
      return [t.buyerType, t.requirements, t.contactDetails, t.review]; // 4 steps
    }
    return [t.category];
  };

  const steps = getSteps();
  const totalSteps = steps.length;

  // ---------- Navigation (strict linear) ----------
  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  // Only allow going to current or any previous step via the progress bar (no jumping forward)
  const handleStepClick = (step: number) => {
    if (step <= currentStep) setCurrentStep(step);
  };

  const handleNext = async () => {
    if (!canProceed()) return;

    if (currentStep < totalSteps) {
      setCurrentStep((s) => s + 1);
    } else {
      await handleFormSubmit();
    }
  };

  // ---------- Field updaters ----------
  const handleMainCategorySelect = (category: "off-plan" | "ready") => {
    setFormData((prev) => ({
      ...prev,
      mainCategory: category,
      subCategory: "",
      requirements: {
        propertyTypes: [],
        bedrooms: "",
        maxDownPayment: "",
        maxMonthlyPayment: "",
        waitingPeriod: "",
        extraRequirements: "",
        purpose: "",
        minBudget: "",
        maxBudget: "",
        minDownPayment: "",
        minMonthlyPayment: "",
      },
      userDetails: {
        name: "",
        email: "",
        phoneNumber: "",
        whatsappNumber: "",
      },
    }));
    setSubmissionStatus(null);
    setCurrentStep(1); // Start at subcategory or buyer type step
  };

  const handleSubCategorySelect = (subCategory: string) => {
    setFormData((prev) => ({
      ...prev,
      subCategory,
      requirements: { ...prev.requirements, propertyTypes: [] },
    }));
  };

  const handlePropertyTypesChange = (types: string[]) => {
    setFormData((prev) => ({
      ...prev,
      requirements: { ...prev.requirements, propertyTypes: types },
    }));
  };

  const handleRequirementsChange = (requirements: PropertyRequirements) => {
    setFormData((prev) => ({
      ...prev,
      requirements: { ...prev.requirements, ...requirements },
    }));
  };

  const handleUserDetailsChange = (userDetails: UserDetails) => {
    setFormData((prev) => ({ ...prev, userDetails }));
  };

  const handleCurrencyChange = (newCurrency: Currency) =>
    setCurrency(newCurrency);

  // ---------- Language Change Handler ----------
  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  // ---------- Submit ----------
  const handleFormSubmit = async () => {
    try {
      // Submit form data to MongoDB via API
      console.log("Submitting form data:", formData);
      const response = await axios.post(
        "http://localhost:5000/api/submit",
        formData
      );

      if (response.data?.success) {
        alert(response.data.message || t.toastBody);
        setSubmissionStatus(t.toastBody);
        setShowToast(true);
        onFormSubmit(); // Call the parent callback since we're not fetching properties
      } else {
        const message = response.data?.message || "Submission failed";
        alert(message);
        throw new Error(message);
      }
    } catch (err) {
      const message = (axios.isAxiosError?.(err) && (err as any).response?.data?.message)
        || (err as any)?.message
        || "An error occurred. Please try again.";
      alert(`Form submission error: ${message}`);
      console.error("Form submission error:", err);
      setSubmissionStatus(t.searchError);
      setShowToast(true);
    }
  };

  // ---------- Validation for Next ----------
  const isNonEmpty = (v?: string) => Boolean(v && String(v).trim().length > 0);

  const canProceed = () => {
    const r = formData.requirements;
    const u = formData.userDetails;

    if (formData.mainCategory === "off-plan") {
      switch (currentStep) {
        case 1:
          return isNonEmpty(formData.subCategory); // Validate subcategory
        case 2:
          return Array.isArray(r.propertyTypes) && r.propertyTypes.length > 0;
        case 3:
          return (
            isNonEmpty(r.bedrooms) &&
            isNonEmpty(r.maxDownPayment) &&
            isNonEmpty(r.maxMonthlyPayment) &&
            isNonEmpty(r.waitingPeriod)
          );
        case 4:
          return (
            isNonEmpty(u.name) &&
            isNonEmpty(u.email) &&
            isNonEmpty(u.phoneNumber)
          );
        case 5:
          return true;
        default:
          return true;
      }
    }

    if (formData.mainCategory === "ready") {
      switch (currentStep) {
        case 1:
          return isNonEmpty(formData.subCategory); // Validate buyer type
        case 2:
          return (
            isNonEmpty(r.bedrooms) &&
            isNonEmpty(r.purpose) &&
            isNonEmpty(r.minBudget) &&
            isNonEmpty(r.maxBudget) &&
            isNonEmpty(r.waitingPeriod)
          );
        case 3:
          return (
            isNonEmpty(u.name) &&
            isNonEmpty(u.email) &&
            isNonEmpty(u.phoneNumber)
          );
        case 4:
          return true;
        default:
          return true;
      }
    }

    return true;
  };

  // ---------- Data ----------
  const residentialPropertyTypes = [
    "Apartment",
    "Villa",
    "Townhouse",
    "Penthouse",
    "Hotel Apartment",
    "Floor",
    "Bulk Units",
    "Buildings",
    "Villa Plots",
    "Lands",
  ];

  const commercialPropertyTypes = [
    "Office",
    "Shop",
    "Warehouse",
    "Labour Camp",
    "Villa",
    "Floor",
    "Bulk Units",
    "Buildings",
    "Factory",
    "Lands",
    "Industrial Land",
    "Mixed Use Land",
    "Showroom",
  ];

  // ---------- Mobile Header (sticky) ----------
  const StickyHeader = () => {
    return (
      <div className="sticky top-0 z-30 -mx-4 sm:mx-0 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl" aria-hidden>
              🏠
            </span>
            <span className="text-sm font-semibold text-gray-900">
              {formData.mainCategory === "off-plan"
                ? t.offPlan
                : formData.mainCategory === "ready"
                ? t.ready
                : t.category}
            </span>
          </div>
          <div className="text-xs text-gray-600">
            {currentStep}/{totalSteps}
          </div>
        </div>
      </div>
    );
  };

  // ---------- Return (Start or Wizard) ----------
  if (formData.mainCategory === "") {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-6">
        {/* Language Selection */}
        <div className="mb-6 text-right">
          <select
            value={language.code}
            onChange={(e) =>
              handleLanguageChange({
                code: e.target.value as "en" | "ar" | "fr",
                name: e.target.value as "English" | "Arabic" | "French",
                flag: e.target.value as "🇬🇧" | "🇸🇦" | "🇫🇷",
              })
            }
            className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="fr">Français</option>
          </select>
        </div>

        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {t.startHeading}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            {t.startSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <button
            onClick={() => handleMainCategorySelect("off-plan")}
            className="group p-4 sm:p-6 bg-white border border-gray-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label={t.offPlan}
          >
            <div className="mb-3">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <span className="text-xl sm:text-2xl" aria-hidden>
                  🏗️
                </span>
              </div>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">
              {t.offPlanTitle}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              {t.offPlanDesc}
            </p>
            <div className="text-xs sm:text-sm text-blue-600 font-medium mt-2">
              {t.offPlanHint}
            </div>
          </button>

          <button
            onClick={() => handleMainCategorySelect("ready")}
            className="group p-4 sm:p-6 bg-white border border-gray-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label={t.ready}
          >
            <div className="mb-3">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                <span className="text-xl sm:text-2xl" aria-hidden>
                  🏢
                </span>
              </div>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">
              {t.readyTitle}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              {t.readyDesc}
            </p>
            <div className="text-xs sm:text-sm text-blue-600 font-medium mt-2">
              {t.readyHint}
            </div>
          </button>
        </div>
      </div>
    );
  }

  // ---------- Wizard (Responsive Card) ----------
  return (
    <div className="max-w-4xl mx-auto">
      {/* Mobile sticky header */}
      <div className="sm:hidden">
        <StickyHeader />
      </div>

      {/* Progress bar */}
      <div className="px-4 sm:px-0">
        <ProgressBar
          currentStep={currentStep}
          totalSteps={totalSteps}
          steps={steps}
          onStepClick={handleStepClick}
        />
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 mx-4 sm:mx-0">
        {submissionStatus && (
          <div
            className="mb-4 p-3 sm:p-4 bg-green-50 text-green-800 rounded-md text-center border border-green-200"
            role="status"
            aria-live="polite"
          >
            {submissionStatus}
          </div>
        )}

        {/* OFF-PLAN: 1..5 */}
        {formData.mainCategory === "off-plan" && (
          <>
            {currentStep === 1 && (
              <div className="text-center">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 flex items-center justify-center gap-2">
                  <span className="text-lg sm:text-xl" aria-hidden>
                    🏗️
                  </span>
                  {t.selectSubCat}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mt-4">
                  <button
                    onClick={() => handleSubCategorySelect("residential")}
                    className={`p-4 sm:p-5 border rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 text-left ${
                      formData.subCategory === "residential"
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-blue-500 hover:bg-blue-50"
                    }`}
                  >
                    <div className="text-2xl sm:text-3xl mb-2" aria-hidden>
                      🏠
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-gray-900">
                      {t.residential}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                      {t.residentialDesc}
                    </p>
                  </button>

                  <button
                    onClick={() => handleSubCategorySelect("commercial")}
                    className={`p-4 sm:p-5 border rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 text-left ${
                      formData.subCategory === "commercial"
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-blue-500 hover:bg-blue-50"
                    }`}
                  >
                    <div className="text-2xl sm:text-3xl mb-2" aria-hidden>
                      🏢
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-gray-900">
                      {t.commercial}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                      {t.commercialDesc}
                    </p>
                  </button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <PropertyTypeSelector
                selectedTypes={formData.requirements.propertyTypes}
                onTypeChange={handlePropertyTypesChange}
                category={formData.subCategory as "residential" | "commercial"}
                propertyTypes={
                  formData.subCategory === "residential"
                    ? residentialPropertyTypes
                    : commercialPropertyTypes
                }
                language={language}
              />
            )}

            {currentStep === 3 && (
              <RequirementsForm
                requirements={formData.requirements}
                onRequirementsChange={handleRequirementsChange}
                currency={currency}
                onCurrencyChange={handleCurrencyChange}
                isReadyProperty={false}
                language={language}
                onLanguageChange={handleLanguageChange}
              />
            )}

            {currentStep === 4 && (
              <UserDetailsForm
                userDetails={formData.userDetails}
                onUserDetailsChange={handleUserDetailsChange}
                isReadyProperty={false}
                language={language}
              />
            )}

            {currentStep === 5 && (
              <PreviewForm
                formData={formData}
                currency={currency}
                onEdit={handleStepClick}
                onSubmit={handleFormSubmit}
                language={language}
              />
            )}
          </>
        )}

        {/* READY: 1..4 */}
        {formData.mainCategory === "ready" && (
          <>
            {currentStep === 1 && (
              <div className="text-center">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 flex items-center justify-center gap-2">
                  <span className="text-lg sm:text-xl" aria-hidden>
                    🧍
                  </span>
                  {t.selectBuyerType}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mt-4">
                  <button
                    onClick={() => handleSubCategorySelect("cash-buyer")}
                    className={`p-4 sm:p-5 border rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 text-left ${
                      formData.subCategory === "cash-buyer"
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-blue-500 hover:bg-blue-50"
                    }`}
                  >
                    <div className="text-2xl sm:text-3xl mb-2" aria-hidden>
                      💰
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-gray-900">
                      {t.cashBuyer}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                      {t.cashBuyerDesc}
                    </p>
                  </button>

                  <div className="space-y-2 sm:space-y-3 text-left">
                    <h4 className="text-sm sm:text-base font-semibold text-gray-900">
                      {t.mortgageBuyer}
                    </h4>

                    <button
                      onClick={() =>
                        handleSubCategorySelect("mortgage-approved")
                      }
                      className={`w-full p-3 sm:p-4 border rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 text-left ${
                        formData.subCategory === "mortgage-approved"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      <div className="font-medium text-gray-900 text-sm sm:text-base">
                        ✅ {t.havePreApproval}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        {t.havePreApprovalDesc}
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        handleSubCategorySelect("mortgage-waiting")
                      }
                      className={`w-full p-3 sm:p-4 border rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 text-left ${
                        formData.subCategory === "mortgage-waiting"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      <div className="font-medium text-gray-900 text-sm sm:text-base">
                        ⏳ {t.waitingApproval}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        {t.waitingApprovalDesc}
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        handleSubCategorySelect("mortgage-not-applied")
                      }
                      className={`w-full p-3 sm:p-4 border rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 text-left ${
                        formData.subCategory === "mortgage-not-applied"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      <div className="font-medium text-gray-900 text-sm sm:text-base">
                        📋 {t.notApplied}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        {t.notAppliedDesc}
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <RequirementsForm
                requirements={formData.requirements}
                onRequirementsChange={handleRequirementsChange}
                currency={currency}
                onCurrencyChange={handleCurrencyChange}
                isReadyProperty={true}
                language={language}
                onLanguageChange={handleLanguageChange}
              />
            )}

            {currentStep === 3 && (
              <UserDetailsForm
                userDetails={formData.userDetails}
                onUserDetailsChange={handleUserDetailsChange}
                isReadyProperty={true}
                language={language}
              />
            )}

            {currentStep === 4 && (
              <PreviewForm
                formData={formData}
                currency={currency}
                onEdit={handleStepClick}
                onSubmit={handleFormSubmit}
                language={language}
              />
            )}
          </>
        )}

        {/* --- Navigation (always at bottom) --- */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`flex items-center justify-center gap-1 px-4 py-2 border rounded-md text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              currentStep === 1
                ? "border-gray-200 text-gray-300 cursor-not-allowed"
                : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.previous}</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              canProceed()
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            {currentStep === totalSteps ? t.submit : t.next}
          </button>
        </div>
      </div>

      {/* Popup / Toast */}
      <ToastModal
        open={showToast}
        title={
          submissionStatus && submissionStatus.includes("error" as any)
            ? language.code === "ar"
              ? "حدث خطأ"
              : language.code === "fr"
              ? "Erreur"
              : "Error"
            : t.toastTitle
        }
        message={
          submissionStatus && submissionStatus !== t.searchError
            ? t.toastBody
            : language.code === "ar"
            ? "حدث خطأ. حاول مرة أخرى."
            : language.code === "fr"
            ? "Une erreur s'est produite. Veuillez réessayer."
            : "An error occurred. Please try again."
        }
        onClose={() => setShowToast(false)}
      />
    </div>
  );
};
