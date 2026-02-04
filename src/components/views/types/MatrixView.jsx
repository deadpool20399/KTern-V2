import { useMemo, useState } from 'react';
import { Check, X, Link2 } from 'lucide-react';
import { useArtifacts, useRelationships, useArtifactTypes } from '../../../data/store';

function MatrixView({
  view,
  data,
  totalCount,
  artifactType,
  artifactTypes,
  onViewChange,
  onArtifactClick,
  onArtifactUpdate,
  onArtifactDelete,
}) {
  const { allArtifacts } = useArtifacts();
  const { relationships } = useRelationships();
  const { getArtifactType } = useArtifactTypes();

  const [hoveredCell, setHoveredCell] = useState(null);

  // Get row and column artifact types from config
  const rowTypeId = view?.config?.rowsFromType || view?.artifactTypes?.[0];
  const colTypeId = view?.config?.columnsFromType;
  const relationshipTypeId = view?.config?.relationshipType;

  const rowType = getArtifactType(rowTypeId);
  const colType = colTypeId ? getArtifactType(colTypeId) : null;

  // If no column type specified, use status as columns
  const useStatusAsColumns = !colTypeId && artifactType?.hasStatusWorkflow;

  // Get row items
  const rowItems = useMemo(() => {
    return allArtifacts.filter(a => a.typeId === rowTypeId);
  }, [allArtifacts, rowTypeId]);

  // Get column items or status values
  const columnItems = useMemo(() => {
    if (useStatusAsColumns && artifactType?.statusWorkflow) {
      return artifactType.statusWorkflow.map(s => ({
        id: s.id,
        title: s.name,
        color: s.color,
        isStatus: true,
      }));
    }

    if (colTypeId) {
      return allArtifacts
        .filter(a => a.typeId === colTypeId)
        .map(a => ({
          id: a.id,
          title: a.values?.title || 'Untitled',
          color: colType?.color,
          isStatus: false,
        }));
    }

    return [];
  }, [allArtifacts, colTypeId, useStatusAsColumns, artifactType, colType]);

  // Build relationship map
  const relationshipMap = useMemo(() => {
    const map = new Map();

    if (useStatusAsColumns) {
      // Map row items to their status
      rowItems.forEach(item => {
        if (item.status) {
          const key = `${item.id}-${item.status}`;
          map.set(key, { hasRelation: true, artifact: item });
        }
      });
    } else if (relationshipTypeId) {
      // Map based on relationships
      relationships
        .filter(r => r.typeId === relationshipTypeId)
        .forEach(rel => {
          const key1 = `${rel.sourceId}-${rel.targetId}`;
          const key2 = `${rel.targetId}-${rel.sourceId}`;
          map.set(key1, { hasRelation: true, relationship: rel });
          map.set(key2, { hasRelation: true, relationship: rel });
        });
    }

    return map;
  }, [rowItems, relationships, relationshipTypeId, useStatusAsColumns]);

  // Check if cell has relationship
  const getCellData = (rowId, colId) => {
    const key = `${rowId}-${colId}`;
    return relationshipMap.get(key);
  };

  // Calculate coverage stats
  const coverageStats = useMemo(() => {
    let covered = 0;
    let total = rowItems.length;

    rowItems.forEach(row => {
      const hasCoverage = columnItems.some(col => getCellData(row.id, col.id));
      if (hasCoverage) covered++;
    });

    return {
      covered,
      total,
      percentage: total > 0 ? Math.round((covered / total) * 100) : 0,
    };
  }, [rowItems, columnItems, getCellData]);

  if (columnItems.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
        <p className="text-gray-500 mb-2">Matrix view requires configuration</p>
        <p className="text-sm text-gray-400">
          Set up row and column artifact types in view settings
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Stats */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
        <div className="text-sm text-gray-600">
          {rowItems.length} {rowType?.namePlural || 'items'} × {columnItems.length} {colType?.namePlural || 'columns'}
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <span className="text-gray-500">Coverage:</span>{' '}
            <span className={`font-medium ${
              coverageStats.percentage >= 80 ? 'text-green-600' :
              coverageStats.percentage >= 50 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {coverageStats.percentage}%
            </span>
            <span className="text-gray-400 ml-1">
              ({coverageStats.covered}/{coverageStats.total})
            </span>
          </div>
        </div>
      </div>

      {/* Matrix table */}
      <div className="overflow-auto max-h-[600px]">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10">
            <tr>
              {/* Corner cell */}
              <th className="bg-gray-100 border-b border-r border-gray-200 p-2 min-w-[200px] sticky left-0 z-20">
                <span className="text-xs font-medium text-gray-500">
                  {rowType?.name || 'Row'} / {colType?.name || 'Status'}
                </span>
              </th>
              {/* Column headers */}
              {columnItems.map((col) => (
                <th
                  key={col.id}
                  className="bg-gray-100 border-b border-r border-gray-200 p-2 min-w-[100px] max-w-[150px]"
                >
                  <div className="flex flex-col items-center gap-1">
                    {col.isStatus && col.color && (
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: col.color }}
                      />
                    )}
                    <span className="text-xs font-medium text-gray-700 truncate max-w-full">
                      {col.title}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rowItems.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {/* Row header */}
                <td
                  className="bg-white border-b border-r border-gray-200 p-2 sticky left-0 cursor-pointer hover:bg-gray-50"
                  onClick={() => onArtifactClick?.(row)}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-gray-400">
                      {row.id}
                    </span>
                    <span className="text-sm text-slate-700 truncate max-w-[150px]">
                      {row.values?.title || 'Untitled'}
                    </span>
                  </div>
                </td>
                {/* Data cells */}
                {columnItems.map((col) => {
                  const cellData = getCellData(row.id, col.id);
                  const isHovered = hoveredCell === `${row.id}-${col.id}`;

                  return (
                    <td
                      key={col.id}
                      className={`border-b border-r border-gray-200 p-2 text-center cursor-pointer transition-colors ${
                        cellData?.hasRelation
                          ? 'bg-green-50 hover:bg-green-100'
                          : 'hover:bg-gray-100'
                      }`}
                      onMouseEnter={() => setHoveredCell(`${row.id}-${col.id}`)}
                      onMouseLeave={() => setHoveredCell(null)}
                      onClick={() => {
                        if (cellData?.artifact) {
                          onArtifactClick?.(cellData.artifact);
                        }
                      }}
                    >
                      {cellData?.hasRelation ? (
                        <div className="flex items-center justify-center">
                          {cellData.relationship ? (
                            <Link2 className="w-4 h-4 text-green-600" />
                          ) : (
                            <Check className="w-4 h-4 text-green-600" />
                          )}
                        </div>
                      ) : isHovered ? (
                        <X className="w-4 h-4 text-gray-300 mx-auto" />
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>

        {rowItems.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            No items to display
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 p-3 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-50 border border-green-200 rounded flex items-center justify-center">
            <Check className="w-3 h-3 text-green-600" />
          </div>
          <span>Linked / Matched</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white border border-gray-200 rounded" />
          <span>No link</span>
        </div>
      </div>
    </div>
  );
}

export default MatrixView;
