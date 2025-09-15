import React from 'react';
import { BellIcon, AlertCircleIcon, CheckCircleIcon } from 'lucide-react';
const Notifications = () => {
  // Mock data
  const notifications = [{
    id: 1,
    type: 'reminder',
    message: 'Complete your profile to increase visibility',
    time: '2 hours ago'
  }, {
    id: 2,
    type: 'success',
    message: 'Your application to Acme Corp has been received',
    time: '1 day ago'
  }, {
    id: 3,
    type: 'alert',
    message: 'Interview scheduled for tomorrow at 10 AM',
    time: 'Just now'
  }];
  const getIcon = (type: string) => {
    switch (type) {
      case 'reminder':
        return <BellIcon size={18} className="text-blue-500" />;
      case 'alert':
        return <AlertCircleIcon size={18} className="text-amber-500" />;
      case 'success':
        return <CheckCircleIcon size={18} className="text-green-500" />;
      default:
        return <BellIcon size={18} className="text-gray-500" />;
    }
  };
  return <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Notifications</h2>
      {notifications.length > 0 ? <div className="space-y-4">
          {notifications.map(notification => <div key={notification.id} className="flex items-start">
              <div className="mr-3 mt-0.5">{getIcon(notification.type)}</div>
              <div>
                <div className="text-sm text-gray-800">
                  {notification.message}
                </div>
                <div className="text-xs text-gray-500">{notification.time}</div>
              </div>
            </div>)}
        </div> : <p className="text-gray-500">No notifications</p>}
    </div>;
};
export default Notifications;