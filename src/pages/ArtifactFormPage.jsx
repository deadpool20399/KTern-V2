import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { ArrowLeft, Upload, X, File, Trash2 } from 'lucide-react';
import { useArtifactTypes, useArtifacts, useRelationships } from '../data/store';
import { DynamicField } from '../components/form-fields';

const toPascalCase = (str) => {
  return (str || '')
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

function ArtifactFormPage() {
  const navigate = useNavigate();
  const { typeId, artifactId } = useParams();
  const isEditing = !!artifactId;

  const { getArtifactType } = useArtifactTypes();
  const { addArtifact, updateArtifact, getArtifact, addAttachment, removeAttachment } = useArtifacts();
  const { relationships, addRelationship, deleteRelationship, allArtifacts } = useRelationships();

  const artifactType = getArtifactType(typeId);

  const [values, setValues] = useState({});
  const [status, setStatus] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [linkedArtifacts, setLinkedArtifacts] = useState([]);
  const [errors, setErrors] = useState({});
  const [showLinkModal, setShowLinkModal] = useState(false);

  // Load existing artifact if editing
  useEffect(() => {
    if (isEditing && artifactId) {
      const existing = getArtifact(artifactId);
      if (existing) {
        setValues(existing.values || {});
        setStatus(existing.status || '');
        setAttachments(existing.attachments || []);

        // Load linked artifacts
        const rels = relationships.filter(
          r => r.sourceId === artifactId || r.targetId === artifactId
        );
        const linked = rels.map(r => ({
          relationshipId: r.id,
          artifactId: r.sourceId === artifactId ? r.targetId : r.sourceId,
          direction: r.sourceId === artifactId ? 'outgoing' : 'incoming',
          typeId: r.typeId,
        }));
        setLinkedArtifacts(linked);
      }
    } else if (artifactType?.defaultStatus) {
      setStatus(artifactType.defaultStatus);
    }
  }, [isEditing, artifactId, getArtifact, artifactType, relationships]);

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

  const handleValueChange = (attrId, value) => {
    setValues(prev => ({ ...prev, [attrId]: value }));
    // Clear error when field is modified
    if (errors[attrId]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[attrId];
        return newErrors;
      });
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const newAttachment = {
        id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        type: file.type,
        size: file.size,
        // In a real app, you'd upload to a server and get a URL
        url: URL.createObjectURL(file),
      };
      setAttachments(prev => [...prev, newAttachment]);
    });
  };

  const handleRemoveAttachment = (attachmentId) => {
    setAttachments(prev => prev.filter(a => a.id !== attachmentId));
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const validate = () => {
    const newErrors = {};

    artifactType.attributes.forEach((attr) => {
      if (attr.required && !values[attr.id]) {
        newErrors[attr.id] = `${attr.name} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const artifactData = {
      values,
      status: artifactType.hasStatusWorkflow ? status : null,
      attachments,
    };

    if (isEditing) {
      updateArtifact({ id: artifactId, ...artifactData });
      navigate(`/artifact/${artifactId}`);
    } else {
      const newArtifact = addArtifact(artifactData, artifactType);
      navigate(`/artifact/${newArtifact.id}`);
    }
  };

  const handleAddLink = (targetArtifactId, relationshipTypeId) => {
    if (isEditing) {
      addRelationship({
        typeId: relationshipTypeId,
        sourceId: artifactId,
        targetId: targetArtifactId,
      });
      setLinkedArtifacts(prev => [
        ...prev,
        {
          relationshipId: `temp-${Date.now()}`,
          artifactId: targetArtifactId,
          direction: 'outgoing',
          typeId: relationshipTypeId,
        },
      ]);
    }
    setShowLinkModal(false);
  };

  const handleRemoveLink = (relationshipId) => {
    deleteRelationship(relationshipId);
    setLinkedArtifacts(prev => prev.filter(l => l.relationshipId !== relationshipId));
  };

  // Get available artifacts for linking (excluding current)
  const availableArtifacts = allArtifacts?.filter(a => a.id !== artifactId) || [];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Link
          to={isEditing ? `/artifact/${artifactId}` : `/artifacts/${typeId}`}
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${artifactType.color}20` }}
          >
            <Icon className="w-5 h-5" style={{ color: artifactType.color }} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isEditing ? `Edit ${artifactType.name}` : `Create New ${artifactType.name}`}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Main form fields */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="space-y-4">
            {artifactType.attributes.map((attr) => (
              <DynamicField
                key={attr.id}
                attribute={attr}
                value={values[attr.id]}
                onChange={(value) => handleValueChange(attr.id, value)}
                error={errors[attr.id]}
              />
            ))}
          </div>
        </div>

        {/* Status */}
        {artifactType.hasStatusWorkflow && artifactType.statusWorkflow?.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Status</h2>
            <div className="flex flex-wrap gap-2">
              {artifactType.statusWorkflow.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStatus(s.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    status === s.id
                      ? 'text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  style={status === s.id ? { backgroundColor: s.color } : {}}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* File Attachments */}
        {artifactType.allowFileAttachments && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">File Attachments</h2>
              <label className="flex items-center gap-2 px-3 py-1.5 text-sm text-primary-600 hover:bg-primary-50 rounded-lg cursor-pointer">
                <Upload className="w-4 h-4" />
                Upload Files
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {attachments.length > 0 ? (
              <div className="space-y-2">
                {attachments.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <File className="w-5 h-5 text-gray-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveAttachment(file.id)}
                      className="p-1 text-gray-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">
                  Drag files here or click "Upload Files" to add attachments
                </p>
              </div>
            )}
          </div>
        )}

        {/* Linked Artifacts (only when editing) */}
        {isEditing && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Linked Artifacts</h2>
              <button
                type="button"
                onClick={() => setShowLinkModal(true)}
                className="flex items-center gap-1 px-3 py-1.5 text-sm text-primary-600 hover:bg-primary-50 rounded-lg"
              >
                + Add Link
              </button>
            </div>

            {linkedArtifacts.length > 0 ? (
              <div className="space-y-2">
                {linkedArtifacts.map((link) => {
                  const linkedArtifact = availableArtifacts.find(a => a.id === link.artifactId);
                  const linkedType = linkedArtifact ? getArtifactType(linkedArtifact.typeId) : null;

                  return (
                    <div
                      key={link.relationshipId}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      {linkedType && (
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${linkedType.color}20` }}
                        >
                          {(() => {
                            const LinkedIcon = LucideIcons[toPascalCase(linkedType.icon)] || LucideIcons.File;
                            return <LinkedIcon className="w-4 h-4" style={{ color: linkedType.color }} />;
                          })()}
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">
                          {link.artifactId}
                        </p>
                        <p className="text-xs text-gray-500">
                          {linkedArtifact?.values?.title || 'Unknown'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveLink(link.relationshipId)}
                        className="p-1 text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                No linked artifacts. Click "Add Link" to connect related artifacts.
              </p>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Link
            to={isEditing ? `/artifact/${artifactId}` : `/artifacts/${typeId}`}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600"
          >
            {isEditing ? 'Save Changes' : `Create ${artifactType.name}`}
          </button>
        </div>
      </form>

      {/* Link Artifact Modal */}
      {showLinkModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Link Artifact</h3>
            <div className="space-y-2">
              {availableArtifacts.slice(0, 20).map((artifact) => {
                const type = getArtifactType(artifact.typeId);
                const ArtifactIcon = type ? LucideIcons[toPascalCase(type.icon)] || LucideIcons.File : LucideIcons.File;

                return (
                  <button
                    key={artifact.id}
                    type="button"
                    onClick={() => handleAddLink(artifact.id, 'rel-type-related-to')}
                    className="flex items-center gap-3 w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 text-left"
                  >
                    {type && (
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${type.color}20` }}
                      >
                        <ArtifactIcon className="w-4 h-4" style={{ color: type.color }} />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-slate-900">{artifact.id}</p>
                      <p className="text-xs text-gray-500">{artifact.values?.title || 'Untitled'}</p>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end mt-4 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setShowLinkModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArtifactFormPage;
