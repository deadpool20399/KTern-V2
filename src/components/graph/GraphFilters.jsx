import { useState, useMemo } from 'react';
import { Search, X, Check, Filter, ChevronDown } from 'lucide-react';

/**
 * GraphFilters - Scalable filter component with search and quick actions
 *
 * @param {Object} props
 * @param {Array} props.artifactTypes - All available artifact types
 * @param {Array} props.selectedTypes - Currently selected type IDs (empty = show all)
 * @param {Function} props.onSelectionChange - Callback when selection changes
 * @param {Array} props.nodes - All nodes (for counting)
 * @param {boolean} props.isOpen - Whether the filter panel is open
 * @param {Function} props.onClose - Callback to close the panel
 */
function GraphFilters({
  artifactTypes = [],
  selectedTypes = [],
  onSelectionChange,
  nodes = [],
  isOpen,
  onClose,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  // Count nodes per type
  const typeCounts = useMemo(() => {
    const counts = {};
    nodes.forEach(node => {
      counts[node.type] = (counts[node.type] || 0) + 1;
    });
    return counts;
  }, [nodes]);

  // Filter types by search query
  const filteredTypes = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return artifactTypes;

    return artifactTypes.filter(
      type =>
        type.name.toLowerCase().includes(query) ||
        type.id.toLowerCase().includes(query)
    );
  }, [artifactTypes, searchQuery]);

  // Determine if "all" is selected (empty array means show all)
  const isAllSelected = selectedTypes.length === 0;
  const isNoneSelected = selectedTypes.length === 0; // Same as all when empty means "all"

  const handleSelectAll = () => {
    onSelectionChange?.([]);
  };

  const handleClearAll = () => {
    // Select only the first type to show something
    if (artifactTypes.length > 0) {
      onSelectionChange?.([artifactTypes[0].id]);
    }
  };

  const handleToggleType = (typeId) => {
    if (isAllSelected) {
      // If showing all, switching to explicit selection of all except clicked
      const allExcept = artifactTypes
        .filter(t => t.id !== typeId)
        .map(t => t.id);
      onSelectionChange?.(allExcept);
    } else if (selectedTypes.includes(typeId)) {
      // Remove from selection
      const newSelection = selectedTypes.filter(id => id !== typeId);
      // If removing last one, show all
      if (newSelection.length === 0) {
        onSelectionChange?.([]);
      } else {
        onSelectionChange?.(newSelection);
      }
    } else {
      // Add to selection
      onSelectionChange?.([...selectedTypes, typeId]);
    }
  };

  const isTypeSelected = (typeId) => {
    return isAllSelected || selectedTypes.includes(typeId);
  };

  if (!isOpen) return null;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden w-72">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <h3 className="font-medium text-slate-900">Filter by Type</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-gray-400 hover:text-gray-600 rounded"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Search input (show for many types) */}
      {artifactTypes.length > 8 && (
        <div className="px-4 py-2 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search types..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 bg-gray-50 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="px-4 py-2 flex items-center gap-2 border-b border-gray-100">
        <button
          onClick={handleSelectAll}
          className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
            isAllSelected
              ? 'bg-primary-100 text-primary-700'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Select All
        </button>
        <button
          onClick={handleClearAll}
          className="px-2 py-1 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded transition-colors"
        >
          Clear All
        </button>
        {!isAllSelected && (
          <span className="ml-auto text-xs text-gray-500">
            {selectedTypes.length} selected
          </span>
        )}
      </div>

      {/* Type List */}
      <div className="max-h-64 overflow-y-auto">
        {filteredTypes.length === 0 ? (
          <div className="px-4 py-6 text-center text-sm text-gray-500">
            No types match "{searchQuery}"
          </div>
        ) : (
          <div className="py-1">
            {filteredTypes.map(type => {
              const count = typeCounts[type.id] || 0;
              const selected = isTypeSelected(type.id);

              return (
                <button
                  key={type.id}
                  onClick={() => handleToggleType(type.id)}
                  className={`w-full px-4 py-2 flex items-center gap-3 hover:bg-gray-50 transition-colors ${
                    selected ? 'bg-gray-50' : ''
                  }`}
                >
                  {/* Checkbox */}
                  <div
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                      selected
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {selected && <Check className="w-3 h-3 text-white" />}
                  </div>

                  {/* Color indicator */}
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: type.color }}
                  />

                  {/* Type name */}
                  <span
                    className={`flex-1 text-sm text-left truncate ${
                      selected ? 'text-slate-900' : 'text-gray-600'
                    }`}
                  >
                    {type.name}
                  </span>

                  {/* Count badge */}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      selected
                        ? 'bg-gray-200 text-gray-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer hint */}
      {selectedTypes.length > 0 && (
        <div className="px-4 py-2 border-t border-gray-100 bg-gray-50">
          <p className="text-xs text-gray-500">
            Showing {selectedTypes.length} of {artifactTypes.length} types
          </p>
        </div>
      )}
    </div>
  );
}

export default GraphFilters;
