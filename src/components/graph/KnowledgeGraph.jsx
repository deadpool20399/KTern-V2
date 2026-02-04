import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { Network } from 'vis-network';
import { DataSet } from 'vis-data';
import GraphLoadingOverlay from './GraphLoadingOverlay';

// Stable empty array to prevent unnecessary re-renders
const EMPTY_ARRAY = [];

/**
 * Get physics options based on node count for adaptive performance
 */
function getPhysicsOptions(nodeCount) {
  // Small graph (<100 nodes) - full features
  if (nodeCount < 100) {
    return {
      enabled: true,
      solver: 'forceAtlas2Based',
      forceAtlas2Based: {
        gravitationalConstant: -80,
        centralGravity: 0.01,
        springLength: 150,
        springConstant: 0.08,
        damping: 0.4,
      },
      stabilization: {
        enabled: true,
        iterations: 200,
        updateInterval: 25,
      },
    };
  }

  // Medium graph (100-500 nodes) - optimized
  if (nodeCount < 500) {
    return {
      enabled: true,
      solver: 'barnesHut',
      barnesHut: {
        gravitationalConstant: -4000,
        centralGravity: 0.3,
        springLength: 120,
        springConstant: 0.04,
        damping: 0.09,
      },
      stabilization: {
        enabled: true,
        iterations: 150,
        updateInterval: 50,
      },
    };
  }

  // Large graph (500+ nodes) - aggressive optimization
  return {
    enabled: true,
    solver: 'barnesHut',
    barnesHut: {
      gravitationalConstant: -3000,
      centralGravity: 0.5,
      springLength: 100,
      springConstant: 0.02,
      damping: 0.15,
    },
    stabilization: {
      enabled: true,
      iterations: 100,
      updateInterval: 100,
    },
  };
}

/**
 * Get node options based on graph size
 */
function getNodeOptions(nodeCount, performanceMode) {
  const base = {
    borderWidth: 2,
    shape: 'dot',
    size: 25,
  };

  if (nodeCount > 500 || performanceMode === 'performance') {
    return {
      ...base,
      shadow: false,
      font: {
        color: '#fff',
        size: 10,
        face: 'Inter, sans-serif',
      },
    };
  }

  return {
    ...base,
    shadow: true,
    font: {
      color: '#fff',
      size: 12,
      face: 'Inter, sans-serif',
    },
  };
}

/**
 * Get edge options based on graph size
 */
function getEdgeOptions(nodeCount, performanceMode) {
  if (nodeCount > 500 || performanceMode === 'performance') {
    return {
      width: 1,
      shadow: false,
      selectionWidth: 1.5,
      smooth: false, // Straight edges for performance
      font: {
        size: 8,
        color: '#94a3b8',
        strokeWidth: 0,
      },
    };
  }

  if (nodeCount > 100) {
    return {
      width: 1.5,
      shadow: false,
      selectionWidth: 2,
      smooth: {
        type: 'continuous',
        roundness: 0.1,
      },
      font: {
        size: 9,
        color: '#64748b',
        strokeWidth: 2,
        strokeColor: '#ffffff',
      },
    };
  }

  return {
    width: 1.5,
    shadow: true,
    selectionWidth: 2,
    smooth: {
      type: 'curvedCW',
      roundness: 0.2,
    },
    font: {
      size: 10,
      color: '#64748b',
      strokeWidth: 3,
      strokeColor: '#ffffff',
    },
  };
}

/**
 * Get interaction options based on graph size
 */
function getInteractionOptions(nodeCount, performanceMode) {
  const base = {
    tooltipDelay: 200,
    navigationButtons: false,
    keyboard: {
      enabled: true,
      bindToWindow: false,
    },
  };

  if (nodeCount > 500 || performanceMode === 'performance') {
    return {
      ...base,
      hover: false,
      hideEdgesOnDrag: true,
      hideEdgesOnZoom: true,
    };
  }

  if (nodeCount > 100) {
    return {
      ...base,
      hover: true,
      hideEdgesOnDrag: true,
      hideEdgesOnZoom: true,
    };
  }

  return {
    ...base,
    hover: true,
    hideEdgesOnDrag: false,
    hideEdgesOnZoom: false,
  };
}

/**
 * KnowledgeGraph - Enterprise-grade graph visualization component
 *
 * @param {Object} props
 * @param {Array} props.nodes - Node data array
 * @param {Array} props.edges - Edge data array
 * @param {Array} props.artifactTypes - Artifact type definitions
 * @param {Function} props.onNodeClick - Node click callback
 * @param {Object} props.filters - Filter configuration
 * @param {Array} props.highlightedNodes - Array of node IDs to highlight
 * @param {boolean} props.clusteringEnabled - Whether to cluster nodes by type
 * @param {string} props.performanceMode - 'auto' | 'quality' | 'performance'
 * @param {Function} props.onStabilizationProgress - Callback for stabilization progress
 * @param {Function} props.onStabilized - Callback when stabilization completes
 */
const KnowledgeGraph = forwardRef(function KnowledgeGraph(
  {
    nodes,
    edges,
    artifactTypes,
    onNodeClick,
    filters,
    highlightedNodes,
    clusteringEnabled = false,
    performanceMode = 'auto',
    onStabilizationProgress,
    onStabilized,
  },
  ref
) {
  const containerRef = useRef(null);
  const networkRef = useRef(null);
  const nodesDataSetRef = useRef(null);
  const edgesDataSetRef = useRef(null);
  const [isStabilizing, setIsStabilizing] = useState(false);
  const [stabilizationProgress, setStabilizationProgress] = useState(0);

  // Use refs for callbacks to avoid re-creating the network on every render
  const onNodeClickRef = useRef(onNodeClick);
  const onStabilizationProgressRef = useRef(onStabilizationProgress);
  const onStabilizedRef = useRef(onStabilized);

  // Update refs when callbacks change
  useEffect(() => {
    onNodeClickRef.current = onNodeClick;
  }, [onNodeClick]);

  useEffect(() => {
    onStabilizationProgressRef.current = onStabilizationProgress;
  }, [onStabilizationProgress]);

  useEffect(() => {
    onStabilizedRef.current = onStabilized;
  }, [onStabilized]);

  // Stabilize highlightedNodes to prevent unnecessary re-renders
  const stableHighlightedNodes = highlightedNodes || EMPTY_ARRAY;

  // Extract filter types for stable dependency
  const filterTypes = filters?.types || EMPTY_ARRAY;

  // Expose network methods via ref
  useImperativeHandle(
    ref,
    () => ({
      // Get the network instance
      getNetwork: () => networkRef.current,

      // Focus on a specific node
      focusNode: (nodeId, options = {}) => {
        if (!networkRef.current) return;
        networkRef.current.focus(nodeId, {
          scale: options.scale || 1.2,
          animation: {
            duration: options.duration || 400,
            easingFunction: 'easeInOutQuad',
          },
        });
      },

      // Select nodes
      selectNodes: (nodeIds) => {
        if (!networkRef.current) return;
        networkRef.current.selectNodes(nodeIds);
      },

      // Deselect all
      unselectAll: () => {
        if (!networkRef.current) return;
        networkRef.current.unselectAll();
      },

      // Fit to view
      fit: (options = {}) => {
        if (!networkRef.current) return;
        networkRef.current.fit({
          animation: {
            duration: options.duration || 500,
            easingFunction: 'easeInOutQuad',
          },
        });
      },

      // Zoom controls
      zoomIn: () => {
        if (!networkRef.current) return;
        const scale = networkRef.current.getScale();
        networkRef.current.moveTo({ scale: scale * 1.3 });
      },

      zoomOut: () => {
        if (!networkRef.current) return;
        const scale = networkRef.current.getScale();
        networkRef.current.moveTo({ scale: scale / 1.3 });
      },

      // Get visible node IDs
      getVisibleNodes: () => {
        return nodesDataSetRef.current?.getIds() || [];
      },

      // Highlight specific nodes
      highlightNodes: (nodeIds) => {
        if (!networkRef.current || !nodesDataSetRef.current) return;
        networkRef.current.selectNodes(nodeIds);
      },

      // Reset the layout
      resetLayout: () => {
        if (!networkRef.current) return;
        networkRef.current.stabilize(100);
      },
    }),
    []
  );

  // Build a color map from artifact types
  const typeColorMap = {};
  artifactTypes?.forEach((type) => {
    typeColorMap[type.id] = type.color;
  });

  useEffect(() => {
    if (!containerRef.current || !nodes || !edges) return;

    // Filter nodes based on active filters
    const filteredNodes = nodes
      .filter((node) => {
        if (filterTypes.length > 0 && !filterTypes.includes(node.type)) {
          return false;
        }
        return true;
      })
      .map((node) => {
        const isHighlighted = stableHighlightedNodes.includes(node.id);
        const nodeColor = node.color || '#6B7280';

        return {
          id: node.id,
          label: node.label,
          title: `${node.typeName?.toUpperCase() || 'ARTIFACT'}: ${node.label}`,
          group: node.type, // For clustering
          color: {
            background: nodeColor,
            border: isHighlighted ? '#1E40AF' : nodeColor,
            highlight: {
              background: nodeColor,
              border: '#1E293B',
            },
            hover: {
              background: nodeColor,
              border: '#64748b',
            },
          },
          borderWidth: isHighlighted ? 4 : 2,
          font: {
            color: '#fff',
            size: 12,
            face: 'Inter, sans-serif',
          },
          shadow: nodes.length < 500 && performanceMode !== 'performance' ? {
            enabled: true,
            color: 'rgba(0,0,0,0.2)',
            size: 10,
            x: 2,
            y: 2,
          } : false,
        };
      });

    const filteredNodeIds = filteredNodes.map((n) => n.id);
    const filteredEdges = edges
      .filter(
        (e) => filteredNodeIds.includes(e.from) && filteredNodeIds.includes(e.to)
      )
      .map((edge) => ({
        from: edge.from,
        to: edge.to,
        label: edge.label,
        color: {
          color: '#94a3b8',
          highlight: '#475569',
          hover: '#64748b',
        },
        arrows: {
          to: {
            enabled: true,
            scaleFactor: 0.5,
          },
        },
      }));

    const nodeCount = filteredNodes.length;

    // Create DataSets
    nodesDataSetRef.current = new DataSet(filteredNodes);
    edgesDataSetRef.current = new DataSet(filteredEdges);

    // Build options based on graph size
    const options = {
      nodes: getNodeOptions(nodeCount, performanceMode),
      edges: getEdgeOptions(nodeCount, performanceMode),
      physics: getPhysicsOptions(nodeCount),
      interaction: getInteractionOptions(nodeCount, performanceMode),
      layout: {
        improvedLayout: nodeCount < 200,
      },
      groups: Object.fromEntries(
        artifactTypes?.map((type) => [
          type.id,
          {
            color: {
              background: type.color,
              border: type.color,
            },
          },
        ]) || []
      ),
    };

    // Create network
    networkRef.current = new Network(
      containerRef.current,
      { nodes: nodesDataSetRef.current, edges: edgesDataSetRef.current },
      options
    );

    // Set up clustering if enabled
    if (clusteringEnabled && nodeCount >= 50) {
      artifactTypes?.forEach((type) => {
        const clusterOptions = {
          joinCondition: (nodeOptions) => nodeOptions.group === type.id,
          clusterNodeProperties: {
            id: `cluster:${type.id}`,
            label: type.name,
            shape: 'dot',
            size: 40,
            color: type.color,
            font: { size: 14, color: '#fff' },
          },
        };
        const nodesOfType = filteredNodes.filter((n) => n.group === type.id);
        if (nodesOfType.length > 3) {
          networkRef.current.cluster(clusterOptions);
        }
      });
    }

    // Stabilization events
    setIsStabilizing(true);
    setStabilizationProgress(0);

    networkRef.current.on('stabilizationProgress', (params) => {
      const progress = (params.iterations / params.total) * 100;
      setStabilizationProgress(progress);
      onStabilizationProgressRef.current?.(progress);
    });

    networkRef.current.on('stabilizationIterationsDone', () => {
      setIsStabilizing(false);
      setStabilizationProgress(100);
      onStabilizedRef.current?.();

      // Fit to view after stabilization
      networkRef.current.fit({
        animation: {
          duration: 300,
          easingFunction: 'easeInOutQuad',
        },
      });
    });

    // Click events
    networkRef.current.on('click', (params) => {
      if (params.nodes.length > 0) {
        const nodeId = params.nodes[0];

        // Check if it's a cluster
        if (
          networkRef.current.isCluster(nodeId) &&
          typeof nodeId === 'string' &&
          nodeId.startsWith('cluster:')
        ) {
          networkRef.current.openCluster(nodeId);
          return;
        }

        const node = nodes.find((n) => n.id === nodeId);
        if (onNodeClickRef.current) {
          onNodeClickRef.current(node);
        }
      } else {
        if (onNodeClickRef.current) {
          onNodeClickRef.current(null);
        }
      }
    });

    networkRef.current.on('doubleClick', (params) => {
      if (params.nodes.length > 0) {
        const nodeId = params.nodes[0];
        networkRef.current.focus(nodeId, {
          scale: 1.5,
          animation: {
            duration: 500,
            easingFunction: 'easeInOutQuad',
          },
        });
      }
    });

    return () => {
      if (networkRef.current) {
        networkRef.current.destroy();
      }
    };
  }, [
    nodes,
    edges,
    filterTypes,
    stableHighlightedNodes,
    clusteringEnabled,
    performanceMode,
    artifactTypes,
  ]);

  return (
    <div className="relative h-full">
      <div ref={containerRef} className="w-full h-full bg-slate-50" />

      {/* Loading Overlay */}
      <GraphLoadingOverlay
        isStabilizing={isStabilizing}
        progress={stabilizationProgress}
        nodeCount={nodes?.length || 0}
      />
    </div>
  );
});

export default KnowledgeGraph;
