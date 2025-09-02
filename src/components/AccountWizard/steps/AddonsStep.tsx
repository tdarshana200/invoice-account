import React from 'react';
import { Plus, Trash2, Wind, Sparkles, Wrench } from 'lucide-react';
import { AccountFormData } from '../AccountWizard';

interface AddonsStepProps {
  formData: AccountFormData;
  updateFormData: (updates: Partial<AccountFormData>) => void;
}

const AddonsStep: React.FC<AddonsStepProps> = ({ formData, updateFormData }) => {
  const availableServices = [
    { 
      service: 'AC Service', 
      cycles: ['monthly', 'quarterly', 'annually'],
      icon: Wind,
      color: 'blue'
    },
    { 
      service: 'Cleaning Service', 
      cycles: ['weekly', 'bi-weekly', 'monthly'],
      icon: Sparkles,
      color: 'purple'
    },
    { 
      service: 'Maintenance Service', 
      cycles: ['as-needed', 'monthly', 'quarterly'],
      icon: Wrench,
      color: 'green'
    },
  ];

  const addService = (service: string) => {
    const newAddon = {
      service,
      cycle: 'monthly',
      amount: 0
    };
    updateFormData({ 
      addons: [...formData.addons, newAddon]
    });
  };

  const removeService = (index: number) => {
    const updatedAddons = formData.addons.filter((_, i) => i !== index);
    updateFormData({ addons: updatedAddons });
  };

  const updateService = (index: number, field: string, value: any) => {
    const updatedAddons = formData.addons.map((addon, i) => 
      i === index ? { ...addon, [field]: value } : addon
    );
    updateFormData({ addons: updatedAddons });
  };

  const getServiceIcon = (serviceName: string) => {
    const service = availableServices.find(s => s.service === serviceName);
    return service ? service.icon : Wrench;
  };

  const getServiceColor = (serviceName: string) => {
    const service = availableServices.find(s => s.service === serviceName);
    return service?.color || 'gray';
  };

  return (
    <div className="space-y-8">
      {/* Available Services */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Services</h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          {availableServices.map(service => {
            const IconComponent = service.icon;
            const isAdded = formData.addons.some(addon => addon.service === service.service);
            
            return (
              <button
                key={service.service}
                onClick={() => !isAdded && addService(service.service)}
                disabled={isAdded}
                className={`p-4 border-2 rounded-lg transition-all duration-200 text-left ${
                  isAdded 
                    ? 'border-gray-300 bg-gray-100 cursor-not-allowed opacity-50'
                    : `border-${service.color}-200 hover:border-${service.color}-400 hover:bg-${service.color}-50`
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 bg-${service.color}-100 rounded-lg`}>
                    <IconComponent className={`w-5 h-5 text-${service.color}-600`} />
                  </div>
                  <span className="font-semibold">{service.service}</span>
                </div>
                <div className="text-sm text-gray-600">
                  Available cycles: {service.cycles.join(', ')}
                </div>
                {isAdded && (
                  <div className="mt-2 text-xs text-green-600 font-medium">✓ Added</div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Services */}
      {formData.addons.length > 0 && (
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Selected Services</h3>
          
          <div className="space-y-4">
            {formData.addons.map((addon, index) => {
              const IconComponent = getServiceIcon(addon.service);
              const color = getServiceColor(addon.service);
              const service = availableServices.find(s => s.service === addon.service);
              
              return (
                <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 bg-${color}-100 rounded-lg`}>
                      <IconComponent className={`w-5 h-5 text-${color}-600`} />
                    </div>
                    
                    <div className="flex-1 grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Service
                        </label>
                        <input
                          type="text"
                          value={addon.service}
                          readOnly
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-gray-700"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Billing Cycle
                        </label>
                        <select
                          value={addon.cycle}
                          onChange={(e) => updateService(index, 'cycle', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        >
                          {service?.cycles.map(cycle => (
                            <option key={cycle} value={cycle}>{cycle}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Amount (Optional)
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500">$</span>
                          </div>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={addon.amount || ''}
                            onChange={(e) => updateService(index, 'amount', parseFloat(e.target.value) || 0)}
                            placeholder="0.00"
                            className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeService(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Custom Service */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Custom Service</h3>
        
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Enter custom service name..."
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                const target = e.target as HTMLInputElement;
                if (target.value.trim()) {
                  addService(target.value.trim());
                  target.value = '';
                }
              }
            }}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <button
            onClick={(e) => {
              const input = e.currentTarget.previousElementSibling as HTMLInputElement;
              if (input.value.trim()) {
                addService(input.value.trim());
                input.value = '';
              }
            }}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-200"
          >
            <Plus size={20} />
            Add Service
          </button>
        </div>
      </div>

      {/* Summary */}
      {formData.addons.length > 0 && (
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-3">Services Summary</h4>
          <div className="text-sm space-y-1">
            {formData.addons.map((addon, index) => (
              <div key={index} className="flex justify-between">
                <span className="text-blue-700">{addon.service} ({addon.cycle})</span>
                {addon.amount && addon.amount > 0 && (
                  <span className="font-semibold text-blue-900">${addon.amount}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AddonsStep;