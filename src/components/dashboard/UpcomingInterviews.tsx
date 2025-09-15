import React from 'react';
import { CalendarIcon, ClockIcon, BuildingIcon } from 'lucide-react';
const UpcomingInterviews = () => {
  // Mock data
  const interviews = [{
    id: 1,
    company: 'Tech Solutions Inc.',
    position: 'Senior Developer',
    date: '2023-07-15',
    time: '10:00 AM',
    type: 'Technical Interview'
  }, {
    id: 2,
    company: 'Digital Innovations',
    position: 'Full Stack Developer',
    date: '2023-07-18',
    time: '2:30 PM',
    type: 'HR Interview'
  }];
  return <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">
        Upcoming Interviews
      </h2>
      {interviews.length > 0 ? <div className="space-y-4">
          {interviews.map(interview => <div key={interview.id} className="border-l-4 border-indigo-500 pl-4 py-2">
              <div className="font-semibold text-gray-800">
                {interview.position}
              </div>
              <div className="text-gray-600 flex items-center">
                <BuildingIcon size={16} className="mr-1" />
                {interview.company}
              </div>
              <div className="text-gray-500 flex items-center">
                <CalendarIcon size={16} className="mr-1" />
                {interview.date}
                <ClockIcon size={16} className="ml-2 mr-1" />
                {interview.time}
              </div>
              <div className="text-sm text-indigo-600 mt-1">
                {interview.type}
              </div>
            </div>)}
        </div> : <p className="text-gray-500">No upcoming interviews</p>}
    </div>;
};
export default UpcomingInterviews;