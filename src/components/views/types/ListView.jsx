import { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, ExternalLink } from 'lucide-react';
import { useRelationships } from '../../../data/store';

function ListView({
  view,
  data,
  groupedData,
  totalCount,
  artifactType,
  artifactTypes,
  onViewChange,
  onArtifactClick,
  onArtifactUpdate,
  onArtifactDelete,
}) {
  const [expandedItems, setExpandedItems] = useState(new Set());
  const { relationships, getRelationshipsForArtifact } = useRelationships();

  const groupByField = view?.config?.groupBy;

  // Toggle expansion
  const toggleExpand = (itemId) => {
    setExpandedItems(prev => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  };

  // Get related items for an artifact
  const getRelatedItems = (artifactId) => {
    const rels = getRelationshipsForArtifact(artifactId);
    const relatedIds = new Set();
    rels.forEach(r => {
      if (r.sourceId === artifactId) relatedIds.add(r.targetId);
      if (r.targetId === artifactId) relatedIds.add(r.sourceId);
    });
    return data.filter(a => relatedIds.has(a.id));
  };

  // Get status style
  const getStatusStyle = (status) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
    if (statusDef) {
      return { backgroundColor: statusDef.color, color: '#fff' };
    }
    return { backgroundColor: '#6B7280', color: '#fff' };
  };

  const getStatusName = (status) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
    return statusDef?.name || status;
  };

  // Render grouped view
  if (groupByField && groupedData) {
    return (
      <div className="space-y-6">
        {Object.entries(groupedData).map(([groupValue, items]) => (
          <div key={groupValue} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
              <h3 className="font-medium text-slate-700">
                {groupValue || 'Unassigned'} ({items.length})
              </h3>
            </div>
            <div className="divide-y divide-gray-100">
              {items.map((item) => (
                <ListItem
                  key={item.id}
                  item={item}
                  isExpanded={expandedItems.has(item.id)}
                  onToggleExpand={() => toggleExpand(item.id)}
                  relatedItems={getRelatedItems(item.id)}
                  onClick={() => onArtifactClick?.(item)}
                  getStatusStyle={getStatusStyle}
                  getStatusName={getStatusName}
                  artifactType={artifactType}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Render flat list
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="divide-y divide-gray-100">
        {data.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            isExpanded={expandedItems.has(item.id)}
            onToggleExpand={() => toggleExpand(item.id)}
            relatedItems={getRelatedItems(item.id)}
            onClick={() => onArtifactClick?.(item)}
            getStatusStyle={getStatusStyle}
            getStatusName={getStatusName}
            artifactType={artifactType}
          />
        ))}
        {data.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            No items to display
          </div>
        )}
      </div>
    </div>
  );
}

function ListItem({
  item,
  isExpanded,
  onToggleExpand,
  relatedItems,
  onClick,
  getStatusStyle,
  getStatusName,
  artifactType,
}) {
  const hasRelated = relatedItems.length > 0;

  return (
    <div>
      <div
        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer"
        onClick={onClick}
      >
        {/* Expand button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (hasRelated) onToggleExpand();
          }}
          className={`p-1 rounded transition-colors ${
            hasRelated ? 'hover:bg-gray-200' : 'opacity-0'
          }`}
        >
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          )}
        </button>

        {/* ID */}
        <span className="text-xs font-mono text-gray-400 w-20 flex-shrink-0">
          {item.id}
        </span>

        {/* Title */}
        <span className="flex-1 font-medium text-slate-800 truncate">
          {item.values?.title || 'Untitled'}
        </span>

        {/* Status */}
        {item.status && (
          <span
            className="px-2 py-0.5 rounded text-xs font-medium flex-shrink-0"
            style={getStatusStyle(item.status)}
          >
            {getStatusName(item.status)}
          </span>
        )}

        {/* Related count */}
        {hasRelated && (
          <span className="text-xs text-gray-400 flex-shrink-0">
            {relatedItems.length} related
          </span>
        )}

        {/* Open link */}
        <ExternalLink className="w-4 h-4 text-gray-300 flex-shrink-0" />
      </div>

      {/* Related items */}
      {isExpanded && hasRelated && (
        <div className="bg-gray-50 border-t border-gray-100 pl-12">
          {relatedItems.map((related) => (
            <div
              key={related.id}
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
              onClick={() => onClick?.(related)}
            >
              <span className="text-xs font-mono text-gray-400 w-20">
                {related.id}
              </span>
              <span className="flex-1 text-sm text-gray-600 truncate">
                {related.values?.title || 'Untitled'}
              </span>
              {related.status && (
                <span
                  className="px-2 py-0.5 rounded text-xs font-medium"
                  style={getStatusStyle(related.status)}
                >
                  {getStatusName(related.status)}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ListView;
