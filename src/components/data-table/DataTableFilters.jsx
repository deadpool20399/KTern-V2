import { X, Search } from 'lucide-react';

function DataTableFilters({
  columns,
  filters,
  onFilterChange,
  onClearFilters,
  artifactType,
}) {
  const filterableColumns = columns.filter(
    (col) => col.filterable !== false && col.id !== 'actions'
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-700">Filter by columns</h3>
        {Object.values(filters).some((v) => v && v !== '') && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
          >
            <X className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filterableColumns.map((column) => (
          <FilterInput
            key={column.id}
            column={column}
            value={filters[column.id] || ''}
            onChange={(value) => onFilterChange(column.id, value)}
            artifactType={artifactType}
          />
        ))}
      </div>
    </div>
  );
}

function FilterInput({ column, value, onChange, artifactType }) {
  // Status column - show dropdown with workflow statuses
  if (column.id === 'status' && artifactType?.statusWorkflow) {
    return (
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          {column.header}
        </label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
        >
          <option value="">All</option>
          {artifactType.statusWorkflow.map((status) => (
            <option key={status.id} value={status.id}>
              {status.name}
            </option>
          ))}
        </select>
      </div>
    );
  }

  // Select type columns
  if (column.filterType === 'select' && column.options) {
    return (
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          {column.header}
        </label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
        >
          <option value="">All</option>
          {column.options.map((option) => (
            <option key={option.value || option} value={option.value || option}>
              {option.label || option}
            </option>
          ))}
        </select>
      </div>
    );
  }

  // Date type columns
  if (column.type === 'date') {
    return (
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          {column.header}
        </label>
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>
    );
  }

  // Number type columns
  if (column.type === 'number') {
    return (
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          {column.header}
        </label>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Filter ${column.header.toLowerCase()}...`}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>
    );
  }

  // Default: text input with search icon
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">
        {column.header}
      </label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Search...`}
          className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-3 h-3 text-gray-400" />
          </button>
        )}
      </div>
    </div>
  );
}

export default DataTableFilters;
