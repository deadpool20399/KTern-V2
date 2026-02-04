import { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, Folder, FileText } from 'lucide-react';
import { useRelationships } from '../../../data/store';

function WBSView({
  view,
  data,
  totalCount,
  artifactType,
  artifactTypes,
  onViewChange,
  onArtifactClick,
  onArtifactUpdate,
  onArtifactDelete,
}) {
  const [expandedNodes, setExpandedNodes] = useState(new Set());
  const { relationships } = useRelationships();

  // Build tree structure from relationships
  const tree = useMemo(() => {
    // Find parent-child relationships (depends-on, contains, etc.)
    const parentRelType = view?.config?.relationshipType || 'rel-type-depends-on';

    // Build adjacency list
    const childrenMap = new Map();
    const hasParent = new Set();

    relationships.forEach(rel => {
      if (rel.typeId === parentRelType) {
        // Source depends on Target (Target is parent of Source)
        if (!childrenMap.has(rel.targetId)) {
          childrenMap.set(rel.targetId, []);
        }
        childrenMap.get(rel.targetId).push(rel.sourceId);
        hasParent.add(rel.sourceId);
      }
    });

    // Build tree nodes
    const dataMap = new Map(data.map(d => [d.id, d]));

    const buildNode = (item, level = 0) => {
      const children = (childrenMap.get(item.id) || [])
        .map(childId => dataMap.get(childId))
        .filter(Boolean)
        .map(child => buildNode(child, level + 1));

      return {
        ...item,
        level,
        children,
        hasChildren: children.length > 0,
      };
    };

    // Find root nodes (items without parents)
    const rootItems = data.filter(item => !hasParent.has(item.id));

    return rootItems.map(item => buildNode(item, 0));
  }, [data, relationships, view?.config?.relationshipType]);

  // Toggle node expansion
  const toggleNode = (nodeId) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  };

  // Expand all / Collapse all
  const expandAll = () => {
    const allIds = new Set();
    const collectIds = (nodes) => {
      nodes.forEach(node => {
        if (node.hasChildren) {
          allIds.add(node.id);
          collectIds(node.children);
        }
      });
    };
    collectIds(tree);
    setExpandedNodes(allIds);
  };

  const collapseAll = () => {
    setExpandedNodes(new Set());
  };

  // Get status color
  const getStatusColor = (status) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
    return statusDef?.color || '#6B7280';
  };

  const getStatusName = (status) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
    return statusDef?.name || status;
  };

  // Flatten tree for rendering
  const flattenTree = (nodes, result = []) => {
    nodes.forEach(node => {
      result.push(node);
      if (expandedNodes.has(node.id) && node.children.length > 0) {
        flattenTree(node.children, result);
      }
    });
    return result;
  };

  const flatNodes = flattenTree(tree);

  // Calculate aggregates
  const calculateAggregates = (node) => {
    let count = 1;
    const statusCounts = {};
    if (node.status) {
      statusCounts[node.status] = 1;
    }

    node.children.forEach(child => {
      const childAgg = calculateAggregates(child);
      count += childAgg.count;
      Object.entries(childAgg.statusCounts).forEach(([status, cnt]) => {
        statusCounts[status] = (statusCounts[status] || 0) + cnt;
      });
    });

    return { count, statusCounts };
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-50">
        <div className="text-sm text-gray-600">
          {data.length} items • {tree.length} root nodes
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={expandAll}
            className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-200 rounded transition-colors"
          >
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-200 rounded transition-colors"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Tree */}
      <div className="divide-y divide-gray-100">
        {flatNodes.map((node) => {
          const isExpanded = expandedNodes.has(node.id);
          const aggregates = node.hasChildren ? calculateAggregates(node) : null;

          return (
            <div
              key={node.id}
              className="flex items-center gap-2 py-2 px-3 hover:bg-gray-50 cursor-pointer"
              style={{ paddingLeft: `${node.level * 24 + 12}px` }}
              onClick={() => onArtifactClick?.(node)}
            >
              {/* Expand/collapse button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (node.hasChildren) toggleNode(node.id);
                }}
                className={`p-0.5 rounded transition-colors ${
                  node.hasChildren ? 'hover:bg-gray-200' : 'opacity-0'
                }`}
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                )}
              </button>

              {/* Icon */}
              {node.hasChildren ? (
                <Folder className="w-4 h-4 text-amber-500" />
              ) : (
                <FileText className="w-4 h-4 text-gray-400" />
              )}

              {/* ID */}
              <span className="text-xs font-mono text-gray-400 w-20 flex-shrink-0">
                {node.id}
              </span>

              {/* Title */}
              <span className="flex-1 font-medium text-sm text-slate-800 truncate">
                {node.values?.title || 'Untitled'}
              </span>

              {/* Aggregates for parent nodes */}
              {aggregates && (
                <span className="text-xs text-gray-400 flex-shrink-0">
                  {aggregates.count} items
                </span>
              )}

              {/* Status */}
              {node.status && (
                <span
                  className="px-2 py-0.5 rounded text-xs font-medium flex-shrink-0"
                  style={{
                    backgroundColor: getStatusColor(node.status),
                    color: '#fff',
                  }}
                >
                  {getStatusName(node.status)}
                </span>
              )}
            </div>
          );
        })}

        {flatNodes.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            No items to display. Create relationships between artifacts to see the hierarchy.
          </div>
        )}
      </div>
    </div>
  );
}

export default WBSView;
