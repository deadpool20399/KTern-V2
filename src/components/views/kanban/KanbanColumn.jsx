import { ChevronDown, ChevronRight, AlertCircle } from 'lucide-react';
import KanbanCard from './KanbanCard';

function KanbanColumn({
  column,
  items,
  isCollapsed,
  onToggleCollapse,
  onDragOver,
  onDragLeave,
  onDrop,
  isDragOver,
  wipLimit,
  isOverLimit,
  cardFields,
  artifactType,
  onCardClick,
  onDragStart,
  onDragEnd,
}) {
  if (isCollapsed) {
    return (
      <div
        className="flex-shrink-0 w-10 bg-gray-100 rounded-xl cursor-pointer hover:bg-gray-200 transition-colors"
        onClick={onToggleCollapse}
      >
        <div className="flex flex-col items-center py-4 gap-2">
          <ChevronRight className="w-4 h-4 text-gray-500" />
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: column.color }}
          />
          <span className="text-xs font-medium text-gray-600 writing-mode-vertical transform rotate-180"
            style={{ writingMode: 'vertical-rl' }}
          >
            {column.name}
          </span>
          <span className="text-xs text-gray-400">{items.length}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex-shrink-0 w-72 bg-gray-50 rounded-xl flex flex-col transition-all ${
        isDragOver ? 'ring-2 ring-primary-500 ring-offset-2' : ''
      }`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {/* Column Header */}
      <div className="p-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleCollapse}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: column.color }}
            />
            <span className="font-medium text-sm text-slate-700">
              {column.name}
            </span>
            <span className={`text-xs px-1.5 py-0.5 rounded ${
              isOverLimit ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-600'
            }`}>
              {items.length}
              {wipLimit && `/${wipLimit}`}
            </span>
          </div>
          {isOverLimit && (
            <AlertCircle className="w-4 h-4 text-red-500" title="WIP limit exceeded" />
          )}
        </div>
      </div>

      {/* Cards Container */}
      <div className="flex-1 p-2 space-y-2 overflow-y-auto max-h-[calc(100vh-300px)]">
        {items.map((item) => (
          <KanbanCard
            key={item.id}
            item={item}
            cardFields={cardFields}
            artifactType={artifactType}
            onClick={() => onCardClick?.(item)}
            onDragStart={(e) => onDragStart?.(e, item)}
            onDragEnd={onDragEnd}
          />
        ))}

        {items.length === 0 && (
          <div className="py-8 text-center text-sm text-gray-400">
            Drop items here
          </div>
        )}
      </div>
    </div>
  );
}

export default KanbanColumn;
