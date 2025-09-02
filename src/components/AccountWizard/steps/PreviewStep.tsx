import React, { useEffect } from 'react';
import { Calendar, DollarSign, User, Building, FileText, Check } from 'lucide-react';
import { AccountFormData } from '../AccountWizard';

interface PreviewStepProps {
  formData: AccountFormData;
  updateFormData: (updates: Partial<AccountFormData>) => void;
}

const PreviewStep: React.FC<PreviewStepProps> = ({ formData, updateFormData }) => {
  // Calculate stub period and next cycle
  useEffect(() => {
    if (formData.moveInDate && formData.anchorDay) {
      const moveInDate = new Date(formData.moveInDate);
      const moveInDay = moveInDate.getDate();
      
      // If moving in mid-month, calculate stub period
      if (moveInDay !== formData.anchorDay) {
        const stubStart = formData.moveInDate;
        const nextMonth = new Date(moveInDate.getFullYear(), moveInDate.getMonth() + 1, formData.anchorDay);
        const stubEnd = new Date(nextMonth.getTime() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        
        updateFormData({
          stubPeriod: { start: stubStart, end: stubEnd },
          nextCycleStart: nextMonth.toISOString().split('T')[0]
        });
      } else {
        updateFormData({
          stubPeriod: null,
          nextCycleStart: formData.moveInDate
        });
      }
    }
  }, [formData.moveInDate, formData.anchorDay, updateFormData]);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateStubAmount = () => {
    if (!formData.stubPeriod) return 0;
    
    const startDate = new Date(formData.stubPeriod.start);
    const endDate = new Date(formData.stubPeriod.end);
    const daysInStub = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const daysInMonth = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0).getDate();
    
    return (formData.rentAmount / daysInMonth) * daysInStub;
  };

  return (
    <div className="space-y-8">
      {/* Account Overview */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border border-indigo-200">
        <h3 className="text-xl font-bold text-indigo-900 mb-4">Account Overview</h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <User className="w-5 h-5 text-indigo-600" />
              <span className="font-semibold text-gray-900">Customer</span>
            </div>
            <div className="text-sm text-gray-600">ID: {formData.customerId || 'Not selected'}</div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <Building className="w-5 h-5 text-purple-600" />
              <span className="font-semibold text-gray-900">Property</span>
            </div>
            <div className="text-sm text-gray-600 capitalize">{formData.propertyType}</div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-gray-900">Monthly Rent</span>
            </div>
            <div className="text-lg font-bold text-green-700">${formData.rentAmount.toLocaleString()}</div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-gray-900">Move-in</span>
            </div>
            <div className="text-sm text-gray-600">{formatDate(formData.moveInDate)}</div>
          </div>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Summary</h3>
        
        <div className="bg-white rounded-lg p-6 space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="font-medium text-gray-700">Monthly Rent</span>
            <span className="font-bold text-gray-900">${formData.rentAmount.toLocaleString()}</span>
          </div>
          
          {formData.depositAmount > 0 && (
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="font-medium text-gray-700">
                {formData.depositType.replace('_', ' ').charAt(0).toUpperCase() + formData.depositType.replace('_', ' ').slice(1)}
              </span>
              <span className="font-bold text-gray-900">${formData.depositAmount.toLocaleString()}</span>
            </div>
          )}
          
          {formData.stubPeriod && (
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="font-medium text-gray-700">
                Stub Period ({formatDate(formData.stubPeriod.start)} - {formatDate(formData.stubPeriod.end)})
              </span>
              <span className="font-bold text-gray-900">${calculateStubAmount().toFixed(2)}</span>
            </div>
          )}
          
          {formData.addons.filter(addon => addon.amount && addon.amount > 0).map((addon, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="font-medium text-gray-700">{addon.service} ({addon.cycle})</span>
              <span className="font-bold text-gray-900">${addon.amount?.toLocaleString()}</span>
            </div>
          ))}
          
          <div className="flex justify-between items-center py-3 bg-indigo-50 px-4 rounded-lg">
            <span className="font-bold text-indigo-900">Total Initial Payment</span>
            <span className="font-bold text-xl text-indigo-900">
              ${(
                formData.depositAmount + 
                (formData.stubPeriod ? calculateStubAmount() : formData.rentAmount) +
                formData.addons.reduce((sum, addon) => sum + (addon.amount || 0), 0)
              ).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Billing Schedule */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Billing Schedule</h3>
        
        <div className="bg-white rounded-lg p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <div className="font-semibold text-blue-900">Next Regular Billing Cycle</div>
                <div className="text-sm text-blue-700">
                  Starts: {formatDate(formData.nextCycleStart)}
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="font-medium text-gray-700">Anchor Day</div>
                <div className="text-xl font-bold text-gray-900">{formData.anchorDay}</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="font-medium text-gray-700">Payment Terms</div>
                <div className="text-xl font-bold text-gray-900">{formData.paymentTerms}</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="font-medium text-gray-700">Billing Frequency</div>
                <div className="text-xl font-bold text-gray-900">Monthly</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Summary */}
      {formData.addons.length > 0 && (
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Services</h3>
          
          <div className="bg-white rounded-lg p-6">
            <div className="space-y-3">
              {formData.addons.map((addon, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-gray-900">{addon.service}</span>
                    <span className="text-sm text-gray-600">({addon.cycle})</span>
                  </div>
                  {addon.amount && addon.amount > 0 && (
                    <span className="font-bold text-gray-900">${addon.amount}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Documents Summary */}
      {formData.attachments.length > 0 && (
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Attached Documents</h3>
          
          <div className="bg-white rounded-lg p-6">
            <div className="grid md:grid-cols-2 gap-3">
              {formData.attachments.map((file, index) => (
                <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                  <FileText className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-900 truncate">{file.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Final Confirmation */}
      <div className="bg-green-50 p-6 rounded-lg border border-green-200">
        <div className="flex items-center gap-3 mb-3">
          <Check className="w-6 h-6 text-green-600" />
          <h4 className="font-semibold text-green-900">Ready to Create Account</h4>
        </div>
        <p className="text-green-700 text-sm">
          Please review all information above. Once you click "Create Account", the account will be set up with the specified configuration.
        </p>
      </div>
    </div>
  );
};

export default PreviewStep;