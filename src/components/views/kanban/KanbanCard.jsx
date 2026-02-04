import { useMemo } from 'react';
import { GripVertical } from 'lucide-react';

function KanbanCard({
  item,
  cardFields,
  artifactType,
  onClick,
  onDragStart,
  onDragEnd,
}) {
  // Get display values based on cardFields config
  const displayValues = useMemo(() => {
    const values = {};

    cardFields.forEach(fieldId => {
      if (fieldId === 'id') {
        values.id = item.id;
      } else if (fieldId === 'title') {
        values.title = item.values?.title || 'Untitled';
      } else if (fieldId === 'status') {
        values.status = item.status;
      } else if (fieldId === 'updatedAt') {
        values.updatedAt = item.updatedAt;
      } else if (fieldId === 'createdAt') {
        values.createdAt = item.createdAt;
      } else {
        values[fieldId] = item.values?.[fieldId];
      }
    });

    return values;
  }, [item, cardFields]);

  // Get attribute config for formatting
  const getAttributeConfig = (fieldId) => {
    return artifactType?.attributes?.find(a => a.id === fieldId);
  };

  // Format value for display
  const formatValue = (fieldId, value) => {
    if (value === null || value === undefined) return null;

    const attr = getAttributeConfig(fieldId);

    if (fieldId === 'updatedAt' || fieldId === 'createdAt' || attr?.type === 'date') {
      try {
        return new Date(value).toLocaleDateString();
      } catch {
        return value;
      }
    }

    if (Array.isArray(value)) {
      return value.slice(0, 2).join(', ') + (value.length > 2 ? ` +${value.length - 2}` : '');
    }

    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }

    return String(value);
  };

  // Get priority color if applicable
  const priorityField = artifactType?.attributes?.find(a =>
    a.id === 'priority' || a.name?.toLowerCase() === 'priority'
  );
  const priority = item.values?.priority;
  const priorityColor = getPriorityColor(priority);

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200 p-3 cursor-pointer hover:shadow-md transition-shadow group"
    >
      {/* Drag handle & ID */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 cursor-grab" />
          <span className="text-xs font-mono text-gray-400">{item.id}</span>
        </div>
        {priorityColor && (
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: priorityColor }}
            title={priority}
          />
        )}
      </div>

      {/* Title */}
      <h4 className="font-medium text-sm text-slate-800 mb-2 line-clamp-2">
        {displayValues.title}
      </h4>

      {/* Additional fields */}
      <div className="space-y-1">
        {cardFields
          .filter(f => f !== 'id' && f !== 'title' && displayValues[f])
          .slice(0, 3)
          .map(fieldId => {
            const attr = getAttributeConfig(fieldId);
            const value = formatValue(fieldId, displayValues[fieldId]);
            if (!value) return null;

            return (
              <div key={fieldId} className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">
                  {attr?.name || fieldId}:
                </span>
                <span className="text-gray-600 truncate">
                  {value}
                </span>
              </div>
            );
          })}
      </div>

      {/* Tags if present */}
      {item.values?.tags && item.values.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {item.values.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
            >
              {tag}
            </span>
          ))}
          {item.values.tags.length > 3 && (
            <span className="text-xs text-gray-400">
              +{item.values.tags.length - 3}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// Helper to get priority color
function getPriorityColor(priority) {
  if (!priority) return null;
  const p = String(priority).toLowerCase();
  if (p === 'critical' || p === 'highest') return '#DC2626';
  if (p === 'high') return '#F59E0B';
  if (p === 'medium' || p === 'normal') return '#3B82F6';
  if (p === 'low') return '#10B981';
  if (p === 'lowest') return '#6B7280';
  return null;
}

export default KanbanCard;
