import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Table2,
  LayoutGrid,
  List,
  Calendar,
  GitBranch,
  Grid3X3,
  BarChart3,
  Clock,
  Star,
  MoreHorizontal,
  Copy,
  Trash2,
  Edit,
  Eye,
  Filter,
  Globe,
  Lock,
} from 'lucide-react';
import { useViews, useArtifactTypes } from '../data/store';
import SaveViewModal from '../components/views/SaveViewModal';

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
  kanban: 'Kanban',
  list: 'List',
  timeline: 'Timeline',
  calendar: 'Calendar',
  wbs: 'WBS',
  matrix: 'Matrix',
  dashboard: 'Dashboard',
};

function ViewsPage() {
  const navigate = useNavigate();
  const { views, deleteView, duplicateView, toggleFavorite, isFavorite } = useViews();
  const { artifactTypes } = useArtifactTypes();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [artifactTypeFilter, setArtifactTypeFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingView, setEditingView] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  // Filter views
  const filteredViews = useMemo(() => {
    return views.filter(view => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!view.name.toLowerCase().includes(query) &&
            !view.description?.toLowerCase().includes(query)) {
          return false;
        }
      }

      // Type filter
      if (typeFilter && view.type !== typeFilter) {
        return false;
      }

      // Artifact type filter
      if (artifactTypeFilter) {
        if (!view.artifactTypes.includes(artifactTypeFilter) && view.artifactTypes.length > 0) {
          return false;
        }
      }

      return true;
    });
  }, [views, searchQuery, typeFilter, artifactTypeFilter]);

  // Group by favorites
  const favoriteViews = filteredViews.filter(v => isFavorite(v.id));
  const otherViews = filteredViews.filter(v => !isFavorite(v.id));

  const handleOpenView = (view) => {
    // Navigate to the artifact list page with this view
    if (view.artifactTypes.length === 1) {
      navigate(`/artifacts/${view.artifactTypes[0]}?view=${view.id}`);
    } else {
      // For multi-type views, go to a generic views page
      navigate(`/view/${view.id}`);
    }
  };

  const handleDeleteView = (viewId) => {
    if (window.confirm('Are you sure you want to delete this view?')) {
      deleteView(viewId);
    }
  };

  const handleDuplicateView = (viewId) => {
    const newView = duplicateView(viewId);
    if (newView) {
      setEditingView(newView);
      setShowCreateModal(true);
    }
  };

  const getArtifactTypeNames = (typeIds) => {
    if (!typeIds || typeIds.length === 0) return 'All types';
    return typeIds
      .map(id => artifactTypes.find(t => t.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Views</h1>
          <p className="text-gray-500">{views.length} views available</p>
        </div>
        <button
          onClick={() => {
            setEditingView(null);
            setShowCreateModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create View
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Search */}
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search views..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* View type filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            >
              <option value="">All View Types</option>
              {Object.entries(VIEW_TYPE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          {/* Artifact type filter */}
          <select
            value={artifactTypeFilter}
            onChange={(e) => setArtifactTypeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
          >
            <option value="">All Artifact Types</option>
            {artifactTypes.map((type) => (
              <option key={type.id} value={type.id}>{type.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Favorite Views */}
      {favoriteViews.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            Favorites
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favoriteViews.map((view) => (
              <ViewCard
                key={view.id}
                view={view}
                onOpen={() => handleOpenView(view)}
                onEdit={() => {
                  setEditingView(view);
                  setShowCreateModal(true);
                }}
                onDuplicate={() => handleDuplicateView(view.id)}
                onDelete={() => handleDeleteView(view.id)}
                onToggleFavorite={() => toggleFavorite(view.id)}
                isFavorite={true}
                getArtifactTypeNames={getArtifactTypeNames}
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Views */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          {favoriteViews.length > 0 ? 'All Views' : 'Views'}
        </h2>
        {otherViews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherViews.map((view) => (
              <ViewCard
                key={view.id}
                view={view}
                onOpen={() => handleOpenView(view)}
                onEdit={() => {
                  setEditingView(view);
                  setShowCreateModal(true);
                }}
                onDuplicate={() => handleDuplicateView(view.id)}
                onDelete={() => handleDeleteView(view.id)}
                onToggleFavorite={() => toggleFavorite(view.id)}
                isFavorite={false}
                getArtifactTypeNames={getArtifactTypeNames}
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
            {views.length === 0 ? (
              <>
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 mb-4">No views created yet</p>
                <button
                  onClick={() => {
                    setEditingView(null);
                    setShowCreateModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Create Your First View
                </button>
              </>
            ) : (
              <>
                <p className="text-gray-500">No views match your filters</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setTypeFilter('');
                    setArtifactTypeFilter('');
                  }}
                  className="text-primary-600 hover:text-primary-700 mt-2"
                >
                  Clear filters
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <SaveViewModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setEditingView(null);
        }}
        onSave={(view) => {
          setShowCreateModal(false);
          setEditingView(null);
        }}
        editView={editingView}
      />
    </div>
  );
}

// View Card Component
function ViewCard({
  view,
  onOpen,
  onEdit,
  onDuplicate,
  onDelete,
  onToggleFavorite,
  isFavorite,
  getArtifactTypeNames,
  activeMenu,
  setActiveMenu,
}) {
  const Icon = VIEW_TYPE_ICONS[view.type] || Table2;
  const isMenuOpen = activeMenu === view.id;

  return (
    <div
      className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow cursor-pointer group"
      onClick={onOpen}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${view.color}20` }}
        >
          <Icon className="w-5 h-5" style={{ color: view.color }} />
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Star
              className={`w-4 h-4 ${
                isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 group-hover:text-gray-400'
              }`}
            />
          </button>
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveMenu(isMenuOpen ? null : view.id);
              }}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </button>
            {isMenuOpen && (
              <div
                className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl border border-gray-200 shadow-lg z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-1">
                  <button
                    onClick={() => {
                      onEdit();
                      setActiveMenu(null);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      onDuplicate();
                      setActiveMenu(null);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    <Copy className="w-4 h-4" />
                    Duplicate
                  </button>
                  <div className="my-1 border-t border-gray-100" />
                  <button
                    onClick={() => {
                      onDelete();
                      setActiveMenu(null);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <h3 className="font-semibold text-slate-900 mb-1">{view.name}</h3>
      {view.description && (
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{view.description}</p>
      )}

      <div className="flex items-center gap-3 text-xs text-gray-400">
        <span className="px-2 py-0.5 bg-gray-100 rounded text-gray-600">
          {VIEW_TYPE_LABELS[view.type]}
        </span>
        <span>{getArtifactTypeNames(view.artifactTypes)}</span>
      </div>

      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-400">
        {view.isShared ? (
          <span className="flex items-center gap-1">
            <Globe className="w-3 h-3" />
            Shared
          </span>
        ) : (
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3" />
            Private
          </span>
        )}
        <span>•</span>
        <span>{view.artifactCount || 0} items</span>
      </div>
    </div>
  );
}

export default ViewsPage;
