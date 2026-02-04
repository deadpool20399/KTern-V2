import { useState, useRef, useEffect } from 'react';
import {
  Filter,
  SortAsc,
  Group,
  Settings,
  Save,
  MoreHorizontal,
  Copy,
  Trash2,
  Star,
  Download,
  X,
  ChevronDown,
  Plus,
} from 'lucide-react';
import { useViews } from '../../data/store';

function ViewToolbar({
  view,
  onViewChange,
  onSaveView,
  onDeleteView,
  onDuplicateView,
  onExport,
  showFilters,
  onToggleFilters,
  activeFiltersCount = 0,
  artifactType,
}) {
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showGroupByMenu, setShowGroupByMenu] = useState(false);
  const moreMenuRef = useRef(null);
  const groupByMenuRef = useRef(null);
  const { toggleFavorite, isFavorite } = useViews();

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target)) {
        setShowMoreMenu(false);
      }
      if (groupByMenuRef.current && !groupByMenuRef.current.contains(event.target)) {
        setShowGroupByMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleFavorite = () => {
    if (view?.id) {
      toggleFavorite(view.id);
    }
  };

  // Get groupable fields from artifact type
  const groupableFields = artifactType?.attributes?.filter(
    attr => attr.type === 'select' || attr.id === 'status'
  ) || [];

  // Add status if artifact type has workflow
  if (artifactType?.hasStatusWorkflow && !groupableFields.find(f => f.id === 'status')) {
    groupableFields.unshift({ id: 'status', name: 'Status' });
  }

  const handleGroupByChange = (fieldId) => {
    onViewChange({
      ...view,
      config: {
        ...view.config,
        groupBy: fieldId === view.config?.groupBy ? null : fieldId,
      },
    });
    setShowGroupByMenu(false);
  };

  const currentGroupBy = view?.config?.groupBy;
  const currentGroupByField = groupableFields.find(f => f.id === currentGroupBy);

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-2">
        {/* Filters toggle */}
        <button
          onClick={onToggleFilters}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            showFilters || activeFiltersCount > 0
              ? 'bg-primary-100 text-primary-700'
              : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Filter className="w-4 h-4" />
          <span>Filter</span>
          {activeFiltersCount > 0 && (
            <span className="bg-primary-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>

        {/* Group by (for kanban and table) */}
        {['kanban', 'table', 'list'].includes(view?.type) && groupableFields.length > 0 && (
          <div className="relative" ref={groupByMenuRef}>
            <button
              onClick={() => setShowGroupByMenu(!showGroupByMenu)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                currentGroupBy
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Group className="w-4 h-4" />
              <span>
                {currentGroupByField ? `Group: ${currentGroupByField.name}` : 'Group'}
              </span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {showGroupByMenu && (
              <div className="absolute left-0 top-full mt-1 w-48 bg-white rounded-xl border border-gray-200 shadow-lg z-50">
                <div className="p-2">
                  <button
                    onClick={() => handleGroupByChange(null)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
                      !currentGroupBy ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-50'
                    }`}
                  >
                    No grouping
                  </button>
                  {groupableFields.map((field) => (
                    <button
                      key={field.id}
                      onClick={() => handleGroupByChange(field.id)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
                        currentGroupBy === field.id ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-50'
                      }`}
                    >
                      {field.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Sort button (placeholder for future enhancement) */}
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <SortAsc className="w-4 h-4" />
          <span>Sort</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        {/* Favorite */}
        {view?.id && (
          <button
            onClick={handleToggleFavorite}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title={isFavorite(view.id) ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star
              className={`w-4 h-4 ${
                isFavorite(view.id) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
              }`}
            />
          </button>
        )}

        {/* Save view */}
        <button
          onClick={onSaveView}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save</span>
        </button>

        {/* More options */}
        <div className="relative" ref={moreMenuRef}>
          <button
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <MoreHorizontal className="w-4 h-4 text-gray-500" />
          </button>

          {showMoreMenu && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-gray-200 shadow-lg z-50">
              <div className="p-1">
                <button
                  onClick={() => {
                    onDuplicateView?.();
                    setShowMoreMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <Copy className="w-4 h-4" />
                  Duplicate View
                </button>
                <button
                  onClick={() => {
                    onExport?.('csv');
                    setShowMoreMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <Download className="w-4 h-4" />
                  Export to CSV
                </button>
                <div className="my-1 border-t border-gray-100" />
                <button
                  onClick={() => {
                    onDeleteView?.();
                    setShowMoreMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete View
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewToolbar;
