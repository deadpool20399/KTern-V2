import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Plus,
  Table2,
  LayoutGrid,
  List,
  Calendar,
  GitBranch,
  Grid3X3,
  BarChart3,
  Clock,
  Star,
  Check,
} from 'lucide-react';
import { useViews } from '../../data/store';

const VIEW_TYPE_ICONS = {
  table: Table2,
  kanban: LayoutGrid,
  list: List,
  timeline: Clock,
  calendar: Calendar,
  wbs: GitBranch,
  matrix: Grid3X3,
  dashboard: BarChart3,
};

const VIEW_TYPE_LABELS = {
  table: 'Table',
  kanban: 'Kanban Board',
  list: 'List',
  timeline: 'Timeline',
  calendar: 'Calendar',
  wbs: 'WBS',
  matrix: 'Matrix',
  dashboard: 'Dashboard',
};

function ViewSelector({
  currentView,
  artifactTypeId,
  onSelectView,
  onCreateView,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { views, getViewsForArtifactType, toggleFavorite, isFavorite } = useViews();

  // Get views available for this artifact type
  const availableViews = artifactTypeId
    ? getViewsForArtifactType(artifactTypeId)
    : views;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectView = (view) => {
    onSelectView(view);
    setIsOpen(false);
  };

  const handleToggleFavorite = (e, viewId) => {
    e.stopPropagation();
    toggleFavorite(viewId);
  };

  const CurrentIcon = currentView ? VIEW_TYPE_ICONS[currentView.type] || Table2 : Table2;

  // Group views by type
  const groupedViews = availableViews.reduce((acc, view) => {
    if (!acc[view.type]) {
      acc[view.type] = [];
    }
    acc[view.type].push(view);
    return acc;
  }, {});

  // Separate favorites
  const favoriteViews = availableViews.filter(v => isFavorite(v.id));

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <CurrentIcon className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-700">
          {currentView?.name || 'Select View'}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-1 w-72 bg-white rounded-xl border border-gray-200 shadow-lg z-50 overflow-hidden">
          {/* Favorites section */}
          {favoriteViews.length > 0 && (
            <div className="p-2 border-b border-gray-100">
              <div className="px-2 py-1 text-xs font-medium text-gray-400 uppercase">
                Favorites
              </div>
              {favoriteViews.map((view) => {
                const Icon = VIEW_TYPE_ICONS[view.type] || Table2;
                const isSelected = currentView?.id === view.id;
                return (
                  <button
                    key={view.id}
                    onClick={() => handleSelectView(view)}
                    className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg text-left transition-colors ${
                      isSelected ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" style={{ color: view.color || '#6B7280' }} />
                    <span className="flex-1 text-sm truncate">{view.name}</span>
                    {isSelected && <Check className="w-4 h-4 text-primary-500" />}
                    <button
                      onClick={(e) => handleToggleFavorite(e, view.id)}
                      className="p-1 hover:bg-gray-200 rounded"
                    >
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    </button>
                  </button>
                );
              })}
            </div>
          )}

          {/* All views by type */}
          <div className="max-h-80 overflow-y-auto p-2">
            {Object.entries(groupedViews).map(([type, typeViews]) => (
              <div key={type} className="mb-2">
                <div className="px-2 py-1 text-xs font-medium text-gray-400 uppercase">
                  {VIEW_TYPE_LABELS[type]}
                </div>
                {typeViews.map((view) => {
                  const Icon = VIEW_TYPE_ICONS[view.type] || Table2;
                  const isSelected = currentView?.id === view.id;
                  const viewIsFavorite = isFavorite(view.id);
                  return (
                    <button
                      key={view.id}
                      onClick={() => handleSelectView(view)}
                      className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg text-left transition-colors ${
                        isSelected ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4" style={{ color: view.color || '#6B7280' }} />
                      <span className="flex-1 text-sm truncate">{view.name}</span>
                      {isSelected && <Check className="w-4 h-4 text-primary-500" />}
                      <button
                        onClick={(e) => handleToggleFavorite(e, view.id)}
                        className="p-1 hover:bg-gray-200 rounded opacity-0 group-hover:opacity-100 hover:opacity-100"
                      >
                        <Star className={`w-3 h-3 ${viewIsFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                      </button>
                    </button>
                  );
                })}
              </div>
            ))}

            {availableViews.length === 0 && (
              <div className="px-2 py-4 text-center text-sm text-gray-500">
                No views available
              </div>
            )}
          </div>

          {/* Create new view */}
          <div className="p-2 border-t border-gray-100">
            <button
              onClick={() => {
                onCreateView();
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create New View
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewSelector;
