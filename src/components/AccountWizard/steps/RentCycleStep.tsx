import React from 'react';
import { DollarSign, Calendar, Clock } from 'lucide-react';
import { AccountFormData } from '../AccountWizard';

interface RentCycleStepProps {
  formData: AccountFormData;
  updateFormData: (updates: Partial<AccountFormData>) => void;
}

const RentCycleStep: React.FC<RentCycleStepProps> = ({ formData, updateFormData }) => {
  const paymentTermsOptions = [
    'Net 15',
    'Net 30',
    'Net 45',
    'Due on Receipt',
    '2/10 Net 30',
  ];

  const anchorDayOptions = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <div className="space-y-8">
      {/* Rent Amount */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-green-100 rounded-lg">
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Rent Configuration</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monthly Rent Amount <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 text-lg">$</span>
              </div>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.rentAmount || ''}
                onChange={(e) => updateFormData({ rentAmount: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Terms
            </label>
            <select
              value={formData.paymentTerms}
              onChange={(e) => updateFormData({ paymentTerms: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              {paymentTermsOptions.map(term => (
                <option key={term} value={term}>{term}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Billing Cycle */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Billing Cycle</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Anchor Day <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.anchorDay}
              onChange={(e) => updateFormData({ anchorDay: parseInt(e.target.value) })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              {anchorDayOptions.map(day => (
                <option key={day} value={day}>
                  {day}{day === 1 ? 'st' : day === 2 ? 'nd' : day === 3 ? 'rd' : 'th'} of the month
                </option>
              ))}
            </select>
            <p className="text-sm text-gray-600 mt-1">
              The day of the month when rent is due
            </p>
          </div>

          <div className="flex items-center justify-center p-6 bg-white rounded-lg border border-gray-200">
            <div className="text-center">
              <Clock className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <div className="text-sm text-gray-600">Billing Frequency</div>
              <div className="text-lg font-semibold text-gray-900">Monthly</div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Card */}
      {formData.rentAmount > 0 && (
        <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-200">
          <h4 className="font-semibold text-indigo-900 mb-3">Rent Summary</h4>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-indigo-600 font-medium">Monthly Rent:</span>
              <div className="text-lg font-bold text-indigo-900">${formData.rentAmount.toLocaleString()}</div>
            </div>
            <div>
              <span className="text-indigo-600 font-medium">Due Date:</span>
              <div className="text-lg font-bold text-indigo-900">{formData.anchorDay}{formData.anchorDay === 1 ? 'st' : formData.anchorDay === 2 ? 'nd' : formData.anchorDay === 3 ? 'rd' : 'th'} of each month</div>
            </div>
            <div>
              <span className="text-indigo-600 font-medium">Terms:</span>
              <div className="text-lg font-bold text-indigo-900">{formData.paymentTerms}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RentCycleStep;