import React from 'react';

interface Props {
  currentStep: number;
  totalSteps: number;
  steps: string[];
  onStepClick: (step: number) => void;
}

export const ProgressBar: React.FC<Props> = ({ currentStep, totalSteps, steps, onStepClick }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center">
        {steps.map((_, index) => {
          const stepNumber = index + 1;
          return (
            <div key={stepNumber} className="flex-1 text-center">
              <button
                onClick={() => onStepClick(stepNumber)}
                disabled={currentStep < stepNumber}
                className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 text-sm ${
                  currentStep >= stepNumber
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed opacity-50'
                }`}
                aria-label={`Step ${stepNumber}: ${steps[index]} ${currentStep >= stepNumber ? 'active' : 'disabled'}`}
              >
                {stepNumber}
              </button>
              <span className="text-xs text-gray-600">{steps[index]}</span>
            </div>
          );
        })}
      </div>
      <div className="relative h-1 bg-gray-200 rounded-full mt-2">
        <div
          className="absolute h-1 bg-blue-600 rounded-full transition-all duration-300"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />
      </div>
    </div>
  );
};
