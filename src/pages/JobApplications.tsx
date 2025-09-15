import React, { useState } from 'react';
import ApplicationsTable from '../components/jobApplications/ApplicationsTable';
import ApplicationDetails from '../components/jobApplications/ApplicationDetails';
const JobApplications = () => {
  const [selectedApplication, setSelectedApplication] = useState<number | null>(null);
  return <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Job Applications</h1>
      {selectedApplication === null ? <ApplicationsTable onViewDetails={setSelectedApplication} /> : <ApplicationDetails applicationId={selectedApplication} onBack={() => setSelectedApplication(null)} />}
    </div>;
};
export default JobApplications;