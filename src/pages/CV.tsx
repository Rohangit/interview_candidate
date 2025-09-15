import React, { useState } from 'react';
import PersonalInfoForm from '../components/cv/PersonalInfoForm';
import EducationForm from '../components/cv/EducationForm';
import SkillsForm from '../components/cv/SkillsForm';
import LanguageForm from '../components/cv/LanguageForm';
const CV = () => {
  const [activeSection, setActiveSection] = useState('personal');
  return <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">CV Management</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="flex border-b">
          <button className={`px-6 py-3 text-sm font-medium ${activeSection === 'personal' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveSection('personal')}>
            Personal Information
          </button>
          <button className={`px-6 py-3 text-sm font-medium ${activeSection === 'education' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveSection('education')}>
            Education
          </button>
          <button className={`px-6 py-3 text-sm font-medium ${activeSection === 'skills' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveSection('skills')}>
            Professional Skills
          </button>
          <button className={`px-6 py-3 text-sm font-medium ${activeSection === 'languages' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveSection('languages')}>
            Language Proficiency
          </button>
        </div>
        <div className="p-6">
          {activeSection === 'personal' && <PersonalInfoForm />}
          {activeSection === 'education' && <EducationForm />}
          {activeSection === 'skills' && <SkillsForm />}
          {activeSection === 'languages' && <LanguageForm />}
        </div>
      </div>
    </div>;
};
export default CV;