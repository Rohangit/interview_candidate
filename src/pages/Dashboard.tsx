import React from 'react';
import ProfileCompleteness from '../components/dashboard/ProfileCompleteness';
import SkillsChart from '../components/dashboard/SkillsChart';
import LanguageChart from '../components/dashboard/LanguageChart';
import InterviewChart from '../components/dashboard/InterviewChart';
import UpcomingInterviews from '../components/dashboard/UpcomingInterviews';
import Notifications from '../components/dashboard/Notifications';
const Dashboard = () => {
  return <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
      <ProfileCompleteness />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SkillsChart />
        <LanguageChart />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InterviewChart />
        <div className="grid grid-cols-1 gap-6">
          <UpcomingInterviews />
          <Notifications />
        </div>
      </div>
    </div>;
};
export default Dashboard;