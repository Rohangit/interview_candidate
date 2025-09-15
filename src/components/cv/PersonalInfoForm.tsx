import React, { useState } from 'react';
import { SaveIcon } from 'lucide-react';
const PersonalInfoForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    birthday: '',
    nic: '',
    passport: '',
    address: '',
    email: '',
    mobile: ''
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Personal Info:', formData);
  };
  return <form onSubmit={handleSubmit}>
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input type="text" name="fullName" id="fullName" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={formData.fullName} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="birthday" className="block text-sm font-medium text-gray-700">
              Birthday
            </label>
            <input type="date" name="birthday" id="birthday" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={formData.birthday} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="nic" className="block text-sm font-medium text-gray-700">
              NIC
            </label>
            <input type="text" name="nic" id="nic" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={formData.nic} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="passport" className="block text-sm font-medium text-gray-700">
              Passport
            </label>
            <input type="text" name="passport" id="passport" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={formData.passport} onChange={handleChange} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <textarea name="address" id="address" rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={formData.address} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input type="email" name="email" id="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={formData.email} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">
              Mobile Number
            </label>
            <input type="tel" name="mobile" id="mobile" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={formData.mobile} onChange={handleChange} required />
          </div>
        </div>
        <div className="flex justify-end">
          <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <SaveIcon size={18} className="mr-2" />
            Save Information
          </button>
        </div>
      </div>
    </form>;
};
export default PersonalInfoForm;