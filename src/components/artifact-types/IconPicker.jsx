import { useState } from 'react';
import * as LucideIcons from 'lucide-react';

// Common icons for artifact types
const commonIcons = [
  'file-text', 'folder', 'file', 'file-check', 'file-warning',
  'mic', 'video', 'image', 'music',
  'alert-triangle', 'alert-circle', 'alert-octagon', 'info',
  'check-circle', 'check-square', 'x-circle',
  'code', 'terminal', 'database', 'server', 'cpu',
  'git-branch', 'git-commit', 'git-merge', 'git-pull-request',
  'users', 'user', 'user-check', 'user-plus',
  'calendar', 'clock', 'timer',
  'flag', 'bookmark', 'star', 'heart',
  'link', 'link-2', 'external-link',
  'search', 'filter', 'settings', 'sliders',
  'box', 'package', 'layers', 'layout',
  'bar-chart', 'pie-chart', 'trending-up', 'activity',
  'zap', 'lightning-bolt', 'sparkles',
  'shield', 'lock', 'key', 'eye',
  'message-circle', 'message-square', 'mail',
  'graduation-cap', 'book', 'book-open',
  'briefcase', 'building', 'home',
  'target', 'crosshair', 'compass',
  'truck', 'shopping-cart', 'credit-card',
  'plug', 'wifi', 'bluetooth',
];

// Convert kebab-case to PascalCase for icon lookup
const toPascalCase = (str) => {
  return str
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

function IconPicker({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filteredIcons = commonIcons.filter(icon =>
    icon.toLowerCase().includes(search.toLowerCase())
  );

  const getIconComponent = (iconName) => {
    const pascalName = toPascalCase(iconName);
    return LucideIcons[pascalName] || LucideIcons.File;
  };

  const SelectedIcon = getIconComponent(value || 'file');

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Icon
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center gap-2 bg-white"
      >
        <SelectedIcon className="w-5 h-5" />
        <span className="text-gray-700">{value || 'Select icon'}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute z-20 mt-1 w-72 bg-white border border-gray-200 rounded-lg shadow-lg p-3">
            <input
              type="text"
              placeholder="Search icons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <div className="grid grid-cols-6 gap-1 max-h-48 overflow-y-auto">
              {filteredIcons.map((iconName) => {
                const Icon = getIconComponent(iconName);
                return (
                  <button
                    key={iconName}
                    type="button"
                    onClick={() => {
                      onChange(iconName);
                      setIsOpen(false);
                    }}
                    className={`p-2 rounded hover:bg-gray-100 ${
                      value === iconName ? 'bg-primary-100 text-primary-600' : ''
                    }`}
                    title={iconName}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default IconPicker;
