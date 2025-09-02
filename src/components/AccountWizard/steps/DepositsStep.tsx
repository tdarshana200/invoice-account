import React from 'react';
import { Shield, Key, CreditCard, FileText } from 'lucide-react';
import { AccountFormData } from '../AccountWizard';

interface DepositsStepProps {
  formData: AccountFormData;
  updateFormData: (updates: Partial<AccountFormData>) => void;
}

const DepositsStep: React.FC<DepositsStepProps> = ({ formData, updateFormData }) => {
  const depositTypes = [
    { 
      value: 'security', 
      label: 'Security Deposit', 
      description: 'Refundable security deposit',
      icon: Shield
    },
    { 
      value: 'key_money', 
      label: 'Key Money', 
      description: 'Non-refundable key money',
      icon: Key
    },
    { 
      value: 'advance', 
      label: 'Advance Payment', 
      description: 'Advance rent payment',
      icon: CreditCard
    },
    { 
      value: 'other', 
      label: 'Other', 
      description: 'Other type of deposit',
      icon: FileText
    },
  ];

  return (
    <div className="space-y-8">
      {/* Deposit Amount */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-green-100 rounded-lg">
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Deposit Configuration</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Deposit Amount
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 text-lg">$</span>
              </div>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.depositAmount || ''}
                onChange={(e) => updateFormData({ depositAmount: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
          
          <div className="flex items-center justify-center p-6 bg-white rounded-lg border border-gray-200">
            <div className="text-center">
              <div className="text-sm text-gray-600">Suggested Amount</div>
              <div className="text-lg font-semibold text-gray-900">
                ${(formData.rentAmount * 1.5).toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">1.5x monthly rent</div>
            </div>
          </div>
        </div>
      </div>

      {/* Deposit Type */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Shield className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Deposit Type</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {depositTypes.map(type => {
            const IconComponent = type.icon;
            return (
              <label
                key={type.value}
                className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200 ${
                  formData.depositType === type.value
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="depositType"
                  value={type.value}
                  checked={formData.depositType === type.value}
                  onChange={(e) => updateFormData({ depositType: e.target.value as any })}
                  className="sr-only"
                />
                <div className="flex items-start gap-3">
                  <IconComponent className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">{type.label}</div>
                    <div className="text-sm text-gray-600">{type.description}</div>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Hold Rules */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-amber-100 rounded-lg">
            <FileText className="w-5 h-5 text-amber-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Hold Rules & Conditions</h3>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Special Hold Rules or Conditions
          </label>
          <textarea
            value={formData.holdRules}
            onChange={(e) => updateFormData({ holdRules: e.target.value })}
            placeholder="Enter any special conditions for holding or releasing the deposit..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Summary */}
      {formData.depositAmount > 0 && (
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <h4 className="font-semibold text-green-900 mb-3">Deposit Summary</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-green-600 font-medium">Amount:</span>
              <div className="text-lg font-bold text-green-900">${formData.depositAmount.toLocaleString()}</div>
            </div>
            <div>
              <span className="text-green-600 font-medium">Type:</span>
              <div className="text-lg font-bold text-green-900 capitalize">{formData.depositType.replace('_', ' ')}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepositsStep;