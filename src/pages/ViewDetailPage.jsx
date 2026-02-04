import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { ArrowLeft, Plus, Settings } from 'lucide-react';
import { useViews, useArtifacts, useArtifactTypes } from '../data/store';
import { ViewContainer, ViewToolbar, ViewSelector, SaveViewModal } from '../components/views';
import { DataTableFilters } from '../components/data-table';

const toPascalCase = (str) => {
  return (str || '')
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

function ViewDetailPage() {
  const { viewId } = useParams();
  const navigate = useNavigate();
  const { views, getView, updateView, deleteView, duplicateView, addToRecent } = useViews();
  const { updateArtifact, deleteArtifact } = useArtifacts();
  const { getArtifactType } = useArtifactTypes();

  const [currentView, setCurrentView] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Load view
  useEffect(() => {
    const view = getView(viewId);
    if (view) {
      setCurrentView(view);
      addToRecent(viewId);
    }
  }, [viewId, getView, addToRecent]);

  // Get artifact type
  const artifactType = currentView?.artifactTypes?.length === 1
    ? getArtifactType(currentView.artifactTypes[0])
    : null;

  // Handle view changes (filters, grouping, etc.)
  const handleViewChange = useCallback((updatedView) => {
    setCurrentView(updatedView);
    // Auto-save view changes
    if (updatedView.id) {
      updateView(updatedView.id, updatedView);
    }
  }, [updateView]);

  // Handle artifact click
  const handleArtifactClick = useCallback((artifact) => {
    navigate(`/artifact/${artifact.id}`);
  }, [navigate]);

  // Handle artifact update
  const handleArtifactUpdate = useCallback((artifactId, updates) => {
    updateArtifact({ id: artifactId, ...updates });
  }, [updateArtifact]);

  // Handle artifact delete
  const handleArtifactDelete = useCallback((artifactId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      deleteArtifact(artifactId);
    }
  }, [deleteArtifact]);

  // Handle view delete
  const handleDeleteView = useCallback(() => {
    if (window.confirm('Are you sure you want to delete this view?')) {
      deleteView(viewId);
      navigate('/views');
    }
  }, [viewId, deleteView, navigate]);

  // Handle duplicate
  const handleDuplicateView = useCallback(() => {
    const newView = duplicateView(viewId);
    if (newView) {
      navigate(`/view/${newView.id}`);
    }
  }, [viewId, duplicateView, navigate]);

  // Handle export
  const handleExport = useCallback((format) => {
    // Export functionality is handled by the view container
    console.log('Export', format);
  }, []);

  // Handle select different view
  const handleSelectView = useCallback((view) => {
    navigate(`/view/${view.id}`);
  }, [navigate]);

  // Active filters count
  const activeFiltersCount = currentView?.filters?.filter(f => f.isActive !== false).length || 0;

  if (!currentView) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-gray-500">View not found.</p>
          <Link to="/views" className="text-primary-600 hover:text-primary-700 mt-2 inline-block">
            Go to Views
          </Link>
        </div>
      </div>
    );
  }

  const ViewIcon = LucideIcons[toPascalCase(currentView.icon || 'layout-grid')] || LucideIcons.LayoutGrid;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/views')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${currentView.color}20` }}
          >
            <ViewIcon className="w-6 h-6" style={{ color: currentView.color }} />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">{currentView.name}</h1>
              <ViewSelector
                currentView={currentView}
                onSelectView={handleSelectView}
                onCreateView={() => setShowSaveModal(true)}
              />
            </div>
            {currentView.description && (
              <p className="text-gray-500">{currentView.description}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {artifactType && (
            <Link
              to={`/artifacts/${artifactType.id}/new`}
              className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Create {artifactType.name}
            </Link>
          )}
          <button
            onClick={() => {
              setIsEditing(true);
              setShowSaveModal(true);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Settings className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      {/* View Toolbar */}
      <div className="mb-4">
        <ViewToolbar
          view={currentView}
          onViewChange={handleViewChange}
          onSaveView={() => setShowSaveModal(true)}
          onDeleteView={handleDeleteView}
          onDuplicateView={handleDuplicateView}
          onExport={handleExport}
          showFilters={showFilters}
          onToggleFilters={() => setShowFilters(!showFilters)}
          activeFiltersCount={activeFiltersCount}
          artifactType={artifactType}
        />
      </div>

      {/* View Container */}
      <ViewContainer
        view={currentView}
        onViewChange={handleViewChange}
        onArtifactClick={handleArtifactClick}
        onArtifactUpdate={handleArtifactUpdate}
        onArtifactDelete={handleArtifactDelete}
      />

      {/* Save View Modal */}
      <SaveViewModal
        isOpen={showSaveModal}
        onClose={() => {
          setShowSaveModal(false);
          setIsEditing(false);
        }}
        onSave={(savedView) => {
          setShowSaveModal(false);
          setIsEditing(false);
          if (!isEditing && savedView.id !== currentView.id) {
            navigate(`/view/${savedView.id}`);
          }
        }}
        editView={isEditing ? currentView : null}
        currentFilters={currentView.filters}
        currentSort={currentView.sort}
        currentConfig={currentView.config}
      />
    </div>
  );
}

export default ViewDetailPage;
