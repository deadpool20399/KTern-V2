import { useState, useRef, useEffect } from 'react';
import {
  LayoutGrid,
  List,
  Table2,
  Download,
  Trash2,
  CheckSquare,
  Filter,
  Columns,
  X,
  ChevronDown,
  RefreshCw,
} from 'lucide-react';

function DataTableToolbar({
  viewMode,
  onViewChange,
  selectedCount,
  onBulkAction,
  onExport,
  columns,
  visibleColumns,
  onColumnVisibilityChange,
  showFilters,
  onToggleFilters,
  activeFiltersCount,
  onClearFilters,
  enableSelection,
  enableExport,
  enableViewToggle,
  enableColumnCustomization,
  artifactType,
}) {
  const [showColumnMenu, setShowColumnMenu] = useState(false);
  const [showBulkMenu, setShowBulkMenu] = useState(false);
  const columnMenuRef = useRef(null);
  const bulkMenuRef = useRef(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (columnMenuRef.current && !columnMenuRef.current.contains(event.target)) {
        setShowColumnMenu(false);
      }
      if (bulkMenuRef.current && !bulkMenuRef.current.contains(event.target)) {
        setShowBulkMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleColumnToggle = (columnId) => {
    onColumnVisibilityChange({
      ...visibleColumns,
      [columnId]: !visibleColumns[columnId],
    });
  };

  const showAllColumns = () => {
    const all = {};
    columns.forEach((col) => {
      all[col.id] = true;
    });
    onColumnVisibilityChange(all);
  };

  const hideNonEssentialColumns = () => {
    const essential = {};
    columns.forEach((col) => {
      essential[col.id] = col.essential !== false ? true : false;
    });
    onColumnVisibilityChange(essential);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-3">
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Left side: View toggle and filters */}
        <div className="flex items-center gap-2">
          {/* View toggle */}
          {enableViewToggle && (
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => onViewChange('table')}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'table'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Table view"
              >
                <Table2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewChange('list')}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="List view"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewChange('card')}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'card'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Card view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Filter toggle */}
          <button
            onClick={onToggleFilters}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              showFilters || activeFiltersCount > 0
                ? 'bg-primary-100 text-primary-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="bg-primary-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {activeFiltersCount > 0 && (
            <button
              onClick={onClearFilters}
              className="flex items-center gap-1 px-2 py-1.5 text-sm text-gray-500 hover:text-gray-700"
            >
              <X className="w-3 h-3" />
              Clear
            </button>
          )}

          {/* Column customization */}
          {enableColumnCustomization && (
            <div className="relative" ref={columnMenuRef}>
              <button
                onClick={() => setShowColumnMenu(!showColumnMenu)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                <Columns className="w-4 h-4" />
                <span>Columns</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {showColumnMenu && (
                <div className="absolute left-0 top-full mt-1 w-64 bg-white rounded-xl border border-gray-200 shadow-lg z-50">
                  <div className="p-2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={showAllColumns}
                        className="flex-1 px-2 py-1 text-xs text-primary-600 hover:bg-primary-50 rounded"
                      >
                        Show all
                      </button>
                      <button
                        onClick={hideNonEssentialColumns}
                        className="flex-1 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 rounded"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                  <div className="max-h-64 overflow-y-auto p-2">
                    {columns.map((column) => (
                      <label
                        key={column.id}
                        className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={visibleColumns[column.id]}
                          onChange={() => handleColumnToggle(column.id)}
                          className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-700">{column.header}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right side: Selection info and bulk actions */}
        <div className="flex items-center gap-2">
          {enableSelection && selectedCount > 0 && (
            <>
              <span className="text-sm text-gray-600">
                <span className="font-medium">{selectedCount}</span> selected
              </span>

              <div className="relative" ref={bulkMenuRef}>
                <button
                  onClick={() => setShowBulkMenu(!showBulkMenu)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-primary-500 text-white hover:bg-primary-600 transition-colors"
                >
                  <span>Actions</span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {showBulkMenu && (
                  <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-gray-200 shadow-lg z-50">
                    <div className="p-1">
                      {artifactType?.hasStatusWorkflow && artifactType.statusWorkflow?.length > 0 && (
                        <>
                          <div className="px-3 py-1.5 text-xs font-medium text-gray-400 uppercase">
                            Change Status
                          </div>
                          {artifactType.statusWorkflow.map((status) => (
                            <button
                              key={status.id}
                              onClick={() => {
                                onBulkAction({ type: 'changeStatus', status: status.id });
                                setShowBulkMenu(false);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                            >
                              <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: status.color }}
                              />
                              {status.name}
                            </button>
                          ))}
                          <div className="my-1 border-t border-gray-100" />
                        </>
                      )}

                      <button
                        onClick={() => {
                          onBulkAction({ type: 'delete' });
                          setShowBulkMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete selected
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Export */}
          {enableExport && (
            <button
              onClick={() => onExport('csv')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              title={selectedCount > 0 ? `Export ${selectedCount} selected` : 'Export all'}
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default DataTableToolbar;
