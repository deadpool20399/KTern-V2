import { AlertTriangle, Zap, Link2 } from 'lucide-react';
import { aiInsights } from '../../data/mockData';

const iconMap = {
  risk: AlertTriangle,
  optimization: Zap,
  connection: Link2,
};

const colorMap = {
  risk: {
    icon: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-100',
  },
  optimization: {
    icon: 'text-warning-500',
    bg: 'bg-warning-50',
    border: 'border-warning-100',
  },
  connection: {
    icon: 'text-primary-500',
    bg: 'bg-primary-50',
    border: 'border-primary-100',
  },
};

const severityBadge = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-warning-100 text-warning-700',
  low: 'bg-gray-100 text-gray-700',
};

function AIInsights() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">AI Insights</h3>
        <span className="text-xs bg-gradient-to-r from-primary-500 to-accent-500 text-white px-2 py-1 rounded-full font-medium">
          Powered by AI
        </span>
      </div>
      <div className="space-y-3">
        {aiInsights.map((insight) => {
          const Icon = iconMap[insight.type];
          const colors = colorMap[insight.type];
          return (
            <div
              key={insight.id}
              className={`p-4 rounded-lg border ${colors.bg} ${colors.border}`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 ${colors.icon}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-slate-900 text-sm">{insight.title}</h4>
                    <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${severityBadge[insight.severity]}`}>
                      {insight.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{insight.description}</p>
                  {insight.actionable && (
                    <button className="mt-2 text-xs font-medium text-primary-600 hover:text-primary-700">
                      Take Action →
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AIInsights;
