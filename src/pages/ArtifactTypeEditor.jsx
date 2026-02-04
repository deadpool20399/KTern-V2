import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, GripVertical, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useArtifactTypes } from '../data/store';
import IconPicker from '../components/artifact-types/IconPicker';
import ColorPicker from '../components/artifact-types/ColorPicker';
import { supportedFieldTypes } from '../components/form-fields';

const defaultAttribute = {
  id: '',
  name: '',
  type: 'text',
  required: false,
  placeholder: '',
  options: [],
};

const defaultStatus = {
  id: '',
  name: '',
  color: '#6B7280',
};

function ArtifactTypeEditor() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const { artifactTypes, addArtifactType, updateArtifactType, getArtifactType } = useArtifactTypes();

  const [formData, setFormData] = useState({
    name: '',
    namePlural: '',
    description: '',
    icon: 'file-text',
    color: '#0070F2',
    idPrefix: '',
    attributes: [
      { id: 'title', name: 'Title', type: 'text', required: true, placeholder: '' },
    ],
    hasStatusWorkflow: false,
    statusWorkflow: [],
    defaultStatus: '',
    allowFileAttachments: true,
    allowComments: true,
    showInSidebar: true,
    showInGraph: true,
  });

  const [expandedAttribute, setExpandedAttribute] = useState(null);
  const [errors, setErrors] = useState({});

  // Load existing type if editing
  useEffect(() => {
    if (isEditing) {
      const existingType = getArtifactType(id);
      if (existingType) {
        setFormData({
          ...existingType,
          attributes: existingType.attributes || [],
          statusWorkflow: existingType.statusWorkflow || [],
        });
      }
    }
  }, [id, isEditing, getArtifactType]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Auto-generate plural and prefix
    if (field === 'name') {
      if (!formData.namePlural || formData.namePlural === formData.name + 's') {
        setFormData(prev => ({ ...prev, namePlural: value + 's' }));
      }
      if (!formData.idPrefix || formData.idPrefix === formData.name.substring(0, 4).toUpperCase()) {
        setFormData(prev => ({ ...prev, idPrefix: value.substring(0, 4).toUpperCase() }));
      }
    }
  };

  // Attribute management
  const addAttribute = () => {
    const newAttr = {
      ...defaultAttribute,
      id: `attr-${Date.now()}`,
      name: 'New Attribute',
    };
    setFormData(prev => ({
      ...prev,
      attributes: [...prev.attributes, newAttr],
    }));
    setExpandedAttribute(newAttr.id);
  };

  const updateAttribute = (attrId, field, value) => {
    setFormData(prev => ({
      ...prev,
      attributes: prev.attributes.map(attr =>
        attr.id === attrId ? { ...attr, [field]: value } : attr
      ),
    }));
  };

  const removeAttribute = (attrId) => {
    setFormData(prev => ({
      ...prev,
      attributes: prev.attributes.filter(attr => attr.id !== attrId),
    }));
  };

  const moveAttribute = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= formData.attributes.length) return;

    const newAttributes = [...formData.attributes];
    [newAttributes[index], newAttributes[newIndex]] = [newAttributes[newIndex], newAttributes[index]];
    setFormData(prev => ({ ...prev, attributes: newAttributes }));
  };

  // Status workflow management
  const addStatus = () => {
    const newStatus = {
      ...defaultStatus,
      id: `status-${Date.now()}`,
      name: 'New Status',
    };
    setFormData(prev => ({
      ...prev,
      statusWorkflow: [...prev.statusWorkflow, newStatus],
      defaultStatus: prev.defaultStatus || newStatus.id,
    }));
  };

  const updateStatus = (statusId, field, value) => {
    setFormData(prev => ({
      ...prev,
      statusWorkflow: prev.statusWorkflow.map(status =>
        status.id === statusId ? { ...status, [field]: value } : status
      ),
    }));
  };

  const removeStatus = (statusId) => {
    setFormData(prev => ({
      ...prev,
      statusWorkflow: prev.statusWorkflow.filter(status => status.id !== statusId),
      defaultStatus: prev.defaultStatus === statusId ? prev.statusWorkflow[0]?.id : prev.defaultStatus,
    }));
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.namePlural.trim()) newErrors.namePlural = 'Plural name is required';
    if (!formData.idPrefix.trim()) newErrors.idPrefix = 'ID prefix is required';
    if (formData.idPrefix.length > 10) newErrors.idPrefix = 'ID prefix must be 10 characters or less';

    // Check for duplicate prefix
    const existingWithPrefix = artifactTypes.find(
      t => t.idPrefix === formData.idPrefix && t.id !== id
    );
    if (existingWithPrefix) {
      newErrors.idPrefix = `Prefix already used by "${existingWithPrefix.name}"`;
    }

    if (formData.attributes.length === 0) {
      newErrors.attributes = 'At least one attribute is required';
    }

    // Check attributes have names
    formData.attributes.forEach((attr, index) => {
      if (!attr.name.trim()) {
        newErrors[`attr-${index}`] = 'Attribute name is required';
      }
    });

    if (formData.hasStatusWorkflow && formData.statusWorkflow.length === 0) {
      newErrors.statusWorkflow = 'Add at least one status if workflow is enabled';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (isEditing) {
      updateArtifactType({ ...formData, id });
    } else {
      addArtifactType(formData);
    }

    navigate('/settings/artifact-types');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Link
          to="/settings/artifact-types"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Artifact Types
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">
          {isEditing ? 'Edit Artifact Type' : 'Create New Artifact Type'}
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Basic Information */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Basic Information</h2>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="e.g., Risk, Issue, Decision"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-200'
                }`}
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Plural Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.namePlural}
                onChange={(e) => handleChange('namePlural', e.target.value)}
                placeholder="e.g., Risks, Issues, Decisions"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.namePlural ? 'border-red-500' : 'border-gray-200'
                }`}
              />
              {errors.namePlural && <p className="mt-1 text-sm text-red-500">{errors.namePlural}</p>}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Brief description of this artifact type..."
              rows={2}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ID Prefix <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.idPrefix}
                onChange={(e) => handleChange('idPrefix', e.target.value.toUpperCase())}
                placeholder="e.g., RISK"
                maxLength={10}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.idPrefix ? 'border-red-500' : 'border-gray-200'
                }`}
              />
              <p className="mt-1 text-xs text-gray-400">
                IDs will be: {formData.idPrefix || 'XXX'}-001, {formData.idPrefix || 'XXX'}-002, etc.
              </p>
              {errors.idPrefix && <p className="mt-1 text-sm text-red-500">{errors.idPrefix}</p>}
            </div>
            <IconPicker
              value={formData.icon}
              onChange={(value) => handleChange('icon', value)}
            />
            <ColorPicker
              value={formData.color}
              onChange={(value) => handleChange('color', value)}
            />
          </div>
        </div>

        {/* Attributes */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Attributes</h2>
            <button
              type="button"
              onClick={addAttribute}
              className="flex items-center gap-1 px-3 py-1.5 text-sm text-primary-600 hover:bg-primary-50 rounded-lg"
            >
              <Plus className="w-4 h-4" />
              Add Attribute
            </button>
          </div>

          {errors.attributes && (
            <p className="mb-4 text-sm text-red-500">{errors.attributes}</p>
          )}

          <div className="space-y-2">
            {formData.attributes.map((attr, index) => (
              <div
                key={attr.id}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <div
                  className="flex items-center gap-3 px-4 py-3 bg-gray-50 cursor-pointer"
                  onClick={() => setExpandedAttribute(expandedAttribute === attr.id ? null : attr.id)}
                >
                  <GripVertical className="w-4 h-4 text-gray-400" />
                  <div className="flex-1">
                    <span className="font-medium text-slate-900">{attr.name || 'Unnamed'}</span>
                    <span className="ml-2 text-sm text-gray-500">({attr.type})</span>
                    {attr.required && (
                      <span className="ml-2 text-xs text-red-500">Required</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); moveAttribute(index, -1); }}
                      disabled={index === 0}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); moveAttribute(index, 1); }}
                      disabled={index === formData.attributes.length - 1}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); removeAttribute(attr.id); }}
                      className="p-1 text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {expandedAttribute === attr.id && (
                  <div className="p-4 border-t border-gray-200 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Attribute Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={attr.name}
                          onChange={(e) => updateAttribute(attr.id, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Field Type
                        </label>
                        <select
                          value={attr.type}
                          onChange={(e) => updateAttribute(attr.id, 'type', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                        >
                          {supportedFieldTypes.map((type) => (
                            <option key={type.id} value={type.id}>
                              {type.name} - {type.description}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Placeholder
                        </label>
                        <input
                          type="text"
                          value={attr.placeholder || ''}
                          onChange={(e) => updateAttribute(attr.id, 'placeholder', e.target.value)}
                          placeholder="Hint text for the field..."
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <div className="flex items-center">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={attr.required}
                            onChange={(e) => updateAttribute(attr.id, 'required', e.target.checked)}
                            className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                          />
                          <span className="text-sm font-medium text-gray-700">Required field</span>
                        </label>
                      </div>
                    </div>

                    {attr.type === 'select' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Options (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={(attr.options || []).join(', ')}
                          onChange={(e) => updateAttribute(attr.id, 'options', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                          placeholder="Option 1, Option 2, Option 3"
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Status Workflow */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Status Workflow</h2>
              <p className="text-sm text-gray-500">Enable if artifacts of this type go through stages</p>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.hasStatusWorkflow}
                onChange={(e) => handleChange('hasStatusWorkflow', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-gray-700">Enable workflow</span>
            </label>
          </div>

          {formData.hasStatusWorkflow && (
            <>
              {errors.statusWorkflow && (
                <p className="mb-4 text-sm text-red-500">{errors.statusWorkflow}</p>
              )}

              <div className="flex items-center gap-2 flex-wrap mb-4">
                {formData.statusWorkflow.map((status, index) => (
                  <div key={status.id} className="flex items-center gap-1">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                      <input
                        type="color"
                        value={status.color}
                        onChange={(e) => updateStatus(status.id, 'color', e.target.value)}
                        className="w-4 h-4 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={status.name}
                        onChange={(e) => updateStatus(status.id, 'name', e.target.value)}
                        className="w-24 px-2 py-0.5 border border-gray-200 rounded text-sm"
                        placeholder="Status name"
                      />
                      <button
                        type="button"
                        onClick={() => removeStatus(status.id)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {index < formData.statusWorkflow.length - 1 && (
                      <span className="text-gray-300 mx-1">→</span>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addStatus}
                  className="px-3 py-1.5 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-primary-500 hover:text-primary-500"
                >
                  + Add Status
                </button>
              </div>

              {formData.statusWorkflow.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Default Status
                  </label>
                  <select
                    value={formData.defaultStatus}
                    onChange={(e) => handleChange('defaultStatus', e.target.value)}
                    className="w-48 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                  >
                    {formData.statusWorkflow.map((status) => (
                      <option key={status.id} value={status.id}>
                        {status.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}
        </div>

        {/* Settings */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Settings</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.allowFileAttachments}
                onChange={(e) => handleChange('allowFileAttachments', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Allow file attachments</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.allowComments}
                onChange={(e) => handleChange('allowComments', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Allow comments/discussion</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.showInSidebar}
                onChange={(e) => handleChange('showInSidebar', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Show in sidebar navigation</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.showInGraph}
                onChange={(e) => handleChange('showInGraph', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Show in knowledge graph</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Link
            to="/settings/artifact-types"
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600"
          >
            {isEditing ? 'Save Changes' : 'Create Artifact Type'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ArtifactTypeEditor;
