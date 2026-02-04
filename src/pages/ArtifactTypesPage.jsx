import { Link } from 'react-router-dom';
import { Plus, Settings, AlertTriangle } from 'lucide-react';
import { useArtifactTypes } from '../data/store';
import ArtifactTypeCard from '../components/artifact-types/ArtifactTypeCard';
import { useState } from 'react';

function ArtifactTypesPage() {
  const { artifactTypes, deleteArtifactType, isLoading } = useArtifactTypes();
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleDelete = (typeId) => {
    setDeleteConfirm(typeId);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteArtifactType(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-96">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  const typeToDelete = artifactTypes.find(t => t.id === deleteConfirm);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Artifact Types</h1>
          <p className="text-gray-500 mt-1">
            Define the types of artifacts you want to track in your project.
          </p>
        </div>
        <Link
          to="/settings/artifact-types/new"
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create New Type
        </Link>
      </div>

      {/* Info banner */}
      <div className="bg-primary-50 border border-primary-100 rounded-lg p-4 mb-6">
        <p className="text-sm text-primary-800">
          <strong>Artifact Types</strong> define the structure of items in your project.
          Each type has custom attributes, optional status workflows, and can be connected
          to other artifacts through relationships.
        </p>
      </div>

      {/* Types Grid */}
      <div className="space-y-4">
        {artifactTypes.map((type) => (
          <ArtifactTypeCard
            key={type.id}
            artifactType={type}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {artifactTypes.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
          <p className="text-gray-500 mb-4">No artifact types defined yet.</p>
          <Link
            to="/settings/artifact-types/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Your First Artifact Type
          </Link>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && typeToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Delete Artifact Type</h3>
                <p className="text-sm text-gray-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              Are you sure you want to delete <strong>{typeToDelete.name}</strong>?
              {typeToDelete.artifactCount > 0 && (
                <span className="block mt-2 text-red-600">
                  Warning: This will also delete {typeToDelete.artifactCount} artifact(s) of this type.
                </span>
              )}
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArtifactTypesPage;
