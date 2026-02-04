import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

/**
 * GraphLoadingOverlay - Shows stabilization progress during graph layout
 *
 * @param {Object} props
 * @param {boolean} props.isStabilizing - Whether the graph is currently stabilizing
 * @param {number} props.progress - Stabilization progress (0-100)
 * @param {number} props.nodeCount - Number of nodes being laid out
 */
function GraphLoadingOverlay({ isStabilizing, progress = 0, nodeCount = 0 }) {
  const [showOverlay, setShowOverlay] = useState(false);

  // Only show overlay if stabilization takes more than 300ms
  useEffect(() => {
    let timer;
    if (isStabilizing) {
      timer = setTimeout(() => {
        setShowOverlay(true);
      }, 300);
    } else {
      setShowOverlay(false);
    }
    return () => clearTimeout(timer);
  }, [isStabilizing]);

  if (!showOverlay) return null;

  const getMessage = () => {
    if (nodeCount > 500) {
      return 'Organizing large graph...';
    }
    if (nodeCount > 100) {
      return 'Optimizing layout...';
    }
    return 'Organizing graph layout...';
  };

  return (
    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-xs w-full mx-4">
        <div className="flex items-center gap-3 mb-4">
          <Loader2 className="w-6 h-6 text-primary-500 animate-spin" />
          <div>
            <p className="font-medium text-slate-900">{getMessage()}</p>
            <p className="text-sm text-gray-500">
              {nodeCount} nodes
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-primary-500 h-full transition-all duration-150 ease-out"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-2 text-center">
          {Math.round(progress)}% complete
        </p>
      </div>
    </div>
  );
}

export default GraphLoadingOverlay;
