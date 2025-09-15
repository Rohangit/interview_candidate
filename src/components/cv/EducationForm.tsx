import React, { useState } from 'react';
import { PlusIcon, TrashIcon, SaveIcon } from 'lucide-react';
interface Education {
  id: number;
  qualification: string;
  institution: string;
  year: string;
}
const EducationForm = () => {
  const [educations, setEducations] = useState<Education[]>([{
    id: 1,
    qualification: 'G.C.E A/L Science Stream',
    institution: 'Weera Kepitipola Central College',
    year: '2008'
  }, {
    id: 2,
    qualification: 'HND in IT',
    institution: 'Advanced Technological Institute',
    year: '2013'
  }]);
  const [newEducation, setNewEducation] = useState<Omit<Education, 'id'>>({
    qualification: '',
    institution: '',
    year: ''
  });
  const handleAddEducation = () => {
    if (newEducation.qualification && newEducation.institution && newEducation.year) {
      const id = educations.length ? Math.max(...educations.map(e => e.id)) + 1 : 1;
      setEducations([...educations, {
        id,
        ...newEducation
      }]);
      setNewEducation({
        qualification: '',
        institution: '',
        year: ''
      });
    }
  };
  const handleRemoveEducation = (id: number) => {
    setEducations(educations.filter(education => education.id !== id));
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setNewEducation(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSaveAll = () => {
    // Handle saving all education entries
    console.log('Saving education:', educations);
  };
  return <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Education</h3>
      {/* List of educations */}
      {educations.length > 0 && <div className="space-y-4 mb-8">
          <h4 className="text-sm font-medium text-gray-700">Added Education</h4>
          {educations.map(education => <div key={education.id} className="flex items-center justify-between p-4 border rounded-md bg-gray-50">
              <div>
                <div className="font-medium">{education.qualification}</div>
                <div className="text-sm text-gray-600">
                  {education.institution} — {education.year}
                </div>
              </div>
              <button type="button" onClick={() => handleRemoveEducation(education.id)} className="text-red-500 hover:text-red-700">
                <TrashIcon size={18} />
              </button>
            </div>)}
        </div>}
      {/* Add new education form */}
      <div className="border rounded-md p-4 bg-gray-50">
        <h4 className="text-sm font-medium text-gray-700 mb-4">
          Add New Education
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="qualification" className="block text-sm font-medium text-gray-700">
              Qualification
            </label>
            <input type="text" name="qualification" id="qualification" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={newEducation.qualification} onChange={handleChange} placeholder="e.g. Bachelor of Science" />
          </div>
          <div>
            <label htmlFor="institution" className="block text-sm font-medium text-gray-700">
              Institution
            </label>
            <input type="text" name="institution" id="institution" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={newEducation.institution} onChange={handleChange} placeholder="e.g. University of Colombo" />
          </div>
          <div>
            <label htmlFor="year" className="block text-sm font-medium text-gray-700">
              Year
            </label>
            <input type="text" name="year" id="year" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={newEducation.year} onChange={handleChange} placeholder="e.g. 2015" />
          </div>
        </div>
        <div className="mt-4">
          <button type="button" onClick={handleAddEducation} className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <PlusIcon size={16} className="mr-2" />
            Add Education
          </button>
        </div>
      </div>
      <div className="flex justify-end">
        <button type="button" onClick={handleSaveAll} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          <SaveIcon size={18} className="mr-2" />
          Save All
        </button>
      </div>
    </div>;
};
export default EducationForm;