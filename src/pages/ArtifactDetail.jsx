import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import {
  ChevronRight,
  CheckCircle2,
  Circle,
  Clock,
  AlertTriangle,
  Lightbulb,
  Link2,
  MessageSquare,
  Bot,
  User,
  ExternalLink,
  Edit,
  Trash2,
  File,
} from 'lucide-react';
import { useArtifacts, useArtifactTypes, useRelationships } from '../data/store';

const toPascalCase = (str) => {
  return (str || '')
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

function ArtifactDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getArtifact, addComment, deleteArtifact } = useArtifacts();
  const { getArtifactType } = useArtifactTypes();
  const { getRelationshipsForArtifact, getRelatedArtifacts, relationshipTypes } = useRelationships();

  const [newComment, setNewComment] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const artifact = getArtifact(id);
  const artifactType = artifact ? getArtifactType(artifact.typeId) : null;
  const relationships = artifact ? getRelationshipsForArtifact(artifact.id) : [];
  const relatedArtifacts = artifact ? getRelatedArtifacts(artifact.id) : [];

  if (!artifact) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Artifact not found.</p>
          <Link to="/" className="text-primary-600 hover:text-primary-700">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const Icon = artifactType ? LucideIcons[toPascalCase(artifactType.icon)] || LucideIcons.File : LucideIcons.File;

  const getStatusStyle = (statusId) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === statusId);
    if (statusDef) {
      return { backgroundColor: statusDef.color, color: '#fff' };
    }
    return { backgroundColor: '#6B7280', color: '#fff' };
  };

  const getStatusName = (statusId) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === statusId);
    return statusDef?.name || statusId;
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    addComment(artifact.id, {
      user: 'You',
      message: newComment,
      isAI: false,
    });
    setNewComment('');
  };

  const handleDelete = () => {
    deleteArtifact(artifact.id);
    navigate(`/artifacts/${artifact.typeId}`);
  };

  // Group relationships by type
  const groupedRelationships = relationships.reduce((acc, rel) => {
    const relType = relationshipTypes.find(t => t.id === rel.typeId);
    const relTypeName = relType?.name || 'Related';
    if (!acc[relTypeName]) acc[relTypeName] = [];

    const isSource = rel.sourceId === artifact.id;
    const otherId = isSource ? rel.targetId : rel.sourceId;
    const otherArtifact = relatedArtifacts.find(a => a.id === otherId);

    if (otherArtifact) {
      acc[relTypeName].push({
        ...otherArtifact,
        direction: isSource ? 'outgoing' : 'incoming',
      });
    }
    return acc;
  }, {});

  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-gray-700">Dashboard</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to={`/artifacts/${artifact.typeId}`} className="hover:text-gray-700">
          {artifactType?.namePlural || 'Artifacts'}
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{artifact.id}</span>
      </nav>

      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${artifactType?.color || '#6B7280'}20` }}
            >
              <Icon className="w-6 h-6" style={{ color: artifactType?.color || '#6B7280' }} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: artifactType?.color || '#6B7280' }}
                >
                  {artifactType?.name?.toUpperCase() || 'ARTIFACT'}
                </span>
                {artifact.status && (
                  <span
                    className="px-3 py-1 rounded-full text-sm font-medium"
                    style={getStatusStyle(artifact.status)}
                  >
                    {getStatusName(artifact.status)}
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                {artifact.id}: {artifact.values?.title || 'Untitled'}
              </h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span>Created: {new Date(artifact.createdAt).toLocaleDateString()}</span>
                <span>Updated: {new Date(artifact.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to={`/artifacts/${artifact.typeId}/${artifact.id}/edit`}
              className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium text-sm hover:bg-primary-600 transition-colors"
            >
              <Edit className="w-4 h-4" />
              Edit
            </Link>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium text-sm hover:bg-red-100 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Attribute Values */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Details</h2>
            <div className="space-y-4">
              {artifactType?.attributes?.map(attr => {
                const value = artifact.values?.[attr.id];
                if (!value) return null;

                return (
                  <div key={attr.id}>
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      {attr.name}
                    </label>
                    <div className="text-slate-900">
                      {attr.type === 'tags' && Array.isArray(value) ? (
                        <div className="flex flex-wrap gap-2">
                          {value.map((tag, i) => (
                            <span key={i} className="px-2 py-1 bg-gray-100 rounded text-sm">
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : attr.type === 'checkbox' ? (
                        <span>{value ? 'Yes' : 'No'}</span>
                      ) : attr.type === 'richtext' ? (
                        <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                          {value}
                        </div>
                      ) : (
                        <span>{String(value)}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Artifacts */}
          {Object.keys(groupedRelationships).length > 0 && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Link2 className="w-5 h-5 text-primary-500" />
                Related Artifacts
              </h2>

              <div className="space-y-4">
                {Object.entries(groupedRelationships).map(([relationType, artifacts]) => (
                  <div key={relationType}>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      {relationType}
                    </h3>
                    <div className="space-y-2">
                      {artifacts.map(related => {
                        const relType = getArtifactType(related.typeId);
                        const RelIcon = relType ? LucideIcons[toPascalCase(relType.icon)] || LucideIcons.File : LucideIcons.File;

                        return (
                          <Link
                            key={related.id}
                            to={`/artifact/${related.id}`}
                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: `${relType?.color || '#6B7280'}20` }}
                            >
                              <RelIcon className="w-4 h-4" style={{ color: relType?.color || '#6B7280' }} />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-slate-900">{related.id}</p>
                              <p className="text-xs text-gray-500">{related.values?.title || 'Untitled'}</p>
                            </div>
                            <span className="text-xs text-gray-400">
                              {related.direction === 'incoming' ? '←' : '→'}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Attachments */}
          {artifact.attachments?.length > 0 && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Attachments</h2>
              <div className="space-y-2">
                {artifact.attachments.map(file => (
                  <div key={file.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <File className="w-5 h-5 text-gray-400" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{file.name}</p>
                      <p className="text-xs text-gray-500">
                        {file.size ? `${(file.size / 1024).toFixed(1)} KB` : 'Unknown size'}
                      </p>
                    </div>
                    {file.url && (
                      <a
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comments */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary-500" />
              Comments ({artifact.comments?.length || 0})
            </h2>

            {artifact.comments?.length > 0 ? (
              <div className="space-y-4 mb-4">
                {artifact.comments.map((comment, index) => (
                  <div key={comment.id || index} className="flex gap-3">
                    <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
                      comment.isAI
                        ? 'bg-gradient-to-br from-primary-500 to-accent-500'
                        : 'bg-gray-100'
                    }`}>
                      {comment.isAI ? (
                        <Bot className="w-5 h-5 text-white" />
                      ) : (
                        <User className="w-5 h-5 text-gray-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900 text-sm">{comment.user}</span>
                        {comment.isAI && (
                          <span className="text-xs bg-primary-100 text-primary-700 px-1.5 py-0.5 rounded">AI</span>
                        )}
                        <span className="text-xs text-gray-400">
                          {comment.createdAt ? new Date(comment.createdAt).toLocaleString() : 'Just now'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mt-1">{comment.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 mb-4">No comments yet.</p>
            )}

            <div className="border-t border-gray-100 pt-4">
              <textarea
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                rows={3}
              />
              <div className="flex justify-end mt-2">
                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="px-4 py-2 bg-primary-500 text-white rounded-lg font-medium text-sm hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post Comment
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Actions</h2>
            <div className="space-y-2">
              <Link
                to={`/artifacts/${artifact.typeId}/${artifact.id}/edit`}
                className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-primary-500 text-white rounded-lg font-medium text-sm hover:bg-primary-600 transition-colors"
              >
                <Edit className="w-4 h-4" />
                Edit {artifactType?.name || 'Artifact'}
              </Link>
              <Link
                to="/knowledge-graph"
                className="flex items-center justify-center gap-2 w-full px-4 py-2 border border-gray-200 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors"
              >
                View in Graph
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Metadata */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Metadata</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">ID</span>
                <span className="font-mono text-slate-900">{artifact.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Type</span>
                <span className="text-slate-900">{artifactType?.name || 'Unknown'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Created</span>
                <span className="text-slate-900">{new Date(artifact.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Updated</span>
                <span className="text-slate-900">{new Date(artifact.updatedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Relationships</span>
                <span className="text-slate-900">{relationships.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Attachments</span>
                <span className="text-slate-900">{artifact.attachments?.length || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Delete Artifact</h3>
            <p className="text-gray-600 mb-4">
              Are you sure you want to delete "{artifact.values?.title || artifact.id}"? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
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

export default ArtifactDetail;
