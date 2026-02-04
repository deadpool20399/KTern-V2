import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, AlertCircle, Star, TrendingUp } from 'lucide-react';

/**
 * GraphStats - Rich statistics panel with insights
 *
 * @param {Object} props
 * @param {Array} props.nodes - Current visible nodes
 * @param {Array} props.edges - Current visible edges
 * @param {Array} props.allNodes - All nodes before filtering
 * @param {Array} props.allEdges - All edges before filtering
 * @param {Array} props.artifactTypes - Artifact type definitions
 * @param {Function} props.onHighlightNode - Callback to highlight/focus a node
 * @param {Function} props.onHighlightOrphans - Callback to highlight orphaned nodes
 */
function GraphStats({
  nodes = [],
  edges = [],
  allNodes = [],
  allEdges = [],
  artifactTypes = [],
  onHighlightNode,
  onHighlightOrphans,
}) {
  const [showByType, setShowByType] = useState(false);
  const [showInsights, setShowInsights] = useState(true);

  // Calculate connection counts per node
  const connectionCounts = useMemo(() => {
    const counts = {};
    nodes.forEach(node => {
      counts[node.id] = 0;
    });
    edges.forEach(edge => {
      if (counts[edge.from] !== undefined) counts[edge.from]++;
      if (counts[edge.to] !== undefined) counts[edge.to]++;
    });
    return counts;
  }, [nodes, edges]);

  // Find orphaned nodes (0 connections)
  const orphanedNodes = useMemo(() => {
    return nodes.filter(node => connectionCounts[node.id] === 0);
  }, [nodes, connectionCounts]);

  // Find most connected node
  const mostConnected = useMemo(() => {
    let maxNode = null;
    let maxCount = 0;
    Object.entries(connectionCounts).forEach(([nodeId, count]) => {
      if (count > maxCount) {
        maxCount = count;
        maxNode = nodes.find(n => n.id === nodeId);
      }
    });
    return maxNode ? { node: maxNode, count: maxCount } : null;
  }, [nodes, connectionCounts]);

  // Calculate average connections
  const avgConnections = useMemo(() => {
    if (nodes.length === 0) return 0;
    const total = Object.values(connectionCounts).reduce((sum, c) => sum + c, 0);
    return (total / nodes.length).toFixed(1);
  }, [connectionCounts, nodes.length]);

  // Count by type
  const countsByType = useMemo(() => {
    const counts = {};
    nodes.forEach(node => {
      counts[node.type] = (counts[node.type] || 0) + 1;
    });
    return artifactTypes
      .map(type => ({
        ...type,
        count: counts[type.id] || 0,
      }))
      .filter(t => t.count > 0)
      .sort((a, b) => b.count - a.count);
  }, [nodes, artifactTypes]);

  const hasFilters = allNodes.length !== nodes.length;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header with basic stats */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-1">Knowledge Graph</h2>
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span>
            {hasFilters ? (
              <>
                <span className="font-medium text-slate-700">{nodes.length}</span>
                <span className="text-gray-400">/{allNodes.length}</span>
              </>
            ) : (
              <span className="font-medium text-slate-700">{nodes.length}</span>
            )}{' '}
            nodes
          </span>
          <span className="text-gray-300">·</span>
          <span>
            {hasFilters ? (
              <>
                <span className="font-medium text-slate-700">{edges.length}</span>
                <span className="text-gray-400">/{allEdges.length}</span>
              </>
            ) : (
              <span className="font-medium text-slate-700">{edges.length}</span>
            )}{' '}
            connections
          </span>
        </div>
      </div>

      {/* By Type Section */}
      {countsByType.length > 0 && (
        <div className="border-t border-gray-100">
          <button
            onClick={() => setShowByType(!showByType)}
            className="w-full px-4 py-2 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              By Type
            </span>
            {showByType ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          {showByType && (
            <div className="px-4 pb-3 space-y-2 max-h-48 overflow-y-auto">
              {countsByType.map(type => (
                <div key={type.id} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: type.color }}
                  />
                  <span className="text-sm text-gray-700 flex-1 truncate">
                    {type.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-1.5 rounded-full bg-gray-200"
                      style={{ width: '60px' }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${(type.count / nodes.length) * 100}%`,
                          backgroundColor: type.color,
                        }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-8 text-right">
                      {type.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Insights Section */}
      <div className="border-t border-gray-100">
        <button
          onClick={() => setShowInsights(!showInsights)}
          className="w-full px-4 py-2 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Insights
          </span>
          {showInsights ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>

        {showInsights && (
          <div className="px-4 pb-4 space-y-3">
            {/* Average Connections */}
            <div className="flex items-start gap-3">
              <TrendingUp className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">{avgConnections}</span> avg connections
                </p>
                <p className="text-xs text-gray-500">per node</p>
              </div>
            </div>

            {/* Most Connected */}
            {mostConnected && mostConnected.count > 0 && (
              <button
                onClick={() => onHighlightNode?.(mostConnected.node.id)}
                className="w-full flex items-start gap-3 p-2 -mx-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <Star className="w-4 h-4 text-amber-500 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 truncate">
                    <span className="font-medium">{mostConnected.node.label}</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    Most connected ({mostConnected.count} connections)
                  </p>
                </div>
              </button>
            )}

            {/* Orphaned Nodes */}
            {orphanedNodes.length > 0 && (
              <button
                onClick={() => onHighlightOrphans?.(orphanedNodes.map(n => n.id))}
                className="w-full flex items-start gap-3 p-2 -mx-2 rounded-lg hover:bg-amber-50 transition-colors text-left"
              >
                <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-amber-700">
                    <span className="font-medium">{orphanedNodes.length}</span> orphaned{' '}
                    {orphanedNodes.length === 1 ? 'node' : 'nodes'}
                  </p>
                  <p className="text-xs text-amber-600">
                    No connections - click to highlight
                  </p>
                </div>
              </button>
            )}

            {orphanedNodes.length === 0 && nodes.length > 0 && (
              <div className="flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-green-500 mt-0.5" />
                <div>
                  <p className="text-sm text-green-700">All nodes connected</p>
                  <p className="text-xs text-green-600">No orphaned nodes</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default GraphStats;
