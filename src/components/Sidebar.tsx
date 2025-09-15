import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboardIcon, FileTextIcon, VideoIcon, BriefcaseIcon, BarChart3Icon, SettingsIcon, LogOutIcon } from 'lucide-react';
const Sidebar = () => {
  const menuItems = [{
    path: '/dashboard',
    name: 'Dashboard',
    icon: <LayoutDashboardIcon size={20} />
  }, {
    path: '/cv',
    name: 'CV',
    icon: <FileTextIcon size={20} />
  }, {
    path: '/practice',
    name: 'Practice',
    icon: <VideoIcon size={20} />
  }, {
    path: '/job-applications',
    name: 'Job Applications',
    icon: <BriefcaseIcon size={20} />
  }, {
    path: '/reports',
    name: 'Reports',
    icon: <BarChart3Icon size={20} />
  }, {
    path: '/settings',
    name: 'Settings',
    icon: <SettingsIcon size={20} />
  }];
  return <div className="bg-cyan-700 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform -translate-x-full md:relative md:translate-x-0 transition duration-200 ease-in-out">
      <div className="flex items-center justify-center">
            <img 
              src="logo.png" 
              alt="Local Example" 
              className="w-40 h-40 rounded-xl shadow-lg mb-6"
            />
      </div>
      <nav>
        {menuItems.map((item, index) => <NavLink key={index} to={item.path} className={({
        isActive
      }) => `flex items-center py-2 px-4 rounded-lg transition-colors ${isActive ? 'bg-cyan-900 text-white' : 'text-indigo-100 hover:bg-cyan-800'}`}>
            <span className="mr-3">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>)}
      </nav>
      <div className="px-4 mt-auto">
        <button className="flex items-center py-2 px-4 rounded-lg text-indigo-100 hover:bg-cyan-800 w-full">
          <LogOutIcon size={20} className="mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </div>;
};
export default Sidebar;