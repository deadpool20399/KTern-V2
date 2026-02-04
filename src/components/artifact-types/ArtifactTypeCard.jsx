import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import { useState } from 'react';

const toPascalCase = (str) => {
  return str
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

function ArtifactTypeCard({ artifactType, onDelete }) {
  const [showMenu, setShowMenu] = useState(false);

  const Icon = LucideIcons[toPascalCase(artifactType.icon)] || LucideIcons.File;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${artifactType.color}20` }}
          >
            <Icon className="w-6 h-6" style={{ color: artifactType.color }} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{artifactType.name}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{artifactType.description}</p>
            <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
              <span>{artifactType.artifactCount || 0} artifacts</span>
              <span>{artifactType.attributes?.length || 0} attributes</span>
              {artifactType.hasStatusWorkflow && (
                <span>{artifactType.statusWorkflow?.length || 0}-step workflow</span>
              )}
            </div>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 z-20 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1">
                <Link
                  to={`/artifacts/${artifactType.id}`}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowMenu(false)}
                >
                  <Eye className="w-4 h-4" />
                  View Artifacts
                </Link>
                <Link
                  to={`/settings/artifact-types/${artifactType.id}/edit`}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowMenu(false)}
                >
                  <Edit className="w-4 h-4" />
                  Edit Type
                </Link>
                {!artifactType.isSystemDefault && (
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      onDelete?.(artifactType.id);
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Type
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Preview of attributes */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 mb-2">Attributes:</p>
        <div className="flex flex-wrap gap-1">
          {(artifactType.attributes || []).slice(0, 5).map((attr) => (
            <span
              key={attr.id}
              className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
            >
              {attr.name}
            </span>
          ))}
          {(artifactType.attributes?.length || 0) > 5 && (
            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
              +{artifactType.attributes.length - 5} more
            </span>
          )}
        </div>
      </div>

      {/* Status workflow preview */}
      {artifactType.hasStatusWorkflow && artifactType.statusWorkflow?.length > 0 && (
        <div className="mt-3">
          <p className="text-xs text-gray-400 mb-2">Status workflow:</p>
          <div className="flex items-center gap-1 flex-wrap">
            {artifactType.statusWorkflow.map((status, index) => (
              <div key={status.id} className="flex items-center">
                <span
                  className="px-2 py-0.5 text-xs rounded text-white"
                  style={{ backgroundColor: status.color }}
                >
                  {status.name}
                </span>
                {index < artifactType.statusWorkflow.length - 1 && (
                  <span className="mx-1 text-gray-300">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ArtifactTypeCard;
