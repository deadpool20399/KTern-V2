import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { X, Filter, ExternalLink, Menu } from 'lucide-react';
import KnowledgeGraph from '../components/graph/KnowledgeGraph';
import GraphLegend from '../components/graph/GraphLegend';
import GraphStats from '../components/graph/GraphStats';
import GraphFilters from '../components/graph/GraphFilters';
import GraphSearch, { useGraphSearch } from '../components/graph/GraphSearch';
import GraphControls from '../components/graph/GraphControls';
import { useGraphData, useRelationships } from '../data/store';

function KnowledgeGraphPage() {
  const { nodes, edges, artifactTypes } = useGraphData();
  const { relationships } = useRelationships();

  // Refs
  const graphRef = useRef(null);
  const searchInputRef = useRef(null);

  // State
  const [selectedNode, setSelectedNode] = useState(null);
  const [filters, setFilters] = useState({ types: [] });
  const [showFilters, setShowFilters] = useState(false);
  const [clusteringEnabled, setClusteringEnabled] = useState(false);
  const [highlightedNodes, setHighlightedNodes] = useState([]);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);

  // Search hook
  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    currentResultIndex,
    nextResult,
    prevResult,
    clearSearch,
  } = useGraphSearch(nodes, graphRef);

  // Calculate filtered nodes and edges
  const filteredNodes = useMemo(() => {
    if (filters.types.length === 0) return nodes;
    return nodes.filter(node => filters.types.includes(node.type));
  }, [nodes, filters.types]);

  const filteredEdges = useMemo(() => {
    const nodeIds = new Set(filteredNodes.map(n => n.id));
    return edges.filter(e => nodeIds.has(e.from) && nodeIds.has(e.to));
  }, [edges, filteredNodes]);

  // Node click handler
  const handleNodeClick = useCallback((node) => {
    setSelectedNode(node);
    if (node) {
      setIsMobileDetailOpen(true);
    }
  }, []);

  // Filter handlers
  const toggleTypeFilter = useCallback((typeId) => {
    setFilters(prev => ({
      ...prev,
      types: prev.types.includes(typeId)
        ? prev.types.filter(t => t !== typeId)
        : [...prev.types, typeId],
    }));
  }, []);

  const handleFilterSelectionChange = useCallback((selectedTypes) => {
    setFilters({ types: selectedTypes });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({ types: [] });
  }, []);

  // Highlight handlers
  const handleHighlightNode = useCallback((nodeId) => {
    setHighlightedNodes([nodeId]);
    graphRef.current?.focusNode(nodeId);
  }, []);

  const handleHighlightOrphans = useCallback((nodeIds) => {
    setHighlightedNodes(nodeIds);
    graphRef.current?.selectNodes(nodeIds);
    if (nodeIds.length > 0) {
      graphRef.current?.focusNode(nodeIds[0]);
    }
  }, []);

  // Graph control handlers
  const handleZoomIn = useCallback(() => {
    graphRef.current?.zoomIn();
  }, []);

  const handleZoomOut = useCallback(() => {
    graphRef.current?.zoomOut();
  }, []);

  const handleFit = useCallback(() => {
    graphRef.current?.fit();
  }, []);

  const handleReset = useCallback(() => {
    graphRef.current?.resetLayout();
  }, []);

  const handleToggleClustering = useCallback(() => {
    setClusteringEnabled(prev => !prev);
  }, []);

  // Get connected nodes for detail panel
  const getConnectedNodes = useCallback((nodeId) => {
    const connections = [];
    edges.forEach(edge => {
      if (edge.from === nodeId) {
        const target = nodes.find(n => n.id === edge.to);
        if (target) {
          connections.push({ ...target, relation: edge.label, direction: 'outgoing' });
        }
      }
      if (edge.to === nodeId) {
        const source = nodes.find(n => n.id === edge.from);
        if (source) {
          connections.push({ ...source, relation: edge.label, direction: 'incoming' });
        }
      }
    });
    return connections;
  }, [edges, nodes]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl/Cmd + F - Focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      // Escape - Clear search → Deselect → Close filter panel
      if (e.key === 'Escape') {
        if (searchQuery) {
          clearSearch();
        } else if (selectedNode) {
          setSelectedNode(null);
          setIsMobileDetailOpen(false);
          graphRef.current?.unselectAll();
        } else if (showFilters) {
          setShowFilters(false);
        }
        return;
      }

      // + / = - Zoom in
      if ((e.key === '+' || e.key === '=') && !e.ctrlKey && !e.metaKey) {
        handleZoomIn();
        return;
      }

      // - Zoom out
      if (e.key === '-' && !e.ctrlKey && !e.metaKey) {
        handleZoomOut();
        return;
      }

      // 0 - Fit to view
      if (e.key === '0' && !e.ctrlKey && !e.metaKey) {
        handleFit();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    searchQuery,
    selectedNode,
    showFilters,
    clearSearch,
    handleZoomIn,
    handleZoomOut,
    handleFit,
  ]);

  // Clear highlights when search or filters change
  useEffect(() => {
    if (!searchQuery) {
      setHighlightedNodes([]);
    }
  }, [searchQuery]);

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col md:flex-row">
      {/* Main Graph Area */}
      <div className="flex-1 relative">
        {/* Top Left Controls */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-3 max-w-xs sm:max-w-sm md:max-w-md">
          {/* Stats Panel */}
          <GraphStats
            nodes={filteredNodes}
            edges={filteredEdges}
            allNodes={nodes}
            allEdges={edges}
            artifactTypes={artifactTypes}
            onHighlightNode={handleHighlightNode}
            onHighlightOrphans={handleHighlightOrphans}
          />

          {/* Search Bar */}
          <GraphSearch
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchResults={searchResults}
            currentResultIndex={currentResultIndex}
            onNext={nextResult}
            onPrev={prevResult}
            onClear={clearSearch}
            inputRef={searchInputRef}
          />

          {/* Filter Toggle Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-md text-sm font-medium transition-colors w-fit ${
              showFilters || filters.types.length > 0
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
            {filters.types.length > 0 && (
              <span className="bg-white/20 px-1.5 py-0.5 rounded text-xs">
                {filters.types.length}
              </span>
            )}
          </button>

          {/* Filter Panel */}
          <GraphFilters
            artifactTypes={artifactTypes}
            selectedTypes={filters.types}
            onSelectionChange={handleFilterSelectionChange}
            nodes={nodes}
            isOpen={showFilters}
            onClose={() => setShowFilters(false)}
          />
        </div>

        {/* Top Right Controls */}
        <div className="absolute top-4 right-4 z-10">
          <GraphControls
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onFit={handleFit}
            onReset={handleReset}
            clusteringEnabled={clusteringEnabled}
            onToggleClustering={handleToggleClustering}
            nodeCount={nodes.length}
          />
        </div>

        {/* Bottom Left Legend */}
        <div className="absolute bottom-4 left-4 z-10 max-w-xs">
          <GraphLegend
            artifactTypes={artifactTypes}
            nodes={filteredNodes}
            allNodes={nodes}
            activeFilters={filters.types}
            onToggleType={toggleTypeFilter}
          />
        </div>

        {/* Graph */}
        <KnowledgeGraph
          ref={graphRef}
          nodes={nodes}
          edges={edges}
          artifactTypes={artifactTypes}
          onNodeClick={handleNodeClick}
          filters={filters}
          highlightedNodes={highlightedNodes}
          clusteringEnabled={clusteringEnabled}
          performanceMode="auto"
        />
      </div>

      {/* Node Detail Panel - Desktop */}
      {selectedNode && (
        <div className="hidden md:block w-80 bg-white border-l border-gray-200 overflow-y-auto">
          <NodeDetailPanel
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
            getConnectedNodes={getConnectedNodes}
          />
        </div>
      )}

      {/* Node Detail Panel - Mobile (Bottom Sheet) */}
      {selectedNode && isMobileDetailOpen && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-20 bg-white rounded-t-xl shadow-2xl max-h-[70vh] overflow-y-auto">
          {/* Drag Handle */}
          <div className="sticky top-0 bg-white pt-2 pb-1 flex justify-center">
            <div className="w-10 h-1 bg-gray-300 rounded-full" />
          </div>
          <NodeDetailPanel
            node={selectedNode}
            onClose={() => {
              setSelectedNode(null);
              setIsMobileDetailOpen(false);
            }}
            getConnectedNodes={getConnectedNodes}
          />
        </div>
      )}

      {/* Mobile overlay backdrop */}
      {selectedNode && isMobileDetailOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/20 z-10"
          onClick={() => {
            setSelectedNode(null);
            setIsMobileDetailOpen(false);
          }}
        />
      )}
    </div>
  );
}

/**
 * NodeDetailPanel - Reusable node detail component
 */
function NodeDetailPanel({ node, onClose, getConnectedNodes }) {
  const connections = getConnectedNodes(node.id);

  return (
    <>
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="px-2 py-0.5 rounded text-xs font-medium text-white"
                style={{ backgroundColor: node.color }}
              >
                {node.typeName?.toUpperCase() || 'ARTIFACT'}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-slate-900 truncate">
              {node.id}
            </h2>
            <p className="text-sm text-gray-600 mt-1">{node.label}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Connections */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Connections ({connections.length})
        </h3>
        <div className="space-y-2">
          {connections.map((conn, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: conn.color }}
                />
                <span className="text-xs text-gray-500">
                  {conn.direction === 'incoming' ? '← ' : '→ '}
                  {conn.relation}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-900">{conn.id}</p>
              <p className="text-xs text-gray-500 truncate">{conn.label}</p>
            </div>
          ))}
          {connections.length === 0 && (
            <p className="text-sm text-gray-500">No connections found</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-gray-200">
        <Link
          to={`/artifact/${node.id}`}
          className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-primary-500 text-white rounded-lg font-medium text-sm hover:bg-primary-600 transition-colors"
        >
          View Details
          <ExternalLink className="w-4 h-4" />
        </Link>
      </div>
    </>
  );
}

export default KnowledgeGraphPage;
