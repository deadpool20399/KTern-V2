import { Upload, Plus, Search, FileText } from 'lucide-react';
import { quickActions } from '../../data/mockData';

const iconMap = {
  upload: Upload,
  plus: Plus,
  search: Search,
  'file-text': FileText,
};

const colorMap = {
  primary: 'bg-primary-500 hover:bg-primary-600',
  accent: 'bg-accent-500 hover:bg-accent-600',
  warning: 'bg-warning-500 hover:bg-warning-600',
  success: 'bg-success-500 hover:bg-success-600',
};

function QuickActions() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action) => {
          const Icon = iconMap[action.icon];
          return (
            <button
              key={action.id}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg text-white font-medium text-sm transition-colors ${colorMap[action.color]}`}
            >
              <Icon className="w-4 h-4" />
              {action.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuickActions;
