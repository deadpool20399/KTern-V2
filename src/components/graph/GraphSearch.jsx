import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Search, X, ChevronUp, ChevronDown } from 'lucide-react';

/**
 * useGraphSearch - Custom hook for graph search functionality
 *
 * @param {Array} nodes - All searchable nodes
 * @param {Object} graphRef - Ref to KnowledgeGraph component (with exposed methods)
 */
export function useGraphSearch(nodes, graphRef) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [currentResultIndex, setCurrentResultIndex] = useState(0);

  // Store the graphRef in a ref to avoid dependency issues
  const graphRefStable = useRef(graphRef);
  useEffect(() => {
    graphRefStable.current = graphRef;
  }, [graphRef]);

  // Perform search when query changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setCurrentResultIndex(0);
      return;
    }

    const query = searchQuery.toLowerCase().trim();
    const results = nodes.filter(
      node =>
        node.label?.toLowerCase().includes(query) ||
        node.id?.toLowerCase().includes(query)
    );

    setSearchResults(results);
    setCurrentResultIndex(0);
  }, [searchQuery, nodes]);

  // Focus on a specific node - uses ref to avoid dependency changes
  const focusNode = useCallback((nodeId) => {
    const ref = graphRefStable.current;
    if (!ref?.current) return;

    // Use the exposed methods from KnowledgeGraph
    ref.current.selectNodes?.([nodeId]);
    ref.current.focusNode?.(nodeId);
  }, []);

  // Navigate to current search result - only when user navigates, not on initial mount
  const navigateToResult = useCallback((index) => {
    if (searchResults.length > 0 && searchResults[index]) {
      focusNode(searchResults[index].id);
    }
  }, [searchResults, focusNode]);

  const nextResult = useCallback(() => {
    if (searchResults.length === 0) return;
    const newIndex = (currentResultIndex + 1) % searchResults.length;
    setCurrentResultIndex(newIndex);
    navigateToResult(newIndex);
  }, [searchResults.length, currentResultIndex, navigateToResult]);

  const prevResult = useCallback(() => {
    if (searchResults.length === 0) return;
    const newIndex = currentResultIndex === 0 ? searchResults.length - 1 : currentResultIndex - 1;
    setCurrentResultIndex(newIndex);
    navigateToResult(newIndex);
  }, [searchResults.length, currentResultIndex, navigateToResult]);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setSearchResults([]);
    setCurrentResultIndex(0);

    // Deselect all nodes
    const ref = graphRefStable.current;
    if (ref?.current) {
      ref.current.unselectAll?.();
    }
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    searchResults,
    currentResultIndex,
    nextResult,
    prevResult,
    clearSearch,
    focusNode,
  };
}

/**
 * GraphSearch - Search bar component with result navigation
 *
 * @param {Object} props
 * @param {string} props.searchQuery - Current search query
 * @param {Function} props.onSearchChange - Callback when search query changes
 * @param {Array} props.searchResults - Array of matching nodes
 * @param {number} props.currentResultIndex - Index of current focused result
 * @param {Function} props.onNext - Navigate to next result
 * @param {Function} props.onPrev - Navigate to previous result
 * @param {Function} props.onClear - Clear search
 * @param {Object} props.inputRef - Ref to pass to input element
 */
function GraphSearch({
  searchQuery,
  onSearchChange,
  searchResults,
  currentResultIndex,
  onNext,
  onPrev,
  onClear,
  inputRef,
}) {
  const hasResults = searchResults.length > 0;
  const hasQuery = searchQuery.trim().length > 0;

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown' || (e.key === 'Enter' && !e.shiftKey)) {
      e.preventDefault();
      onNext?.();
    } else if (e.key === 'ArrowUp' || (e.key === 'Enter' && e.shiftKey)) {
      e.preventDefault();
      onPrev?.();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClear?.();
      inputRef?.current?.blur();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="flex items-center">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search nodes... (Ctrl+F)"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
          />
        </div>

        {/* Results indicator and navigation */}
        {hasQuery && (
          <div className="flex items-center gap-1 px-2 border-l border-gray-200">
            {/* Result count */}
            <span
              className={`text-xs px-1.5 py-0.5 rounded ${
                hasResults
                  ? 'text-gray-600'
                  : 'text-red-600 bg-red-50'
              }`}
            >
              {hasResults
                ? `${currentResultIndex + 1}/${searchResults.length}`
                : '0 results'}
            </span>

            {/* Navigation arrows */}
            {hasResults && (
              <>
                <button
                  onClick={onPrev}
                  className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100"
                  title="Previous result (Shift+Enter)"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  onClick={onNext}
                  className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100"
                  title="Next result (Enter)"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Clear button */}
            <button
              onClick={onClear}
              className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100"
              title="Clear search (Escape)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default GraphSearch;
