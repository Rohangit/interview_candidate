import React from 'react';
import { BellIcon, UserIcon } from 'lucide-react';
const Header = () => {
  return <header className="bg-white shadow-sm z-10">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-semibold text-gray-800">
              Job Applicant Portal
            </h1>
          </div>
          <div className="flex items-center">
            <button className="p-2 rounded-full text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <BellIcon size={20} />
            </button>
            <div className="ml-3 relative">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                  <UserIcon size={18} />
                </div>
                <span className="ml-2 text-sm font-medium text-gray-700">
                  John Doe
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>;
};
export default Header;