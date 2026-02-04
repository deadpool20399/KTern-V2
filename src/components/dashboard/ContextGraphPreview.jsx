import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Network } from 'vis-network';
import { DataSet } from 'vis-data';
import { ExternalLink } from 'lucide-react';
import { useGraphData } from '../../data/store';

function ContextGraphPreview() {
  const containerRef = useRef(null);
  const networkRef = useRef(null);
  const { nodes, edges, artifactTypes } = useGraphData();

  useEffect(() => {
    if (!containerRef.current || !nodes.length) return;

    // Take a subset of nodes for preview (up to 8 nodes)
    const previewNodes = nodes.slice(0, 8).map(node => ({
      id: node.id,
      label: node.id,
      color: {
        background: node.color,
        border: node.color,
        highlight: {
          background: node.color,
          border: '#1E293B',
        },
      },
      font: { color: '#fff', size: 10 },
      shape: 'dot',
      size: 20,
    }));

    const previewNodeIds = previewNodes.map(n => n.id);
    const previewEdges = edges
      .filter(e => previewNodeIds.includes(e.from) && previewNodeIds.includes(e.to))
      .map(edge => ({
        from: edge.from,
        to: edge.to,
        color: { color: '#cbd5e1', highlight: '#64748b' },
        arrows: 'to',
        smooth: { type: 'curvedCW', roundness: 0.2 },
      }));

    const visNodes = new DataSet(previewNodes);
    const visEdges = new DataSet(previewEdges);

    const options = {
      nodes: {
        borderWidth: 2,
        shadow: true,
      },
      edges: {
        width: 1.5,
        shadow: true,
      },
      physics: {
        enabled: true,
        solver: 'forceAtlas2Based',
        forceAtlas2Based: {
          gravitationalConstant: -50,
          springLength: 100,
        },
        stabilization: {
          iterations: 100,
        },
      },
      interaction: {
        dragNodes: false,
        zoomView: false,
        dragView: false,
      },
    };

    networkRef.current = new Network(
      containerRef.current,
      { nodes: visNodes, edges: visEdges },
      options
    );

    return () => {
      if (networkRef.current) {
        networkRef.current.destroy();
      }
    };
  }, [nodes, edges]);

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Context Graph</h3>
        <Link
          to="/knowledge-graph"
          className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          View Full Graph
          <ExternalLink className="w-4 h-4" />
        </Link>
      </div>
      <div
        ref={containerRef}
        className="h-48 bg-slate-50 rounded-lg"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {artifactTypes.map((type) => (
          <div key={type.id} className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: type.color }}
            />
            <span className="text-xs text-gray-500">{type.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContextGraphPreview;
