import { useState, useMemo, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Plus, Search, Filter } from 'lucide-react';
import { useArtifactTypes, useArtifacts } from '../data/store';
import { DataTable } from '../components/data-table';

const toPascalCase = (str) => {
  return (str || '')
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

function ArtifactListPage() {
  const { typeId } = useParams();
  const navigate = useNavigate();
  const { getArtifactType } = useArtifactTypes();
  const { artifacts, deleteArtifact, updateArtifact, isLoading } = useArtifacts(typeId);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const artifactType = getArtifactType(typeId);

  // Build columns from artifact type attributes
  const columns = useMemo(() => {
    if (!artifactType) return [];

    const cols = [
      {
        id: 'id',
        header: 'ID',
        accessor: (row) => row.id,
        width: '100px',
        minWidth: '80px',
        essential: true,
        sortable: true,
      },
    ];

    // Add status column if workflow enabled
    if (artifactType.hasStatusWorkflow) {
      cols.push({
        id: 'status',
        header: 'Status',
        accessor: (row) => row.status,
        width: '120px',
        minWidth: '100px',
        essential: true,
        sortable: true,
        filterType: 'select',
      });
    }

    // Add title column (usually first attribute)
    const titleAttr = artifactType.attributes?.find(a => a.id === 'title');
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

    // Add other attribute columns
    artifactType.attributes?.forEach((attr) => {
      if (attr.id === 'title') return; // Already added

      const col = {
        id: attr.id,
        header: attr.name,
        accessor: (row) => row.values?.[attr.id],
        sortable: true,
        essential: false,
        type: attr.type,
      };

      // Configure based on attribute type
      switch (attr.type) {
        case 'select':
          col.filterType = 'select';
          col.options = attr.options || [];
          break;
        case 'date':
          col.type = 'date';
          col.width = '120px';
          break;
        case 'number':
          col.type = 'number';
          col.width = '100px';
          break;
        case 'tags':
          col.maxLength = 40;
          break;
        case 'richtext':
          col.maxLength = 80;
          col.visible = false; // Hide rich text by default
          break;
        case 'checkbox':
        case 'boolean':
          col.type = 'boolean';
          col.width = '80px';
          break;
        case 'url':
          col.type = 'url';
          col.maxLength = 40;
          break;
        default:
          col.maxLength = 50;
      }

      cols.push(col);
    });

    // Add updated date column
    cols.push({
      id: 'updatedAt',
      header: 'Updated',
      accessor: (row) => row.updatedAt,
      type: 'date',
      width: '120px',
      minWidth: '100px',
      essential: true,
      sortable: true,
    });

    return cols;
  }, [artifactType]);

  // Pre-filter data based on search and status
  const filteredData = useMemo(() => {
    return artifacts.filter(artifact => {
      // Status filter
      if (statusFilter && artifact.status !== statusFilter) {
        return false;
      }

      // Search filter
      if (searchQuery) {
        const lowerQuery = searchQuery.toLowerCase();
        const values = artifact.values || {};
        const searchableText = Object.values(values)
          .filter(v => typeof v === 'string')
          .join(' ')
          .toLowerCase();

        if (!searchableText.includes(lowerQuery) && !artifact.id.toLowerCase().includes(lowerQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [artifacts, statusFilter, searchQuery]);

  // Handle row click - navigate to detail
  const handleRowClick = useCallback((row) => {
    navigate(`/artifact/${row.id}`);
  }, [navigate]);

  // Handle bulk actions
  const handleBulkAction = useCallback((action, selectedIds) => {
    if (action.type === 'delete') {
      if (window.confirm(`Are you sure you want to delete ${selectedIds.length} items?`)) {
        selectedIds.forEach(id => deleteArtifact(id));
      }
    } else if (action.type === 'changeStatus') {
      selectedIds.forEach(id => {
        const artifact = artifacts.find(a => a.id === id);
        if (artifact) {
          updateArtifact(id, { status: action.status });
        }
      });
    }
  }, [artifacts, deleteArtifact, updateArtifact]);

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-96">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!artifactType) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-gray-500">Artifact type not found.</p>
          <Link to="/" className="text-primary-600 hover:text-primary-700 mt-2 inline-block">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const Icon = LucideIcons[toPascalCase(artifactType.icon)] || LucideIcons.File;

  // Empty state component
  const emptyState = (
    <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
      {artifacts.length === 0 ? (
        <>
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: `${artifactType.color}20` }}
          >
            <Icon className="w-8 h-8" style={{ color: artifactType.color }} />
          </div>
          <p className="text-gray-500 mb-4">No {artifactType.namePlural.toLowerCase()} yet.</p>
          <Link
            to={`/artifacts/${typeId}/new`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Your First {artifactType.name}
          </Link>
        </>
      ) : (
        <>
          <p className="text-gray-500">No matching {artifactType.namePlural.toLowerCase()} found.</p>
          <button
            onClick={() => { setSearchQuery(''); setStatusFilter(''); }}
            className="text-primary-600 hover:text-primary-700 mt-2"
          >
            Clear filters
          </button>
        </>
      )}
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${artifactType.color}20` }}
          >
            <Icon className="w-6 h-6" style={{ color: artifactType.color }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{artifactType.namePlural}</h1>
            <p className="text-gray-500">{artifacts.length} total artifacts</p>
          </div>
        </div>
        <Link
          to={`/artifacts/${typeId}/new`}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create {artifactType.name}
        </Link>
      </div>

      {/* Search and Status Quick Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${artifactType.namePlural.toLowerCase()}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {artifactType.hasStatusWorkflow && artifactType.statusWorkflow?.length > 0 && (
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
              >
                <option value="">All Statuses</option>
                {artifactType.statusWorkflow.map((status) => (
                  <option key={status.id} value={status.id}>
                    {status.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Status pills for quick filter */}
        {artifactType.hasStatusWorkflow && artifactType.statusWorkflow?.length > 0 && (
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100 flex-wrap">
            <button
              onClick={() => setStatusFilter('')}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                !statusFilter
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All ({artifacts.length})
            </button>
            {artifactType.statusWorkflow.map((status) => {
              const count = artifacts.filter(a => a.status === status.id).length;
              return (
                <button
                  key={status.id}
                  onClick={() => setStatusFilter(status.id)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    statusFilter === status.id
                      ? 'text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  style={statusFilter === status.id ? { backgroundColor: status.color } : {}}
                >
                  {status.name} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filteredData}
        onRowClick={handleRowClick}
        onBulkAction={handleBulkAction}
        emptyState={emptyState}
        artifactType={artifactType}
        enableSelection={true}
        enableExport={true}
        enableViewToggle={true}
        enableColumnCustomization={true}
      />
    </div>
  );
}

export default ArtifactListPage;
