import { projectHealth } from '../../data/mockData';

function ProjectHealthWidget() {
  const getStatusColor = (status) => {
    switch (status) {
      case 'on-track':
        return 'bg-success-500';
      case 'at-risk':
        return 'bg-warning-500';
      case 'critical':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'on-track':
        return 'text-success-600 bg-success-50';
      case 'at-risk':
        return 'text-warning-600 bg-warning-50';
      case 'critical':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Project Health</h3>
      <div className="space-y-4">
        {Object.values(projectHealth).map((metric) => (
          <div key={metric.label}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-gray-700">{metric.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-900">{metric.value}%</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusBadge(metric.status)}`}>
                  {metric.status.replace('-', ' ')}
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${getStatusColor(metric.status)}`}
                style={{ width: `${metric.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectHealthWidget;
