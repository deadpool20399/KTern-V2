import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { nodeColors } from '../../data/mockData';

function SearchResult({ result }) {
  const getModuleColor = (module) => {
    switch (module) {
      case 'FI':
        return 'bg-primary-100 text-primary-700';
      case 'MM':
        return 'bg-purple-100 text-purple-700';
      case 'SD':
        return 'bg-accent-100 text-accent-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="px-2 py-0.5 rounded text-xs font-medium text-white"
              style={{ backgroundColor: nodeColors[result.type] }}
            >
              {result.type.toUpperCase()}
            </span>
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getModuleColor(result.module)}`}>
              {result.module}
            </span>
            <span className="text-xs text-gray-400">
              {result.relevance}% match
            </span>
          </div>
          <Link
            to={`/artifact/${result.id}`}
            className="text-lg font-semibold text-slate-900 hover:text-primary-600"
          >
            {result.id}: {result.title}
          </Link>
          <p className="text-sm text-gray-600 mt-2 line-clamp-2">{result.excerpt}</p>
          <p className="text-xs text-gray-400 mt-2">Last modified: {result.lastModified}</p>
        </div>
        <Link
          to={`/artifact/${result.id}`}
          className="flex-shrink-0 ml-4 p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
        >
          <ExternalLink className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}

export default SearchResult;
