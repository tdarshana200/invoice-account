import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import StepIndicator from './StepIndicator';
import CustomerBillingStep from './steps/CustomerBillingStep';
import PropertyTemplateStep from './steps/PropertyTemplateStep';
import RentCycleStep from './steps/RentCycleStep';
import DepositsStep from './steps/DepositsStep';
import AddonsStep from './steps/AddonsStep';
import DocsStep from './steps/DocsStep';
import PreviewStep from './steps/PreviewStep';

export interface AccountFormData {
  // Step 1: Customer & Billing
  customerId: string;
  billingProfileId: string;
  defaultCC: string;
  defaultBCC: string;
  
  // Step 2: Property Template
  propertyType: 'residential' | 'office' | 'retail' | 'warehouse';
  chargesCatalogId: string;
  surchargeRuleId: string;
  
  // Step 3: Rent & Cycle
  rentAmount: number;
  anchorDay: number;
  paymentTerms: string;
  
  // Step 4: Deposits
  depositAmount: number;
  depositType: 'security' | 'key_money' | 'advance' | 'other';
  holdRules: string;
  
  // Step 5: Add-ons
  addons: Array<{
    service: string;
    cycle: string;
    amount?: number;
  }>;
  
  // Step 6: Docs & Dates
  moveInDate: string;
  agreementEndDate: string;
  attachments: File[];
  
  // Step 7: Preview
  stubPeriod: {
    start: string;
    end: string;
  } | null;
  nextCycleStart: string;
}

const steps = [
  { id: 1, title: 'Customer & Billing', component: CustomerBillingStep },
  { id: 2, title: 'Property Template', component: PropertyTemplateStep },
  { id: 3, title: 'Rent & Cycle', component: RentCycleStep },
  { id: 4, title: 'Deposits/Key Money', component: DepositsStep },
  { id: 5, title: 'Add-ons & Services', component: AddonsStep },
  { id: 6, title: 'Docs & Dates', component: DocsStep },
  { id: 7, title: 'Preview', component: PreviewStep },
];

const AccountWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<AccountFormData>({
    customerId: '',
    billingProfileId: '',
    defaultCC: '',
    defaultBCC: '',
    propertyType: 'residential',
    chargesCatalogId: '',
    surchargeRuleId: '',
    rentAmount: 0,
    anchorDay: 1,
    paymentTerms: 'Net 30',
    depositAmount: 0,
    depositType: 'security',
    holdRules: '',
    addons: [],
    moveInDate: '',
    agreementEndDate: '',
    attachments: [],
    stubPeriod: null,
    nextCycleStart: '',
  });

  const updateFormData = (updates: Partial<AccountFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepValid = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return !!(formData.customerId && formData.billingProfileId);
      case 2:
        return !!(formData.propertyType && formData.chargesCatalogId);
      case 3:
        return !!(formData.rentAmount > 0 && formData.anchorDay);
      case 4:
        return true; // Deposits are optional
      case 5:
        return true; // Add-ons are optional
      case 6:
        return !!formData.moveInDate;
      case 7:
        return true; // Preview step
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    // Here you would submit to your Laravel backend
    console.log('Submitting account data:', formData);
    alert('Account created successfully!');
  };

  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Account</h1>
          <p className="text-gray-600">Complete the onboarding process to set up your account</p>
        </div>

        {/* Step Indicator */}
        <div className="mb-8">
          <StepIndicator 
            steps={steps} 
            currentStep={currentStep} 
            isStepValid={isStepValid}
          />
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Step {currentStep}: {steps[currentStep - 1].title}
            </h2>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="min-h-[400px]">
            <CurrentStepComponent 
              formData={formData}
              updateFormData={updateFormData}
            />
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronLeft size={20} />
              Previous
            </button>

            {currentStep === steps.length ? (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200"
              >
                <Check size={20} />
                Create Account
              </button>
            ) : (
              <button
                onClick={nextStep}
                disabled={!isStepValid(currentStep)}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                Next
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountWizard;