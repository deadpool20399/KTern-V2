import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

function DataTableHeader({
  columns,
  sortConfig,
  onSort,
  enableSelection,
  allSelected,
  someSelected,
  onSelectAll,
}) {
  return (
    <thead className="bg-gray-50 border-b border-gray-200">
      <tr>
        {enableSelection && (
          <th className="w-12 px-4 py-3">
            <input
              type="checkbox"
              checked={allSelected}
              ref={(el) => {
                if (el) el.indeterminate = someSelected;
              }}
              onChange={(e) => onSelectAll(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
          </th>
        )}
        {columns.map((column) => (
          <th
            key={column.id}
            className={`px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider ${
              column.sortable !== false ? 'cursor-pointer select-none hover:bg-gray-100' : ''
            }`}
            style={{ width: column.width, minWidth: column.minWidth }}
            onClick={() => column.sortable !== false && onSort(column.id)}
          >
            <div className="flex items-center gap-1">
              <span>{column.header}</span>
              {column.sortable !== false && (
                <span className="ml-1">
                  {sortConfig.key === column.id ? (
                    sortConfig.direction === 'asc' ? (
                      <ChevronUp className="w-4 h-4 text-primary-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-primary-500" />
                    )
                  ) : (
                    <ChevronsUpDown className="w-4 h-4 text-gray-300" />
                  )}
                </span>
              )}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
}

export default DataTableHeader;
