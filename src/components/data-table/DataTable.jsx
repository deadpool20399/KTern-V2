import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import DataTableHeader from './DataTableHeader';
import DataTableRow from './DataTableRow';
import DataTablePagination from './DataTablePagination';
import DataTableToolbar from './DataTableToolbar';
import DataTableFilters from './DataTableFilters';
import { ChevronDown, ChevronUp } from 'lucide-react';

const PAGE_SIZE_OPTIONS = [25, 50, 100];

function DataTable({
  columns,
  data,
  onRowClick,
  onBulkAction,
  emptyState,
  loading = false,
  artifactType,
  initialView = 'table',
  enableSelection = true,
  enableExport = true,
  enableViewToggle = true,
  enableColumnCustomization = true,
}) {
  // View state
  const [viewMode, setViewMode] = useState(initialView);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  // Sorting state
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Selection state
  const [selectedRows, setSelectedRows] = useState(new Set());

  // Column visibility state
  const [visibleColumns, setVisibleColumns] = useState(
    columns.reduce((acc, col) => ({ ...acc, [col.id]: col.visible !== false }), {})
  );

  // Filter state
  const [columnFilters, setColumnFilters] = useState({});
  const [showFilters, setShowFilters] = useState(false);

  // Get visible columns
  const activeColumns = useMemo(() =>
    columns.filter(col => visibleColumns[col.id]),
    [columns, visibleColumns]
  );

  // Apply column filters
  const filteredData = useMemo(() => {
    return data.filter(row => {
      return Object.entries(columnFilters).every(([columnId, filterValue]) => {
        if (!filterValue || filterValue === '') return true;

        const column = columns.find(c => c.id === columnId);
        if (!column) return true;

        const cellValue = column.accessor ? column.accessor(row) : row[columnId];

        // Handle different filter types based on column type
        if (column.filterType === 'select') {
          return cellValue === filterValue;
        }

        if (column.filterType === 'multiSelect') {
          return filterValue.includes(cellValue);
        }

        // Default text search
        const stringValue = String(cellValue || '').toLowerCase();
        return stringValue.includes(String(filterValue).toLowerCase());
      });
    });
  }, [data, columnFilters, columns]);

  // Apply sorting
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;

    const column = columns.find(c => c.id === sortConfig.key);
    if (!column) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = column.accessor ? column.accessor(a) : a[sortConfig.key];
      const bValue = column.accessor ? column.accessor(b) : b[sortConfig.key];

      // Handle null/undefined
      if (aValue == null) return sortConfig.direction === 'asc' ? 1 : -1;
      if (bValue == null) return sortConfig.direction === 'asc' ? -1 : 1;

      // Handle dates
      if (column.type === 'date') {
        const dateA = new Date(aValue);
        const dateB = new Date(bValue);
        return sortConfig.direction === 'asc'
          ? dateA - dateB
          : dateB - dateA;
      }

      // Handle numbers
      if (column.type === 'number') {
        return sortConfig.direction === 'asc'
          ? Number(aValue) - Number(bValue)
          : Number(bValue) - Number(aValue);
      }

      // Default string comparison
      const strA = String(aValue).toLowerCase();
      const strB = String(bValue).toLowerCase();
      if (strA < strB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (strA > strB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig, columns]);

  // Paginate data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize]);

  // Total pages
  const totalPages = Math.ceil(sortedData.length / pageSize);

  // Handle sort
  const handleSort = useCallback((columnId) => {
    setSortConfig(prev => ({
      key: columnId,
      direction: prev.key === columnId && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  }, []);

  // Handle selection
  const handleSelectAll = useCallback((checked) => {
    if (checked) {
      setSelectedRows(new Set(paginatedData.map(row => row.id)));
    } else {
      setSelectedRows(new Set());
    }
  }, [paginatedData]);

  const handleSelectRow = useCallback((rowId, checked) => {
    setSelectedRows(prev => {
      const next = new Set(prev);
      if (checked) {
        next.add(rowId);
      } else {
        next.delete(rowId);
      }
      return next;
    });
  }, []);

  // Handle bulk actions
  const handleBulkAction = useCallback((action) => {
    if (onBulkAction) {
      onBulkAction(action, Array.from(selectedRows));
      setSelectedRows(new Set());
    }
  }, [selectedRows, onBulkAction]);

  // Handle column filter change
  const handleFilterChange = useCallback((columnId, value) => {
    setColumnFilters(prev => ({
      ...prev,
      [columnId]: value
    }));
    setCurrentPage(1); // Reset to first page on filter
  }, []);

  // Clear all filters
  const clearFilters = useCallback(() => {
    setColumnFilters({});
    setCurrentPage(1);
  }, []);

  // Handle page change
  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
    setSelectedRows(new Set()); // Clear selection on page change
  }, []);

  // Handle page size change
  const handlePageSizeChange = useCallback((size) => {
    setPageSize(size);
    setCurrentPage(1);
    setSelectedRows(new Set());
  }, []);

  // Export data
  const handleExport = useCallback((format) => {
    const dataToExport = selectedRows.size > 0
      ? sortedData.filter(row => selectedRows.has(row.id))
      : sortedData;

    if (format === 'csv') {
      const headers = activeColumns.map(col => col.header).join(',');
      const rows = dataToExport.map(row =>
        activeColumns.map(col => {
          const value = col.accessor ? col.accessor(row) : row[col.id];
          // Escape commas and quotes in CSV
          const strValue = String(value || '');
          if (strValue.includes(',') || strValue.includes('"') || strValue.includes('\n')) {
            return `"${strValue.replace(/"/g, '""')}"`;
          }
          return strValue;
        }).join(',')
      ).join('\n');

      const csv = `${headers}\n${rows}`;
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${artifactType?.namePlural || 'data'}_export.csv`;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [sortedData, selectedRows, activeColumns, artifactType]);

  // Check if all current page rows are selected
  const allSelected = paginatedData.length > 0 &&
    paginatedData.every(row => selectedRows.has(row.id));
  const someSelected = selectedRows.size > 0 && !allSelected;

  // Active filters count
  const activeFiltersCount = Object.values(columnFilters).filter(v => v && v !== '').length;

  // Keyboard navigation
  const [focusedRowIndex, setFocusedRowIndex] = useState(-1);
  const tableRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Only handle if table is focused or a child is focused
      if (!tableRef.current?.contains(document.activeElement) && document.activeElement !== tableRef.current) {
        return;
      }

      switch (e.key) {
        case 'ArrowDown':
        case 'j':
          e.preventDefault();
          setFocusedRowIndex(prev => Math.min(prev + 1, paginatedData.length - 1));
          break;
        case 'ArrowUp':
        case 'k':
          e.preventDefault();
          setFocusedRowIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (focusedRowIndex >= 0 && focusedRowIndex < paginatedData.length) {
            onRowClick?.(paginatedData[focusedRowIndex]);
          }
          break;
        case ' ':
          e.preventDefault();
          if (focusedRowIndex >= 0 && focusedRowIndex < paginatedData.length) {
            const rowId = paginatedData[focusedRowIndex].id;
            handleSelectRow(rowId, !selectedRows.has(rowId));
          }
          break;
        case 'Escape':
          e.preventDefault();
          setSelectedRows(new Set());
          setFocusedRowIndex(-1);
          break;
        case 'a':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            handleSelectAll(true);
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [paginatedData, focusedRowIndex, selectedRows, onRowClick, handleSelectRow, handleSelectAll]);

  // Reset focused row when page changes
  useEffect(() => {
    setFocusedRowIndex(-1);
  }, [currentPage]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-12 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <DataTableToolbar
        viewMode={viewMode}
        onViewChange={setViewMode}
        selectedCount={selectedRows.size}
        onBulkAction={handleBulkAction}
        onExport={handleExport}
        columns={columns}
        visibleColumns={visibleColumns}
        onColumnVisibilityChange={setVisibleColumns}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
        activeFiltersCount={activeFiltersCount}
        onClearFilters={clearFilters}
        enableSelection={enableSelection}
        enableExport={enableExport}
        enableViewToggle={enableViewToggle}
        enableColumnCustomization={enableColumnCustomization}
        artifactType={artifactType}
      />

      {/* Filters */}
      {showFilters && (
        <DataTableFilters
          columns={activeColumns}
          filters={columnFilters}
          onFilterChange={handleFilterChange}
          onClearFilters={clearFilters}
          artifactType={artifactType}
        />
      )}

      {/* Table/List/Card View */}
      {sortedData.length === 0 ? (
        emptyState || (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <p className="text-gray-500">No data to display</p>
          </div>
        )
      ) : viewMode === 'table' ? (
        <div
          ref={tableRef}
          tabIndex={0}
          className="bg-white rounded-xl border border-gray-200 overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <DataTableHeader
                columns={activeColumns}
                sortConfig={sortConfig}
                onSort={handleSort}
                enableSelection={enableSelection}
                allSelected={allSelected}
                someSelected={someSelected}
                onSelectAll={handleSelectAll}
              />
              <tbody className="divide-y divide-gray-100">
                {paginatedData.map((row, index) => (
                  <DataTableRow
                    key={row.id}
                    row={row}
                    columns={activeColumns}
                    onClick={() => onRowClick?.(row)}
                    enableSelection={enableSelection}
                    selected={selectedRows.has(row.id)}
                    onSelect={(checked) => handleSelectRow(row.id, checked)}
                    artifactType={artifactType}
                    isEven={index % 2 === 0}
                    isFocused={focusedRowIndex === index}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : viewMode === 'list' ? (
        <div className="space-y-2">
          {paginatedData.map((row) => (
            <ListViewRow
              key={row.id}
              row={row}
              columns={activeColumns}
              onClick={() => onRowClick?.(row)}
              enableSelection={enableSelection}
              selected={selectedRows.has(row.id)}
              onSelect={(checked) => handleSelectRow(row.id, checked)}
              artifactType={artifactType}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedData.map((row) => (
            <CardViewRow
              key={row.id}
              row={row}
              columns={activeColumns}
              onClick={() => onRowClick?.(row)}
              enableSelection={enableSelection}
              selected={selectedRows.has(row.id)}
              onSelect={(checked) => handleSelectRow(row.id, checked)}
              artifactType={artifactType}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {sortedData.length > 0 && (
        <DataTablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={sortedData.length}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      )}
    </div>
  );
}

// List View Row Component
function ListViewRow({ row, columns, onClick, enableSelection, selected, onSelect, artifactType }) {
  const statusColumn = columns.find(c => c.id === 'status');
  const titleColumn = columns.find(c => c.id === 'title');

  return (
    <div
      className={`bg-white rounded-lg border p-4 hover:shadow-md transition-shadow cursor-pointer ${
        selected ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
      }`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        {enableSelection && (
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => {
              e.stopPropagation();
              onSelect(e.target.checked);
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
          />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-mono text-gray-400">{row.id}</span>
            {statusColumn && row.status && (
              <StatusBadge status={row.status} artifactType={artifactType} />
            )}
          </div>
          <h3 className="font-medium text-slate-900 truncate">
            {titleColumn?.accessor ? titleColumn.accessor(row) : row.values?.title || 'Untitled'}
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-500">
            {columns
              .filter(c => c.id !== 'title' && c.id !== 'status' && c.id !== 'id')
              .slice(0, 3)
              .map(col => {
                const value = col.accessor ? col.accessor(row) : row[col.id];
                if (!value) return null;
                const displayValue = Array.isArray(value) ? value.join(', ') : String(value);
                return (
                  <span key={col.id} className="truncate max-w-xs">
                    <span className="text-gray-400">{col.header}:</span> {displayValue.substring(0, 40)}
                    {displayValue.length > 40 ? '...' : ''}
                  </span>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Card View Row Component
function CardViewRow({ row, columns, onClick, enableSelection, selected, onSelect, artifactType }) {
  const statusColumn = columns.find(c => c.id === 'status');
  const titleColumn = columns.find(c => c.id === 'title');

  return (
    <div
      className={`bg-white rounded-xl border p-5 hover:shadow-lg transition-shadow cursor-pointer ${
        selected ? 'border-primary-500 ring-2 ring-primary-200' : 'border-gray-200'
      }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {enableSelection && (
            <input
              type="checkbox"
              checked={selected}
              onChange={(e) => {
                e.stopPropagation();
                onSelect(e.target.checked);
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
            />
          )}
          <span className="text-sm font-mono text-gray-400">{row.id}</span>
        </div>
        {statusColumn && row.status && (
          <StatusBadge status={row.status} artifactType={artifactType} />
        )}
      </div>

      <h3 className="font-semibold text-slate-900 mb-3">
        {titleColumn?.accessor ? titleColumn.accessor(row) : row.values?.title || 'Untitled'}
      </h3>

      <div className="space-y-2 text-sm">
        {columns
          .filter(c => c.id !== 'title' && c.id !== 'status' && c.id !== 'id')
          .slice(0, 4)
          .map(col => {
            const value = col.accessor ? col.accessor(row) : row[col.id];
            if (!value) return null;
            const displayValue = Array.isArray(value) ? value.join(', ') : String(value);
            return (
              <div key={col.id} className="flex justify-between">
                <span className="text-gray-500">{col.header}</span>
                <span className="text-slate-700 truncate max-w-[60%] text-right">
                  {displayValue.substring(0, 30)}{displayValue.length > 30 ? '...' : ''}
                </span>
              </div>
            );
          })}
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-400">
        Updated {new Date(row.updatedAt).toLocaleDateString()}
      </div>
    </div>
  );
}

// Status Badge Component
function StatusBadge({ status, artifactType }) {
  const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
  const style = statusDef
    ? { backgroundColor: statusDef.color, color: '#fff' }
    : { backgroundColor: '#6B7280', color: '#fff' };

  return (
    <span
      className="px-2 py-0.5 rounded text-xs font-medium"
      style={style}
    >
      {statusDef?.name || status}
    </span>
  );
}

export default DataTable;
