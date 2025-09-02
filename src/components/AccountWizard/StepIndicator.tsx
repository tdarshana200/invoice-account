import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  id: number;
  title: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  isStepValid: (stepNumber: number) => boolean;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ steps, currentStep, isStepValid }) => {
  const getStepStatus = (stepNumber: number) => {
    if (stepNumber < currentStep) {
      return isStepValid(stepNumber) ? 'completed' : 'error';
    }
    if (stepNumber === currentStep) {
      return 'current';
    }
    return 'upcoming';
  };

  const getStepClasses = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-600 text-white border-green-600';
      case 'current':
        return 'bg-indigo-600 text-white border-indigo-600';
      case 'error':
        return 'bg-red-600 text-white border-red-600';
      default:
        return 'bg-gray-200 text-gray-600 border-gray-300';
    }
  };

  const getConnectorClasses = (index: number) => {
    const nextStatus = getStepStatus(index + 2);
    if (index + 1 < currentStep) {
      return 'bg-green-600';
    }
    return 'bg-gray-300';
  };

  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => {
        const status = getStepStatus(step.id);
        const stepClasses = getStepClasses(status);

        return (
          <div key={step.id} className="flex items-center flex-1">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-semibold transition-all duration-300 ${stepClasses}`}>
                {status === 'completed' ? (
                  <Check size={20} />
                ) : (
                  <span>{step.id}</span>
                )}
              </div>
              <span className={`mt-2 text-sm font-medium ${status === 'current' ? 'text-indigo-600' : 'text-gray-600'}`}>
                {step.title}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className={`flex-1 h-1 mx-4 rounded transition-all duration-300 ${getConnectorClasses(index)}`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;