import { useMemo, useCallback } from 'react';
import { DataTable } from '../../data-table';

function TableView({
  view,
  data,
  totalCount,
  artifactType,
  artifactTypes,
  onViewChange,
  onArtifactClick,
  onArtifactUpdate,
  onArtifactDelete,
}) {
  // Build columns from view config or artifact type
  const columns = useMemo(() => {
    const cols = [];

    // ID column
    cols.push({
      id: 'id',
      header: 'ID',
      accessor: (row) => row.id,
      width: '100px',
      essential: true,
      sortable: true,
    });

    // Status column if applicable
    if (artifactType?.hasStatusWorkflow) {
      cols.push({
        id: 'status',
        header: 'Status',
        accessor: (row) => row.status,
        width: '120px',
        essential: true,
        sortable: true,
        filterType: 'select',
      });
    }

    // Add configured columns or default to artifact type attributes
    const configuredColumns = view?.config?.columns;
    const attributes = artifactType?.attributes || [];

    if (configuredColumns && configuredColumns.length > 0) {
      configuredColumns.forEach(colId => {
        if (colId === 'id' || colId === 'status') return; // Already added

        const attr = attributes.find(a => a.id === colId);
        if (attr) {
          cols.push(createColumnFromAttribute(attr));
        } else if (colId === 'updatedAt') {
          cols.push({
            id: 'updatedAt',
            header: 'Updated',
            accessor: (row) => row.updatedAt,
            type: 'date',
            width: '120px',
            sortable: true,
          });
        } else if (colId === 'createdAt') {
          cols.push({
            id: 'createdAt',
            header: 'Created',
            accessor: (row) => row.createdAt,
            type: 'date',
            width: '120px',
            sortable: true,
          });
        }
      });
    } else {
      // Default: show title and a few other attributes
      const titleAttr = attributes.find(a => a.id === 'title');
      if (titleAttr) {
        cols.push({
          id: 'title',
          header: titleAttr.name || 'Title',
          accessor: (row) => row.values?.title || 'Untitled',
          minWidth: '200px',
          essential: true,
          sortable: true,
          maxLength: 60,
        });
      }

      // Add other important attributes
      attributes
        .filter(a => a.id !== 'title')
        .slice(0, 4)
        .forEach(attr => {
          cols.push(createColumnFromAttribute(attr));
        });

      // Updated date
      cols.push({
        id: 'updatedAt',
        header: 'Updated',
        accessor: (row) => row.updatedAt,
        type: 'date',
        width: '120px',
        sortable: true,
      });
    }

    return cols;
  }, [view?.config?.columns, artifactType]);

  // Handle bulk actions
  const handleBulkAction = useCallback((action, selectedIds) => {
    if (action.type === 'delete') {
      if (window.confirm(`Are you sure you want to delete ${selectedIds.length} items?`)) {
        selectedIds.forEach(id => onArtifactDelete?.(id));
      }
    } else if (action.type === 'changeStatus') {
      selectedIds.forEach(id => {
        onArtifactUpdate?.(id, { status: action.status });
      });
    }
  }, [onArtifactDelete, onArtifactUpdate]);

  // Empty state
  const emptyState = (
    <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
      <p className="text-gray-500">No items to display</p>
    </div>
  );

  return (
    <DataTable
      columns={columns}
      data={data}
      onRowClick={onArtifactClick}
      onBulkAction={handleBulkAction}
      emptyState={emptyState}
      artifactType={artifactType}
      initialView="table"
      enableSelection={true}
      enableExport={true}
      enableViewToggle={false}
      enableColumnCustomization={true}
    />
  );
}

// Helper to create column config from attribute
function createColumnFromAttribute(attr) {
  const col = {
    id: attr.id,
    header: attr.name,
    accessor: (row) => row.values?.[attr.id],
    sortable: true,
    type: attr.type,
  };

  switch (attr.type) {
    case 'select':
      col.filterType = 'select';
      col.options = attr.options || [];
      break;
    case 'date':
      col.width = '120px';
      break;
    case 'number':
      col.width = '100px';
      break;
    case 'tags':
      col.maxLength = 40;
      break;
    case 'richtext':
      col.maxLength = 80;
      col.visible = false;
      break;
    case 'checkbox':
    case 'boolean':
      col.type = 'boolean';
      col.width = '80px';
      break;
    case 'url':
      col.maxLength = 40;
      break;
    default:
      col.maxLength = 50;
  }

  return col;
}

export default TableView;
