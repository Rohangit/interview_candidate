import React from 'react';
import { EyeIcon } from 'lucide-react';
interface Application {
  id: number;
  company: string;
  country: string;
  appliedDate: string;
  status: 'Pending' | 'Shortlisted' | 'Interview' | 'Rejected' | 'Offer';
}
interface ApplicationsTableProps {
  onViewDetails: (id: number) => void;
}
const ApplicationsTable: React.FC<ApplicationsTableProps> = ({
  onViewDetails
}) => {
  // Mock data
  const applications: Application[] = [{
    id: 1,
    company: 'Tech Solutions Inc.',
    country: 'United States',
    appliedDate: '2023-06-15',
    status: 'Interview'
  }, {
    id: 2,
    company: 'Digital Innovations',
    country: 'Canada',
    appliedDate: '2023-06-10',
    status: 'Shortlisted'
  }, {
    id: 3,
    company: 'Global Software',
    country: 'United Kingdom',
    appliedDate: '2023-06-05',
    status: 'Pending'
  }, {
    id: 4,
    company: 'Future Technologies',
    country: 'Australia',
    appliedDate: '2023-05-28',
    status: 'Rejected'
  }, {
    id: 5,
    company: 'Innovative Solutions',
    country: 'Germany',
    appliedDate: '2023-05-20',
    status: 'Offer'
  }];
  const getStatusBadgeColor = (status: Application['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-gray-100 text-gray-800';
      case 'Shortlisted':
        return 'bg-blue-100 text-blue-800';
      case 'Interview':
        return 'bg-purple-100 text-purple-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Offer':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  return <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Company Name
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Country
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Applied Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {applications.map(application => <tr key={application.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {application.company}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {application.country}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {application.appliedDate}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(application.status)}`}>
                    {application.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button onClick={() => onViewDetails(application.id)} className="text-indigo-600 hover:text-indigo-900 flex items-center">
                    <EyeIcon size={16} className="mr-1" />
                    View More
                  </button>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
};
export default ApplicationsTable;