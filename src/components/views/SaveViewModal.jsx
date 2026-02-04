import { useState } from 'react';
import {
  X,
  Table2,
  LayoutGrid,
  List,
  Calendar,
  GitBranch,
  Grid3X3,
  BarChart3,
  Clock,
  Globe,
  Lock,
} from 'lucide-react';
import { useViews, useArtifactTypes } from '../../data/store';

const VIEW_TYPES = [
  { id: 'table', name: 'Table', icon: Table2, description: 'Spreadsheet-style data view with sorting and filtering' },
  { id: 'kanban', name: 'Kanban Board', icon: LayoutGrid, description: 'Card-based workflow visualization' },
  { id: 'list', name: 'List', icon: List, description: 'Hierarchical list with relationships' },
  { id: 'timeline', name: 'Timeline', icon: Clock, description: 'Gantt-style date visualization' },
  { id: 'calendar', name: 'Calendar', icon: Calendar, description: 'Month/week view by dates' },
  { id: 'wbs', name: 'WBS', icon: GitBranch, description: 'Work Breakdown Structure tree' },
  { id: 'matrix', name: 'Matrix', icon: Grid3X3, description: 'Cross-reference two artifact types' },
  { id: 'dashboard', name: 'Dashboard', icon: BarChart3, description: 'Widgets with metrics and charts' },
];

const COLORS = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
  '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1',
];

function SaveViewModal({
  isOpen,
  onClose,
  onSave,
  editView = null,
  defaultArtifactType = null,
  currentFilters = [],
  currentSort = [],
  currentConfig = {},
}) {
  const { artifactTypes } = useArtifactTypes();
  const { addView, updateView } = useViews();

  const [name, setName] = useState(editView?.name || '');
  const [description, setDescription] = useState(editView?.description || '');
  const [viewType, setViewType] = useState(editView?.type || 'table');
  const [selectedTypes, setSelectedTypes] = useState(
    editView?.artifactTypes || (defaultArtifactType ? [defaultArtifactType] : [])
  );
  const [isShared, setIsShared] = useState(editView?.isShared ?? true);
  const [color, setColor] = useState(editView?.color || COLORS[0]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!name.trim()) return;

    const viewData = {
      name: name.trim(),
      description: description.trim(),
      type: viewType,
      artifactTypes: selectedTypes,
      isShared,
      color,
      filters: currentFilters,
      sort: currentSort,
      config: {
        ...currentConfig,
        // Default configs per view type
        ...(viewType === 'table' && {
          columns: currentConfig.columns || ['id', 'title', 'status', 'updatedAt'],
          pageSize: currentConfig.pageSize || 50,
        }),
        ...(viewType === 'kanban' && {
          groupBy: currentConfig.groupBy || 'status',
          cardFields: currentConfig.cardFields || ['id', 'title', 'owner'],
        }),
        ...(viewType === 'timeline' && {
          startDateField: currentConfig.startDateField || 'startDate',
          endDateField: currentConfig.endDateField || 'dueDate',
          zoomLevel: currentConfig.zoomLevel || 'month',
        }),
        ...(viewType === 'calendar' && {
          dateField: currentConfig.dateField || 'dueDate',
          view: currentConfig.view || 'month',
        }),
      },
    };

    if (editView) {
      updateView(editView.id, viewData);
      onSave?.({ ...editView, ...viewData });
    } else {
      const newView = addView(viewData);
      onSave?.(newView);
    }

    onClose();
  };

  const toggleArtifactType = (typeId) => {
    setSelectedTypes(prev =>
      prev.includes(typeId)
        ? prev.filter(id => id !== typeId)
        : [...prev, typeId]
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-slate-900">
            {editView ? 'Edit View' : 'Create New View'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)] space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              View Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Sprint Board, Risk Register..."
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what this view shows..."
              rows={2}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>

          {/* View Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              View Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {VIEW_TYPES.map((type) => {
                const Icon = type.icon;
                const isSelected = viewType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => setViewType(type.id)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                      isSelected
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-primary-600' : 'text-gray-500'}`} />
                    <span className={`text-xs font-medium ${isSelected ? 'text-primary-700' : 'text-gray-600'}`}>
                      {type.name}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-sm text-gray-500">
              {VIEW_TYPES.find(t => t.id === viewType)?.description}
            </p>
          </div>

          {/* Artifact Types */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Include Artifact Types
            </label>
            <p className="text-xs text-gray-500 mb-3">
              Select which artifact types to show in this view. Leave empty to show all.
            </p>
            <div className="flex flex-wrap gap-2">
              {artifactTypes.map((type) => {
                const isSelected = selectedTypes.includes(type.id);
                return (
                  <button
                    key={type.id}
                    onClick={() => toggleArtifactType(type.id)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      isSelected
                        ? 'text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    style={isSelected ? { backgroundColor: type.color } : {}}
                  >
                    {type.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              View Color
            </label>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-full transition-transform ${
                    color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Sharing */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              {isShared ? (
                <Globe className="w-5 h-5 text-green-600" />
              ) : (
                <Lock className="w-5 h-5 text-gray-500" />
              )}
              <div>
                <p className="text-sm font-medium text-gray-700">
                  {isShared ? 'Shared with organization' : 'Private view'}
                </p>
                <p className="text-xs text-gray-500">
                  {isShared
                    ? 'Everyone in your organization can access this view'
                    : 'Only you can see this view'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsShared(!isShared)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                isShared ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  isShared ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!name.trim()}
            className="px-4 py-2 text-sm font-medium text-white bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {editView ? 'Save Changes' : 'Create View'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SaveViewModal;
