import { useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Layers,
  RotateCcw,
  Grid3X3,
} from 'lucide-react';

/**
 * GraphControls - Zoom, cluster, and layout controls
 *
 * @param {Object} props
 * @param {Function} props.onZoomIn - Zoom in callback
 * @param {Function} props.onZoomOut - Zoom out callback
 * @param {Function} props.onFit - Fit to view callback
 * @param {Function} props.onReset - Reset layout callback
 * @param {boolean} props.clusteringEnabled - Whether clustering is enabled
 * @param {Function} props.onToggleClustering - Toggle clustering callback
 * @param {number} props.nodeCount - Number of nodes (for showing clustering option)
 */
function GraphControls({
  onZoomIn,
  onZoomOut,
  onFit,
  onReset,
  clusteringEnabled = false,
  onToggleClustering,
  nodeCount = 0,
}) {
  // Only show clustering option for larger graphs
  const showClusteringOption = nodeCount >= 50;

  return (
    <div className="flex flex-col gap-2">
      {/* Zoom Controls */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <button
          onClick={onZoomIn}
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors border-b border-gray-100"
          title="Zoom in (+)"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={onZoomOut}
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors border-b border-gray-100"
          title="Zoom out (-)"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={onFit}
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          title="Fit to view (0)"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Layout Controls */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <button
          onClick={onReset}
          className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          title="Reset layout"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {showClusteringOption && (
          <button
            onClick={onToggleClustering}
            className={`w-10 h-10 flex items-center justify-center transition-colors border-t border-gray-100 ${
              clusteringEnabled
                ? 'bg-primary-50 text-primary-600 hover:bg-primary-100'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
            title={clusteringEnabled ? 'Disable clustering' : 'Enable clustering'}
          >
            <Layers className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="bg-white/80 rounded-lg px-2 py-1.5 text-center">
        <p className="text-[10px] text-gray-400 leading-tight">
          + / - / 0
        </p>
      </div>
    </div>
  );
}

export default GraphControls;
