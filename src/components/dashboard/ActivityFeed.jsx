import { Link } from 'react-router-dom';
import { Bot, User } from 'lucide-react';
import { activityFeed } from '../../data/mockData';

function ActivityFeed() {
  const getModuleColor = (module) => {
    switch (module) {
      case 'FI':
        return 'bg-primary-100 text-primary-700';
      case 'MM':
        return 'bg-purple-100 text-purple-700';
      case 'SD':
        return 'bg-accent-100 text-accent-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activityFeed.map((activity) => (
          <div key={activity.id} className="flex gap-3">
            <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
              activity.type === 'ai'
                ? 'bg-gradient-to-br from-primary-500 to-accent-500'
                : 'bg-gray-100'
            }`}>
              {activity.type === 'ai' ? (
                <Bot className="w-5 h-5 text-white" />
              ) : (
                <span className="text-xs font-semibold text-gray-600">{activity.avatar}</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-2">
                <p className="text-sm text-gray-700">
                  <span className="font-medium text-slate-900">
                    {activity.type === 'ai' ? activity.agent : activity.user}
                  </span>{' '}
                  {activity.action}
                  {activity.target && (
                    <>
                      {' '}
                      <Link
                        to={`/artifact/${activity.target}`}
                        className="font-medium text-primary-600 hover:text-primary-700"
                      >
                        {activity.target}
                      </Link>
                    </>
                  )}
                </p>
              </div>
              {activity.details && (
                <p className="text-sm text-gray-500 mt-0.5">{activity.details}</p>
              )}
              {activity.targetLabel && (
                <p className="text-sm text-gray-500 mt-0.5">{activity.targetLabel}</p>
              )}
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-gray-400">{activity.timestamp}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${getModuleColor(activity.module)}`}>
                  {activity.module}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityFeed;
