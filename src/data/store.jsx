import { createContext, useContext, useReducer, useEffect, useMemo } from 'react';
import { defaultArtifactTypes, defaultRelationshipTypes, defaultArtifacts, defaultRelationships, defaultViews } from './defaultTypes';

// =============================================================================
// INITIAL STATE
// =============================================================================
const initialState = {
  // Artifact type definitions (schemas)
  artifactTypes: [],

  // Relationship type definitions
  relationshipTypes: [],

  // Artifact instances
  artifacts: [],

  // Relationship instances
  relationships: [],

  // View configurations
  views: [],

  // User view preferences
  viewPreferences: {
    favoriteViews: [],
    recentViews: [],
    defaultViewPerType: {},
  },

  // UI state
  isLoading: true,
  error: null,
};

// =============================================================================
// ACTION TYPES
// =============================================================================
const ActionTypes = {
  // Initialization
  INIT_DATA: 'INIT_DATA',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',

  // Artifact Types
  ADD_ARTIFACT_TYPE: 'ADD_ARTIFACT_TYPE',
  UPDATE_ARTIFACT_TYPE: 'UPDATE_ARTIFACT_TYPE',
  DELETE_ARTIFACT_TYPE: 'DELETE_ARTIFACT_TYPE',

  // Relationship Types
  ADD_RELATIONSHIP_TYPE: 'ADD_RELATIONSHIP_TYPE',
  UPDATE_RELATIONSHIP_TYPE: 'UPDATE_RELATIONSHIP_TYPE',
  DELETE_RELATIONSHIP_TYPE: 'DELETE_RELATIONSHIP_TYPE',

  // Artifacts
  ADD_ARTIFACT: 'ADD_ARTIFACT',
  UPDATE_ARTIFACT: 'UPDATE_ARTIFACT',
  DELETE_ARTIFACT: 'DELETE_ARTIFACT',
  ADD_ARTIFACT_COMMENT: 'ADD_ARTIFACT_COMMENT',
  ADD_ARTIFACT_ATTACHMENT: 'ADD_ARTIFACT_ATTACHMENT',
  REMOVE_ARTIFACT_ATTACHMENT: 'REMOVE_ARTIFACT_ATTACHMENT',

  // Relationships
  ADD_RELATIONSHIP: 'ADD_RELATIONSHIP',
  UPDATE_RELATIONSHIP: 'UPDATE_RELATIONSHIP',
  DELETE_RELATIONSHIP: 'DELETE_RELATIONSHIP',

  // Views
  ADD_VIEW: 'ADD_VIEW',
  UPDATE_VIEW: 'UPDATE_VIEW',
  DELETE_VIEW: 'DELETE_VIEW',
  DUPLICATE_VIEW: 'DUPLICATE_VIEW',

  // View Preferences
  SET_DEFAULT_VIEW: 'SET_DEFAULT_VIEW',
  TOGGLE_FAVORITE_VIEW: 'TOGGLE_FAVORITE_VIEW',
  ADD_RECENT_VIEW: 'ADD_RECENT_VIEW',
};

// =============================================================================
// REDUCER
// =============================================================================
function storeReducer(state, action) {
  switch (action.type) {
    case ActionTypes.INIT_DATA:
      return {
        ...state,
        artifactTypes: action.payload.artifactTypes,
        relationshipTypes: action.payload.relationshipTypes,
        artifacts: action.payload.artifacts,
        relationships: action.payload.relationships,
        views: action.payload.views || [],
        viewPreferences: action.payload.viewPreferences || {
          favoriteViews: [],
          recentViews: [],
          defaultViewPerType: {},
        },
        isLoading: false,
      };

    case ActionTypes.SET_LOADING:
      return { ...state, isLoading: action.payload };

    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };

    // Artifact Types
    case ActionTypes.ADD_ARTIFACT_TYPE:
      return {
        ...state,
        artifactTypes: [...state.artifactTypes, action.payload],
      };

    case ActionTypes.UPDATE_ARTIFACT_TYPE:
      return {
        ...state,
        artifactTypes: state.artifactTypes.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };

    case ActionTypes.DELETE_ARTIFACT_TYPE:
      return {
        ...state,
        artifactTypes: state.artifactTypes.filter(t => t.id !== action.payload),
        // Also delete artifacts of this type
        artifacts: state.artifacts.filter(a => a.typeId !== action.payload),
      };

    // Relationship Types
    case ActionTypes.ADD_RELATIONSHIP_TYPE:
      return {
        ...state,
        relationshipTypes: [...state.relationshipTypes, action.payload],
      };

    case ActionTypes.UPDATE_RELATIONSHIP_TYPE:
      return {
        ...state,
        relationshipTypes: state.relationshipTypes.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };

    case ActionTypes.DELETE_RELATIONSHIP_TYPE:
      return {
        ...state,
        relationshipTypes: state.relationshipTypes.filter(t => t.id !== action.payload),
        relationships: state.relationships.filter(r => r.typeId !== action.payload),
      };

    // Artifacts
    case ActionTypes.ADD_ARTIFACT:
      return {
        ...state,
        artifacts: [...state.artifacts, action.payload],
      };

    case ActionTypes.UPDATE_ARTIFACT:
      return {
        ...state,
        artifacts: state.artifacts.map(a =>
          a.id === action.payload.id ? { ...a, ...action.payload, updatedAt: new Date().toISOString() } : a
        ),
      };

    case ActionTypes.DELETE_ARTIFACT:
      return {
        ...state,
        artifacts: state.artifacts.filter(a => a.id !== action.payload),
        // Also delete relationships involving this artifact
        relationships: state.relationships.filter(
          r => r.sourceId !== action.payload && r.targetId !== action.payload
        ),
      };

    case ActionTypes.ADD_ARTIFACT_COMMENT:
      return {
        ...state,
        artifacts: state.artifacts.map(a =>
          a.id === action.payload.artifactId
            ? { ...a, comments: [...(a.comments || []), action.payload.comment] }
            : a
        ),
      };

    case ActionTypes.ADD_ARTIFACT_ATTACHMENT:
      return {
        ...state,
        artifacts: state.artifacts.map(a =>
          a.id === action.payload.artifactId
            ? { ...a, attachments: [...(a.attachments || []), action.payload.attachment] }
            : a
        ),
      };

    case ActionTypes.REMOVE_ARTIFACT_ATTACHMENT:
      return {
        ...state,
        artifacts: state.artifacts.map(a =>
          a.id === action.payload.artifactId
            ? { ...a, attachments: (a.attachments || []).filter(att => att.id !== action.payload.attachmentId) }
            : a
        ),
      };

    // Relationships
    case ActionTypes.ADD_RELATIONSHIP:
      return {
        ...state,
        relationships: [...state.relationships, action.payload],
      };

    case ActionTypes.UPDATE_RELATIONSHIP:
      return {
        ...state,
        relationships: state.relationships.map(r =>
          r.id === action.payload.id ? { ...r, ...action.payload } : r
        ),
      };

    case ActionTypes.DELETE_RELATIONSHIP:
      return {
        ...state,
        relationships: state.relationships.filter(r => r.id !== action.payload),
      };

    // Views
    case ActionTypes.ADD_VIEW:
      return {
        ...state,
        views: [...state.views, action.payload],
      };

    case ActionTypes.UPDATE_VIEW:
      return {
        ...state,
        views: state.views.map(v =>
          v.id === action.payload.id ? { ...v, ...action.payload, updatedAt: new Date().toISOString() } : v
        ),
      };

    case ActionTypes.DELETE_VIEW:
      return {
        ...state,
        views: state.views.filter(v => v.id !== action.payload),
        viewPreferences: {
          ...state.viewPreferences,
          favoriteViews: state.viewPreferences.favoriteViews.filter(id => id !== action.payload),
          recentViews: state.viewPreferences.recentViews.filter(id => id !== action.payload),
        },
      };

    case ActionTypes.DUPLICATE_VIEW:
      return {
        ...state,
        views: [...state.views, action.payload],
      };

    // View Preferences
    case ActionTypes.SET_DEFAULT_VIEW:
      return {
        ...state,
        viewPreferences: {
          ...state.viewPreferences,
          defaultViewPerType: {
            ...state.viewPreferences.defaultViewPerType,
            [action.payload.typeId]: action.payload.viewId,
          },
        },
      };

    case ActionTypes.TOGGLE_FAVORITE_VIEW:
      const isFavorite = state.viewPreferences.favoriteViews.includes(action.payload);
      return {
        ...state,
        viewPreferences: {
          ...state.viewPreferences,
          favoriteViews: isFavorite
            ? state.viewPreferences.favoriteViews.filter(id => id !== action.payload)
            : [...state.viewPreferences.favoriteViews, action.payload],
        },
      };

    case ActionTypes.ADD_RECENT_VIEW:
      const recentViews = [
        action.payload,
        ...state.viewPreferences.recentViews.filter(id => id !== action.payload),
      ].slice(0, 10); // Keep only last 10
      return {
        ...state,
        viewPreferences: {
          ...state.viewPreferences,
          recentViews,
        },
      };

    default:
      return state;
  }
}

// =============================================================================
// CONTEXT
// =============================================================================
const StoreContext = createContext(null);

// =============================================================================
// PROVIDER
// =============================================================================
export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState);

  // Initialize with default data on mount
  useEffect(() => {
    // In a real app, this would load from backend/localStorage
    // For now, load default data
    const savedData = localStorage.getItem('ktern-data');

    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        dispatch({
          type: ActionTypes.INIT_DATA,
          payload: parsed,
        });
      } catch (e) {
        // If parse fails, use defaults
        dispatch({
          type: ActionTypes.INIT_DATA,
          payload: {
            artifactTypes: defaultArtifactTypes,
            relationshipTypes: defaultRelationshipTypes,
            artifacts: defaultArtifacts,
            relationships: defaultRelationships,
            views: defaultViews,
          },
        });
      }
    } else {
      dispatch({
        type: ActionTypes.INIT_DATA,
        payload: {
          artifactTypes: defaultArtifactTypes,
          relationshipTypes: defaultRelationshipTypes,
          artifacts: defaultArtifacts,
          relationships: defaultRelationships,
          views: defaultViews,
        },
      });
    }
  }, []);

  // Save to localStorage on changes
  useEffect(() => {
    if (!state.isLoading) {
      localStorage.setItem('ktern-data', JSON.stringify({
        artifactTypes: state.artifactTypes,
        relationshipTypes: state.relationshipTypes,
        artifacts: state.artifacts,
        relationships: state.relationships,
        views: state.views,
        viewPreferences: state.viewPreferences,
      }));
    }
  }, [state.artifactTypes, state.relationshipTypes, state.artifacts, state.relationships, state.views, state.viewPreferences, state.isLoading]);

  return (
    <StoreContext.Provider value={{ state, dispatch, ActionTypes }}>
      {children}
    </StoreContext.Provider>
  );
}

// =============================================================================
// HOOKS
// =============================================================================

/**
 * Main store hook
 */
export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}

/**
 * Artifact Types hook
 */
export function useArtifactTypes() {
  const { state, dispatch, ActionTypes } = useStore();

  const addArtifactType = (artifactType) => {
    const newType = {
      ...artifactType,
      id: artifactType.id || crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      artifactCount: 0,
    };
    dispatch({ type: ActionTypes.ADD_ARTIFACT_TYPE, payload: newType });
    return newType;
  };

  const updateArtifactType = (artifactType) => {
    dispatch({ type: ActionTypes.UPDATE_ARTIFACT_TYPE, payload: artifactType });
  };

  const deleteArtifactType = (typeId) => {
    dispatch({ type: ActionTypes.DELETE_ARTIFACT_TYPE, payload: typeId });
  };

  const getArtifactType = (typeId) => {
    return state.artifactTypes.find(t => t.id === typeId);
  };

  const getArtifactTypeByPrefix = (prefix) => {
    return state.artifactTypes.find(t => t.idPrefix === prefix);
  };

  // Calculate artifact counts
  const artifactTypesWithCounts = state.artifactTypes.map(type => ({
    ...type,
    artifactCount: state.artifacts.filter(a => a.typeId === type.id).length,
  }));

  return {
    artifactTypes: artifactTypesWithCounts,
    addArtifactType,
    updateArtifactType,
    deleteArtifactType,
    getArtifactType,
    getArtifactTypeByPrefix,
    isLoading: state.isLoading,
  };
}

/**
 * Artifacts hook
 */
export function useArtifacts(typeId = null) {
  const { state, dispatch, ActionTypes } = useStore();

  const generateId = (artifactType) => {
    const prefix = artifactType.idPrefix;
    const existingIds = state.artifacts
      .filter(a => a.typeId === artifactType.id)
      .map(a => {
        const match = a.id.match(new RegExp(`^${prefix}-(\\d+)$`));
        return match ? parseInt(match[1], 10) : 0;
      });
    const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
    return `${prefix}-${String(maxId + 1).padStart(3, '0')}`;
  };

  const addArtifact = (artifact, artifactType) => {
    const newArtifact = {
      ...artifact,
      id: artifact.id || generateId(artifactType),
      typeId: artifactType.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      comments: [],
      attachments: [],
    };
    dispatch({ type: ActionTypes.ADD_ARTIFACT, payload: newArtifact });
    return newArtifact;
  };

  const updateArtifact = (artifact) => {
    dispatch({ type: ActionTypes.UPDATE_ARTIFACT, payload: artifact });
  };

  const deleteArtifact = (artifactId) => {
    dispatch({ type: ActionTypes.DELETE_ARTIFACT, payload: artifactId });
  };

  const getArtifact = (artifactId) => {
    return state.artifacts.find(a => a.id === artifactId);
  };

  const addComment = (artifactId, comment) => {
    const newComment = {
      ...comment,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    dispatch({
      type: ActionTypes.ADD_ARTIFACT_COMMENT,
      payload: { artifactId, comment: newComment },
    });
    return newComment;
  };

  const addAttachment = (artifactId, attachment) => {
    const newAttachment = {
      ...attachment,
      id: crypto.randomUUID(),
      uploadedAt: new Date().toISOString(),
    };
    dispatch({
      type: ActionTypes.ADD_ARTIFACT_ATTACHMENT,
      payload: { artifactId, attachment: newAttachment },
    });
    return newAttachment;
  };

  const removeAttachment = (artifactId, attachmentId) => {
    dispatch({
      type: ActionTypes.REMOVE_ARTIFACT_ATTACHMENT,
      payload: { artifactId, attachmentId },
    });
  };

  // Filter by type if provided
  const artifacts = typeId
    ? state.artifacts.filter(a => a.typeId === typeId)
    : state.artifacts;

  return {
    artifacts,
    allArtifacts: state.artifacts,
    addArtifact,
    updateArtifact,
    deleteArtifact,
    getArtifact,
    addComment,
    addAttachment,
    removeAttachment,
    isLoading: state.isLoading,
  };
}

/**
 * Relationships hook
 */
export function useRelationships() {
  const { state, dispatch, ActionTypes } = useStore();

  const addRelationship = (relationship) => {
    const newRelationship = {
      ...relationship,
      id: relationship.id || crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: ActionTypes.ADD_RELATIONSHIP, payload: newRelationship });
    return newRelationship;
  };

  const updateRelationship = (relationship) => {
    dispatch({ type: ActionTypes.UPDATE_RELATIONSHIP, payload: relationship });
  };

  const deleteRelationship = (relationshipId) => {
    dispatch({ type: ActionTypes.DELETE_RELATIONSHIP, payload: relationshipId });
  };

  const getRelationshipsForArtifact = (artifactId) => {
    return state.relationships.filter(
      r => r.sourceId === artifactId || r.targetId === artifactId
    );
  };

  const getRelatedArtifacts = (artifactId) => {
    const rels = getRelationshipsForArtifact(artifactId);
    const relatedIds = new Set();
    rels.forEach(r => {
      if (r.sourceId === artifactId) relatedIds.add(r.targetId);
      if (r.targetId === artifactId) relatedIds.add(r.sourceId);
    });
    return state.artifacts.filter(a => relatedIds.has(a.id));
  };

  return {
    relationships: state.relationships,
    relationshipTypes: state.relationshipTypes,
    addRelationship,
    updateRelationship,
    deleteRelationship,
    getRelationshipsForArtifact,
    getRelatedArtifacts,
    isLoading: state.isLoading,
  };
}

/**
 * Graph data hook - for knowledge graph visualization
 */
export function useGraphData() {
  const { state } = useStore();

  // Memoize nodes to prevent unnecessary re-renders
  const nodes = useMemo(() => {
    return state.artifacts.map(artifact => {
      const type = state.artifactTypes.find(t => t.id === artifact.typeId);
      return {
        id: artifact.id,
        label: artifact.values?.title || artifact.id,
        type: type?.id,
        typeName: type?.name,
        color: type?.color || '#6B7280',
        status: artifact.status,
      };
    });
  }, [state.artifacts, state.artifactTypes]);

  // Memoize edges to prevent unnecessary re-renders
  const edges = useMemo(() => {
    return state.relationships.map(rel => {
      const type = state.relationshipTypes.find(t => t.id === rel.typeId);
      return {
        id: rel.id,
        from: rel.sourceId,
        to: rel.targetId,
        label: type?.name || 'related to',
        type: type?.id,
      };
    });
  }, [state.relationships, state.relationshipTypes]);

  return { nodes, edges, artifactTypes: state.artifactTypes };
}

/**
 * Search hook
 */
export function useSearch() {
  const { state } = useStore();

  const search = (query, filters = {}) => {
    const lowerQuery = query.toLowerCase();

    return state.artifacts.filter(artifact => {
      // Type filter
      if (filters.typeId && artifact.typeId !== filters.typeId) {
        return false;
      }

      // Status filter
      if (filters.status && artifact.status !== filters.status) {
        return false;
      }

      // Text search in values
      if (query) {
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
  };

  return { search, artifactTypes: state.artifactTypes };
}

/**
 * Views hook - CRUD operations for views
 */
export function useViews() {
  const { state, dispatch, ActionTypes } = useStore();

  const addView = (view) => {
    const newView = {
      ...view,
      id: view.id || `view-${crypto.randomUUID()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: ActionTypes.ADD_VIEW, payload: newView });
    return newView;
  };

  const updateView = (viewId, updates) => {
    dispatch({ type: ActionTypes.UPDATE_VIEW, payload: { id: viewId, ...updates } });
  };

  const deleteView = (viewId) => {
    dispatch({ type: ActionTypes.DELETE_VIEW, payload: viewId });
  };

  const duplicateView = (viewId, newName) => {
    const originalView = state.views.find(v => v.id === viewId);
    if (!originalView) return null;

    const newView = {
      ...originalView,
      id: `view-${crypto.randomUUID()}`,
      name: newName || `${originalView.name} (Copy)`,
      isDefault: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: ActionTypes.DUPLICATE_VIEW, payload: newView });
    return newView;
  };

  const getView = (viewId) => {
    return state.views.find(v => v.id === viewId);
  };

  const getViewsForArtifactType = (artifactTypeId) => {
    return state.views.filter(v =>
      v.artifactTypes.includes(artifactTypeId) || v.artifactTypes.length === 0
    );
  };

  const getViewsByType = (viewType) => {
    return state.views.filter(v => v.type === viewType);
  };

  const setDefaultView = (artifactTypeId, viewId) => {
    dispatch({
      type: ActionTypes.SET_DEFAULT_VIEW,
      payload: { typeId: artifactTypeId, viewId },
    });
  };

  const toggleFavorite = (viewId) => {
    dispatch({ type: ActionTypes.TOGGLE_FAVORITE_VIEW, payload: viewId });
  };

  const addToRecent = (viewId) => {
    dispatch({ type: ActionTypes.ADD_RECENT_VIEW, payload: viewId });
  };

  const getDefaultView = (artifactTypeId) => {
    const defaultViewId = state.viewPreferences.defaultViewPerType[artifactTypeId];
    return defaultViewId ? state.views.find(v => v.id === defaultViewId) : null;
  };

  const isFavorite = (viewId) => {
    return state.viewPreferences.favoriteViews.includes(viewId);
  };

  // Get views with additional computed properties
  const viewsWithMeta = state.views.map(view => ({
    ...view,
    isFavorite: state.viewPreferences.favoriteViews.includes(view.id),
    artifactCount: state.artifacts.filter(a =>
      view.artifactTypes.length === 0 || view.artifactTypes.includes(a.typeId)
    ).length,
  }));

  return {
    views: viewsWithMeta,
    viewPreferences: state.viewPreferences,
    addView,
    updateView,
    deleteView,
    duplicateView,
    getView,
    getViewsForArtifactType,
    getViewsByType,
    setDefaultView,
    toggleFavorite,
    addToRecent,
    getDefaultView,
    isFavorite,
    isLoading: state.isLoading,
  };
}

/**
 * View Data hook - Get filtered/sorted data for a view
 */
export function useViewData(viewConfig) {
  const { state } = useStore();

  const filteredData = useMemo(() => {
    if (!viewConfig) return [];

    // Start with all artifacts or filtered by type
    let data = state.artifacts;

    // Filter by artifact types
    if (viewConfig.artifactTypes && viewConfig.artifactTypes.length > 0) {
      data = data.filter(a => viewConfig.artifactTypes.includes(a.typeId));
    }

    // Apply filters
    if (viewConfig.filters && viewConfig.filters.length > 0) {
      data = data.filter(artifact => {
        return viewConfig.filters.every(filter => {
          if (!filter.isActive && filter.isActive !== undefined) return true;

          let value;
          // Check if it's a values field or top-level field
          if (artifact.values && artifact.values[filter.field] !== undefined) {
            value = artifact.values[filter.field];
          } else {
            value = artifact[filter.field];
          }

          switch (filter.operator) {
            case 'eq':
              return value === filter.value;
            case 'neq':
              return value !== filter.value;
            case 'in':
              return Array.isArray(filter.value) ? filter.value.includes(value) : value === filter.value;
            case 'nin':
              return Array.isArray(filter.value) ? !filter.value.includes(value) : value !== filter.value;
            case 'contains':
              return String(value || '').toLowerCase().includes(String(filter.value).toLowerCase());
            case 'startsWith':
              return String(value || '').toLowerCase().startsWith(String(filter.value).toLowerCase());
            case 'gt':
              return Number(value) > Number(filter.value);
            case 'gte':
              return Number(value) >= Number(filter.value);
            case 'lt':
              return Number(value) < Number(filter.value);
            case 'lte':
              return Number(value) <= Number(filter.value);
            case 'between':
              if (Array.isArray(filter.value) && filter.value.length === 2) {
                const numValue = Number(value);
                return numValue >= Number(filter.value[0]) && numValue <= Number(filter.value[1]);
              }
              return true;
            case 'isNull':
              return value === null || value === undefined || value === '';
            case 'isNotNull':
              return value !== null && value !== undefined && value !== '';
            default:
              return true;
          }
        });
      });
    }

    // Apply sorting
    if (viewConfig.sort && viewConfig.sort.length > 0) {
      data = [...data].sort((a, b) => {
        for (const sortItem of viewConfig.sort) {
          let aValue = a.values?.[sortItem.field] ?? a[sortItem.field];
          let bValue = b.values?.[sortItem.field] ?? b[sortItem.field];

          // Handle null/undefined
          if (aValue == null && bValue == null) continue;
          if (aValue == null) return sortItem.direction === 'asc' ? 1 : -1;
          if (bValue == null) return sortItem.direction === 'asc' ? -1 : 1;

          // Compare
          let comparison = 0;
          if (typeof aValue === 'string' && typeof bValue === 'string') {
            comparison = aValue.localeCompare(bValue);
          } else if (aValue instanceof Date || bValue instanceof Date) {
            comparison = new Date(aValue) - new Date(bValue);
          } else {
            comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
          }

          if (comparison !== 0) {
            return sortItem.direction === 'desc' ? -comparison : comparison;
          }
        }
        return 0;
      });
    }

    return data;
  }, [state.artifacts, viewConfig]);

  // Group data by a field
  const groupedData = useMemo(() => {
    if (!viewConfig?.config?.groupBy) return null;

    const groupField = viewConfig.config.groupBy;
    const groups = {};

    filteredData.forEach(artifact => {
      const groupValue = artifact.values?.[groupField] ?? artifact[groupField] ?? 'Unassigned';
      if (!groups[groupValue]) {
        groups[groupValue] = [];
      }
      groups[groupValue].push(artifact);
    });

    return groups;
  }, [filteredData, viewConfig?.config?.groupBy]);

  // Aggregate data
  const aggregations = useMemo(() => {
    if (!viewConfig?.aggregations) return {};

    const result = {};
    viewConfig.aggregations.forEach(agg => {
      const values = filteredData.map(a => a.values?.[agg.field] ?? a[agg.field]).filter(v => v != null);

      switch (agg.type) {
        case 'count':
          result[agg.id || agg.field] = filteredData.length;
          break;
        case 'sum':
          result[agg.id || agg.field] = values.reduce((sum, v) => sum + Number(v || 0), 0);
          break;
        case 'avg':
          result[agg.id || agg.field] = values.length > 0
            ? values.reduce((sum, v) => sum + Number(v || 0), 0) / values.length
            : 0;
          break;
        case 'min':
          result[agg.id || agg.field] = values.length > 0 ? Math.min(...values.map(Number)) : null;
          break;
        case 'max':
          result[agg.id || agg.field] = values.length > 0 ? Math.max(...values.map(Number)) : null;
          break;
        case 'groupCount':
          const groupCounts = {};
          filteredData.forEach(a => {
            const val = a.values?.[agg.field] ?? a[agg.field] ?? 'Unknown';
            groupCounts[val] = (groupCounts[val] || 0) + 1;
          });
          result[agg.id || agg.field] = groupCounts;
          break;
        default:
          break;
      }
    });

    return result;
  }, [filteredData, viewConfig?.aggregations]);

  return {
    data: filteredData,
    groupedData,
    aggregations,
    totalCount: filteredData.length,
    artifactTypes: state.artifactTypes,
    relationshipTypes: state.relationshipTypes,
  };
}
