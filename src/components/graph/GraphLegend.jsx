import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';

/**
 * GraphLegend - Dynamic, filter-aware legend component
 *
 * @param {Object} props
 * @param {Array} props.artifactTypes - All available artifact types with id, name, color
 * @param {Array} props.nodes - Current nodes (may be filtered)
 * @param {Array} props.allNodes - All nodes before filtering
 * @param {Array} props.activeFilters - Currently active type filters (empty = show all)
 * @param {Function} props.onToggleType - Callback when a type is toggled
 */
function GraphLegend({
  artifactTypes = [],
  nodes = [],
  allNodes = [],
  activeFilters = [],
  onToggleType,
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Calculate counts for each type
  const typeCounts = useMemo(() => {
    const counts = {};

    // Total counts from all nodes
    allNodes.forEach(node => {
      counts[node.type] = counts[node.type] || { total: 0, filtered: 0 };
      counts[node.type].total++;
    });

    // Filtered counts from current nodes
    nodes.forEach(node => {
      if (counts[node.type]) {
        counts[node.type].filtered++;
      }
    });

    return counts;
  }, [nodes, allNodes]);

  // Get types to display - only types present in current view
  const visibleTypes = useMemo(() => {
    const hasFilters = activeFilters.length > 0;

    return artifactTypes.filter(type => {
      const count = typeCounts[type.id];
      if (!count) return false;

      // If filters are active, only show filtered types
      if (hasFilters) {
        return activeFilters.includes(type.id) && count.filtered > 0;
      }

      // No filters - show all types with nodes
      return count.total > 0;
    });
  }, [artifactTypes, typeCounts, activeFilters]);

  if (visibleTypes.length === 0) return null;

  const hasFilters = activeFilters.length > 0;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Legend
        </p>
        {isCollapsed ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {/* Content */}
      {!isCollapsed && (
        <div className="px-4 pb-4">
          <div
            className={`space-y-2 ${
              visibleTypes.length > 8 ? 'max-h-64 overflow-y-auto pr-1' : ''
            }`}
          >
            {visibleTypes.map(type => {
              const count = typeCounts[type.id];
              const isActive = !hasFilters || activeFilters.includes(type.id);
              const showFilteredCount = hasFilters && count.filtered !== count.total;

              return (
                <button
                  key={type.id}
                  onClick={() => onToggleType?.(type.id)}
                  className={`w-full flex items-center gap-2 group transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-50'
                  }`}
                >
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0 ring-2 ring-offset-1 transition-all"
                    style={{
                      backgroundColor: type.color,
                      ringColor: isActive ? type.color : 'transparent',
                    }}
                  />
                  <span className="text-sm text-gray-700 flex-1 text-left truncate group-hover:text-gray-900">
                    {type.name}
                  </span>
                  <span className="text-xs text-gray-400 flex-shrink-0">
                    {showFilteredCount ? (
                      <span>
                        <span className="text-gray-600">{count.filtered}</span>
                        <span className="text-gray-300">/{count.total}</span>
                      </span>
                    ) : (
                      count.total
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Show/hide all toggle when there are many types */}
          {artifactTypes.length > visibleTypes.length && hasFilters && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-3 pt-3 border-t border-gray-100 w-full flex items-center justify-center gap-1 text-xs text-primary-600 hover:text-primary-700"
            >
              {isExpanded ? (
                <>
                  <EyeOff className="w-3 h-3" />
                  Showing filtered only
                </>
              ) : (
                <>
                  <Eye className="w-3 h-3" />
                  Show all types
                </>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default GraphLegend;
