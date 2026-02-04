import { useState, useMemo, useCallback } from 'react';
import { Plus, MoreHorizontal, ChevronDown, ChevronRight } from 'lucide-react';
import KanbanColumn from '../kanban/KanbanColumn';
import KanbanCard from '../kanban/KanbanCard';

function KanbanView({
  view,
  data,
  groupedData,
  totalCount,
  artifactType,
  artifactTypes,
  onViewChange,
  onArtifactClick,
  onArtifactUpdate,
  onArtifactDelete,
}) {
  const [collapsedColumns, setCollapsedColumns] = useState(new Set());
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  // Get groupBy field from view config
  const groupByField = view?.config?.groupBy || 'status';
  const cardFields = view?.config?.cardFields || ['id', 'title'];
  const wipLimits = view?.config?.wipLimits || {};

  // Get columns based on groupBy field
  const columns = useMemo(() => {
    if (groupByField === 'status' && artifactType?.statusWorkflow) {
      return artifactType.statusWorkflow.map(status => ({
        id: status.id,
        name: status.name,
        color: status.color,
      }));
    }

    // For other select fields, get options from attribute
    const attr = artifactType?.attributes?.find(a => a.id === groupByField);
    if (attr?.options) {
      return attr.options.map(opt => ({
        id: typeof opt === 'string' ? opt : opt.value,
        name: typeof opt === 'string' ? opt : opt.label,
        color: '#6B7280',
      }));
    }

    // Extract unique values from data
    const uniqueValues = new Set();
    data.forEach(item => {
      const value = item.values?.[groupByField] ?? item[groupByField];
      if (value) uniqueValues.add(value);
    });

    return Array.from(uniqueValues).map(value => ({
      id: value,
      name: String(value),
      color: '#6B7280',
    }));
  }, [groupByField, artifactType, data]);

  // Group data by column
  const columnData = useMemo(() => {
    const groups = {};

    // Initialize all columns
    columns.forEach(col => {
      groups[col.id] = [];
    });

    // Add 'Unassigned' column for items without value
    groups['__unassigned__'] = [];

    // Distribute data into columns
    data.forEach(item => {
      const value = item.values?.[groupByField] ?? item[groupByField];
      if (value && groups[value]) {
        groups[value].push(item);
      } else {
        groups['__unassigned__'].push(item);
      }
    });

    return groups;
  }, [data, columns, groupByField]);

  // Toggle column collapse
  const toggleCollapse = (columnId) => {
    setCollapsedColumns(prev => {
      const next = new Set(prev);
      if (next.has(columnId)) {
        next.delete(columnId);
      } else {
        next.add(columnId);
      }
      return next;
    });
  };

  // Drag handlers
  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', item.id);
  };

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(columnId);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    setDragOverColumn(null);

    if (!draggedItem) return;

    // Check WIP limit
    const wipLimit = wipLimits[columnId];
    const currentCount = columnData[columnId]?.length || 0;
    if (wipLimit && currentCount >= wipLimit) {
      alert(`WIP limit (${wipLimit}) reached for this column`);
      setDraggedItem(null);
      return;
    }

    // Update the artifact
    const newValue = columnId === '__unassigned__' ? null : columnId;

    if (groupByField === 'status') {
      onArtifactUpdate?.(draggedItem.id, { status: newValue });
    } else {
      onArtifactUpdate?.(draggedItem.id, {
        values: {
          ...draggedItem.values,
          [groupByField]: newValue,
        },
      });
    }

    setDraggedItem(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverColumn(null);
  };

  // Check if unassigned column has items
  const hasUnassigned = columnData['__unassigned__']?.length > 0;

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 min-h-[500px]">
      {/* Unassigned column (if has items) */}
      {hasUnassigned && (
        <KanbanColumn
          column={{ id: '__unassigned__', name: 'Unassigned', color: '#9CA3AF' }}
          items={columnData['__unassigned__']}
          isCollapsed={collapsedColumns.has('__unassigned__')}
          onToggleCollapse={() => toggleCollapse('__unassigned__')}
          onDragOver={(e) => handleDragOver(e, '__unassigned__')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, '__unassigned__')}
          isDragOver={dragOverColumn === '__unassigned__'}
          cardFields={cardFields}
          artifactType={artifactType}
          onCardClick={onArtifactClick}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        />
      )}

      {/* Regular columns */}
      {columns.map((column) => {
        const items = columnData[column.id] || [];
        const isCollapsed = collapsedColumns.has(column.id);
        const wipLimit = wipLimits[column.id];
        const isOverLimit = wipLimit && items.length > wipLimit;

        return (
          <KanbanColumn
            key={column.id}
            column={column}
            items={items}
            isCollapsed={isCollapsed}
            onToggleCollapse={() => toggleCollapse(column.id)}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
            isDragOver={dragOverColumn === column.id}
            wipLimit={wipLimit}
            isOverLimit={isOverLimit}
            cardFields={cardFields}
            artifactType={artifactType}
            onCardClick={onArtifactClick}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          />
        );
      })}
    </div>
  );
}

export default KanbanView;
