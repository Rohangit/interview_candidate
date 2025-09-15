import React from 'react';
import { ArrowLeftIcon, CalendarIcon, ClockIcon, CheckIcon, XIcon } from 'lucide-react';
interface ApplicationDetailsProps {
  applicationId: number;
  onBack: () => void;
}
const ApplicationDetails: React.FC<ApplicationDetailsProps> = ({
  applicationId,
  onBack
}) => {
  // Mock data - in a real app, you would fetch this based on the applicationId
  const application = {
    id: applicationId,
    company: 'Tech Solutions Inc.',
    position: 'Senior Full Stack Developer',
    country: 'United States',
    appliedDate: '2023-06-15',
    status: 'Interview',
    description: 'Tech Solutions Inc. is looking for a Senior Full Stack Developer to join our growing team. This role involves working on our core products and collaborating with cross-functional teams.',
    interviews: [{
      id: 1,
      type: 'Practical Interview',
      description: 'Complete a coding challenge related to our tech stack.',
      dateTime: '2023-07-20 10:00 AM',
      status: 'Scheduled'
    }, {
      id: 2,
      type: 'Assignment',
      description: 'Create a small application using React and Node.js.',
      dateTime: '2023-07-15 11:59 PM',
      status: 'Completed'
    }, {
      id: 3,
      type: 'Zoom Interview with CEO',
      description: 'Final interview with the CEO to discuss company vision and your role.',
      dateTime: '2023-07-25 2:30 PM',
      status: 'Pending'
    }]
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckIcon size={16} className="text-green-500" />;
      case 'Scheduled':
        return <CalendarIcon size={16} className="text-blue-500" />;
      case 'Pending':
        return <ClockIcon size={16} className="text-amber-500" />;
      default:
        return <XIcon size={16} className="text-red-500" />;
    }
  };
  return <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Application Details
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Details and status of your job application.
          </p>
        </div>
        <button onClick={onBack} className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          <ArrowLeftIcon size={16} className="mr-1" />
          Back to List
        </button>
      </div>
      <div className="border-t border-gray-200">
        <dl>
          <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Company</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {application.company}
            </dd>
          </div>
          <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Position</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {application.position}
            </dd>
          </div>
          <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Country</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {application.country}
            </dd>
          </div>
          <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Applied Date</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {application.appliedDate}
            </dd>
          </div>
          <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Status</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                {application.status}
              </span>
            </dd>
          </div>
          <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-500">Description</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {application.description}
            </dd>
          </div>
        </dl>
      </div>
      {/* Interview Details */}
      <div className="px-4 py-5 sm:px-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">
          Interview Details
        </h3>
      </div>
      <div className="border-t border-gray-200">
        {application.interviews.map(interview => <div key={interview.id} className="bg-white px-4 py-5 sm:px-6 border-b">
            <div className="flex items-center mb-2">
              {getStatusIcon(interview.status)}
              <span className={`ml-2 font-medium ${interview.status === 'Completed' ? 'text-green-700' : interview.status === 'Scheduled' ? 'text-blue-700' : interview.status === 'Pending' ? 'text-amber-700' : 'text-red-700'}`}>
                {interview.type}
              </span>
              <span className="ml-2 text-sm text-gray-500">
                ({interview.status})
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              {interview.description}
            </p>
            <div className="text-sm text-gray-500 flex items-center">
              <CalendarIcon size={14} className="mr-1" />
              <span>{interview.dateTime}</span>
            </div>
          </div>)}
      </div>
    </div>;
};
export default ApplicationDetails;