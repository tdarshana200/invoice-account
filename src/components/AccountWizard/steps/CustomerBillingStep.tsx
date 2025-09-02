import React from 'react';
import { User, CreditCard, Mail } from 'lucide-react';
import { AccountFormData } from '../AccountWizard';

interface CustomerBillingStepProps {
  formData: AccountFormData;
  updateFormData: (updates: Partial<AccountFormData>) => void;
}

const CustomerBillingStep: React.FC<CustomerBillingStepProps> = ({ formData, updateFormData }) => {
  const customers = [
    { id: '1', name: 'John Smith', email: 'john.smith@email.com' },
    { id: '2', name: 'Sarah Johnson', email: 'sarah.johnson@email.com' },
    { id: '3', name: 'Michael Brown', email: 'michael.brown@email.com' },
  ];

  const billingProfiles = [
    { id: '1', name: 'Standard Billing', description: 'Monthly billing with 30-day terms' },
    { id: '2', name: 'Quarterly Billing', description: 'Quarterly billing with 45-day terms' },
    { id: '3', name: 'Premium Billing', description: 'Custom billing terms' },
  ];

  return (
    <div className="space-y-8">
      {/* Customer Selection */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <User className="w-5 h-5 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Customer Selection</h3>
        </div>
        
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Customer <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.customerId}
              onChange={(e) => updateFormData({ customerId: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Choose a customer...</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name} - {customer.email}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Billing Profile */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-purple-100 rounded-lg">
            <CreditCard className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Billing Profile</h3>
        </div>
        
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Billing Profile <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.billingProfileId}
              onChange={(e) => updateFormData({ billingProfileId: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Select billing profile...</option>
              {billingProfiles.map(profile => (
                <option key={profile.id} value={profile.id}>
                  {profile.name} - {profile.description}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Email Settings */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Mail className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Email Settings</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Default CC
            </label>
            <input
              type="email"
              value={formData.defaultCC}
              onChange={(e) => updateFormData({ defaultCC: e.target.value })}
              placeholder="cc@company.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Default BCC
            </label>
            <input
              type="email"
              value={formData.defaultBCC}
              onChange={(e) => updateFormData({ defaultBCC: e.target.value })}
              placeholder="bcc@company.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerBillingStep;