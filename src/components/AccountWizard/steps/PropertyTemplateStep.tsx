import React from 'react';
import { Building, FileText, DollarSign } from 'lucide-react';
import { AccountFormData } from '../AccountWizard';

interface PropertyTemplateStepProps {
  formData: AccountFormData;
  updateFormData: (updates: Partial<AccountFormData>) => void;
}

const PropertyTemplateStep: React.FC<PropertyTemplateStepProps> = ({ formData, updateFormData }) => {
  const propertyTypes = [
    { 
      value: 'residential', 
      label: 'Residential', 
      description: 'Apartments, houses, condos',
      icon: '🏠'
    },
    { 
      value: 'office', 
      label: 'Office', 
      description: 'Commercial office spaces',
      icon: '🏢'
    },
    { 
      value: 'retail', 
      label: 'Retail', 
      description: 'Shops, restaurants, stores',
      icon: '🏪'
    },
    { 
      value: 'warehouse', 
      label: 'Warehouse', 
      description: 'Storage and industrial spaces',
      icon: '🏭'
    },
  ];

  const chargesCatalogs = [
    { id: '1', name: 'Standard Residential Charges', description: 'Basic utilities and maintenance' },
    { id: '2', name: 'Premium Residential Charges', description: 'Full-service package' },
    { id: '3', name: 'Commercial Office Charges', description: 'Business-grade services' },
    { id: '4', name: 'Retail Space Charges', description: 'Customer-facing property services' },
  ];

  const surchargeRules = [
    { id: '1', name: 'Standard Surcharge', description: 'Basic late fees and penalties' },
    { id: '2', name: 'Lenient Surcharge', description: 'Reduced penalties for good customers' },
    { id: '3', name: 'Strict Surcharge', description: 'Enhanced penalties and fees' },
  ];

  return (
    <div className="space-y-8">
      {/* Property Type Selection */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <Building className="w-5 h-5 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Property Type</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {propertyTypes.map(type => (
            <label
              key={type.value}
              className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200 ${
                formData.propertyType === type.value
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <input
                type="radio"
                name="propertyType"
                value={type.value}
                checked={formData.propertyType === type.value}
                onChange={(e) => updateFormData({ propertyType: e.target.value as any })}
                className="sr-only"
              />
              <div className="text-center">
                <div className="text-3xl mb-2">{type.icon}</div>
                <div className="font-semibold text-gray-900">{type.label}</div>
                <div className="text-sm text-gray-600">{type.description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Charges Catalog */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-green-100 rounded-lg">
            <FileText className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Charges Catalog</h3>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Charges Catalog <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.chargesCatalogId}
            onChange={(e) => updateFormData({ chargesCatalogId: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Choose charges catalog...</option>
            {chargesCatalogs.map(catalog => (
              <option key={catalog.id} value={catalog.id}>
                {catalog.name} - {catalog.description}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Surcharge Rules */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-amber-100 rounded-lg">
            <DollarSign className="w-5 h-5 text-amber-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Surcharge Rules</h3>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Surcharge Rule
          </label>
          <select
            value={formData.surchargeRuleId}
            onChange={(e) => updateFormData({ surchargeRuleId: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Select surcharge rule...</option>
            {surchargeRules.map(rule => (
              <option key={rule.id} value={rule.id}>
                {rule.name} - {rule.description}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default PropertyTemplateStep;