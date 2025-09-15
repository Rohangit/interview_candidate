import React from 'react';
import { CheckCircleIcon, AlertCircleIcon } from 'lucide-react';
const ProfileCompleteness = () => {
  // Mock data
  const profileData = {
    completionPercentage: 65,
    sections: [{
      name: 'Personal Information',
      completed: true
    }, {
      name: 'Education',
      completed: true
    }, {
      name: 'Professional Skills',
      completed: false
    }, {
      name: 'Language Proficiency',
      completed: false
    }]
  };
  return <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">
        Profile Completeness
      </h2>
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">
            {profileData.completionPercentage}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className="bg-indigo-600 h-2.5 rounded-full" style={{
          width: `${profileData.completionPercentage}%`
        }}></div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profileData.sections.map((section, index) => <div key={index} className="flex items-center">
            {section.completed ? <CheckCircleIcon size={20} className="text-green-500 mr-2" /> : <AlertCircleIcon size={20} className="text-amber-500 mr-2" />}
            <span className={section.completed ? 'text-green-700' : 'text-amber-700'}>
              {section.name} {section.completed ? '(Completed)' : '(Pending)'}
            </span>
          </div>)}
      </div>
    </div>;
};
export default ProfileCompleteness;