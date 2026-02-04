import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Brain, Filter, X } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import SearchBar from '../components/search/SearchBar';
import { useSearch, useArtifactTypes, useArtifacts, useRelationships } from '../data/store';

const toPascalCase = (str) => {
  return (str || '')
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

const filterDates = ['Last 7 days', 'Last 30 days', 'Last 3 months', 'All time'];

const exampleQueries = [
  "What gaps did Michael Chen identify?",
  "Show all high priority requirements",
  "What tests cover REQ-042?",
  "Find all training materials for Finance module",
  "What decisions were made about payment terms?",
];

function Search() {
  const { search, artifactTypes: searchTypes } = useSearch();
  const { artifactTypes, getArtifactType } = useArtifactTypes();
  const { allArtifacts } = useArtifacts();
  const { relationships } = useRelationships();

  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState([]);
  const [activeFilters, setActiveFilters] = useState({
    types: [],
    date: 'All time',
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (searchQuery) => {
    if (searchQuery.trim()) {
      setHasSearched(true);
      const searchResults = search(searchQuery, {});
      setResults(searchResults);
    }
  };

  const handleExampleClick = (example) => {
    setQuery(example);
    handleSearch(example);
  };

  const toggleTypeFilter = (typeId) => {
    setActiveFilters(prev => ({
      ...prev,
      types: prev.types.includes(typeId)
        ? prev.types.filter(t => t !== typeId)
        : [...prev.types, typeId],
    }));
  };

  const clearFilters = () => {
    setActiveFilters({ types: [], date: 'All time' });
  };

  const filteredResults = results.filter(result => {
    if (activeFilters.types.length > 0 && !activeFilters.types.includes(result.typeId)) {
      return false;
    }
    return true;
  });

  const activeFilterCount = activeFilters.types.length +
    (activeFilters.date !== 'All time' ? 1 : 0);

  // Calculate stats
  const totalArtifacts = allArtifacts?.length || 0;
  const totalRelationships = relationships?.length || 0;

  return (
    <div className="p-6">
      {!hasSearched ? (
        // Hero Search View
        <div className="max-w-3xl mx-auto pt-20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl mb-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Search Project Memory</h1>
            <p className="text-gray-500">
              Ask questions in natural language. KTern understands context and connections.
            </p>
          </div>

          <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />

          <div className="mt-8">
            <p className="text-sm text-gray-500 mb-3">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {exampleQueries.map((example, index) => (
                <button
                  key={index}
                  onClick={() => handleExampleClick(example)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <p className="text-3xl font-bold text-primary-500">{artifactTypes.length}</p>
              <p className="text-sm text-gray-500">Artifact types</p>
            </div>
            <div className="p-4">
              <p className="text-3xl font-bold text-primary-500">{totalArtifacts}</p>
              <p className="text-sm text-gray-500">Total artifacts</p>
            </div>
            <div className="p-4">
              <p className="text-3xl font-bold text-primary-500">{totalRelationships}</p>
              <p className="text-sm text-gray-500">Connections mapped</p>
            </div>
          </div>
        </div>
      ) : (
        // Results View
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="w-64 flex-shrink-0">
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 sticky top-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">Filters</h3>
                  {activeFilterCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-primary-600 hover:text-primary-700"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="mb-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Artifact Type
                  </p>
                  <div className="space-y-2">
                    {artifactTypes.map(type => (
                      <label key={type.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={activeFilters.types.includes(type.id)}
                          onChange={() => toggleTypeFilter(type.id)}
                          className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                        />
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: type.color }}
                        />
                        <span className="text-sm text-gray-700">{type.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Date Range
                  </p>
                  <select
                    value={activeFilters.date}
                    onChange={(e) => setActiveFilters(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {filterDates.map(date => (
                      <option key={date} value={date}>{date}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="flex-1">
            <div className="mb-6">
              <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />
            </div>

            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                <span className="font-medium text-slate-900">{filteredResults.length}</span> results for "{query}"
              </p>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  showFilters
                    ? 'bg-primary-100 text-primary-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="bg-primary-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Active Filters Pills */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {activeFilters.types.map(typeId => {
                  const type = getArtifactType(typeId);
                  return (
                    <button
                      key={typeId}
                      onClick={() => toggleTypeFilter(typeId)}
                      className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-white"
                      style={{ backgroundColor: type?.color || '#6B7280' }}
                    >
                      {type?.name || typeId}
                      <X className="w-3 h-3" />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="space-y-4">
              {filteredResults.map(result => {
                const type = getArtifactType(result.typeId);
                const Icon = type ? LucideIcons[toPascalCase(type.icon)] || LucideIcons.File : LucideIcons.File;

                return (
                  <Link
                    key={result.id}
                    to={`/artifact/${result.id}`}
                    className="block bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${type?.color || '#6B7280'}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: type?.color || '#6B7280' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="px-2 py-0.5 rounded text-xs font-medium text-white"
                            style={{ backgroundColor: type?.color || '#6B7280' }}
                          >
                            {type?.name?.toUpperCase() || 'ARTIFACT'}
                          </span>
                          <span className="text-sm font-mono text-gray-400">{result.id}</span>
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-1">
                          {result.values?.title || 'Untitled'}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {result.values?.description || result.values?.content || 'No description available'}
                        </p>
                        <p className="text-xs text-gray-400 mt-2">
                          Updated {new Date(result.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {filteredResults.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No results match your search</p>
                <button
                  onClick={() => {
                    setQuery('');
                    setHasSearched(false);
                    clearFilters();
                  }}
                  className="mt-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
