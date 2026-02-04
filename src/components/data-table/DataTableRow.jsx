import { ExternalLink } from 'lucide-react';

function DataTableRow({
  row,
  columns,
  onClick,
  enableSelection,
  selected,
  onSelect,
  artifactType,
  isEven,
  isFocused,
}) {
  const handleCheckboxChange = (e) => {
    e.stopPropagation();
    onSelect(e.target.checked);
  };

  const handleCheckboxClick = (e) => {
    e.stopPropagation();
  };

  return (
    <tr
      className={`hover:bg-primary-50 cursor-pointer transition-colors ${
        selected ? 'bg-primary-50' : isEven ? 'bg-white' : 'bg-gray-50/50'
      } ${isFocused ? 'ring-2 ring-inset ring-primary-500' : ''}`}
      onClick={onClick}
    >
      {enableSelection && (
        <td className="w-12 px-4 py-3">
          <input
            type="checkbox"
            checked={selected}
            onChange={handleCheckboxChange}
            onClick={handleCheckboxClick}
            className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
          />
        </td>
      )}
      {columns.map((column) => (
        <td
          key={column.id}
          className="px-4 py-3 text-sm"
          style={{ maxWidth: column.maxWidth }}
        >
          <CellRenderer
            column={column}
            row={row}
            artifactType={artifactType}
          />
        </td>
      ))}
    </tr>
  );
}

function CellRenderer({ column, row, artifactType }) {
  const value = column.accessor ? column.accessor(row) : row[column.id];

  // Custom renderer
  if (column.render) {
    return column.render(value, row, artifactType);
  }

  // Handle null/undefined
  if (value == null || value === '') {
    return <span className="text-gray-300">—</span>;
  }

  // Status column
  if (column.id === 'status') {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === value);
    const style = statusDef
      ? { backgroundColor: statusDef.color, color: '#fff' }
      : { backgroundColor: '#6B7280', color: '#fff' };

    return (
      <span
        className="inline-flex px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap"
        style={style}
      >
        {statusDef?.name || value}
      </span>
    );
  }

  // ID column
  if (column.id === 'id') {
    return (
      <span className="font-mono text-gray-500 text-xs">{value}</span>
    );
  }

  // Date column
  if (column.type === 'date') {
    try {
      const date = new Date(value);
      return (
        <span className="text-gray-600 whitespace-nowrap">
          {date.toLocaleDateString()}
        </span>
      );
    } catch {
      return <span className="text-gray-600">{value}</span>;
    }
  }

  // Number column
  if (column.type === 'number') {
    return <span className="text-gray-900 font-medium tabular-nums">{value}</span>;
  }

  // Tags/Array column
  if (Array.isArray(value)) {
    return (
      <div className="flex flex-wrap gap-1">
        {value.slice(0, 3).map((tag, i) => (
          <span
            key={i}
            className="inline-flex px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
          >
            {tag}
          </span>
        ))}
        {value.length > 3 && (
          <span className="text-gray-400 text-xs">+{value.length - 3}</span>
        )}
      </div>
    );
  }

  // URL column
  if (column.type === 'url' && value) {
    return (
      <a
        href={value}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary-600 hover:text-primary-700 flex items-center gap-1"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="truncate max-w-[200px]">{value}</span>
        <ExternalLink className="w-3 h-3 flex-shrink-0" />
      </a>
    );
  }

  // Boolean column
  if (column.type === 'boolean' || typeof value === 'boolean') {
    return (
      <span className={value ? 'text-green-600' : 'text-gray-400'}>
        {value ? 'Yes' : 'No'}
      </span>
    );
  }

  // Default: text with truncation
  const stringValue = String(value);
  const maxLength = column.maxLength || 50;
  const truncated = stringValue.length > maxLength;

  return (
    <span
      className="text-gray-900"
      title={truncated ? stringValue : undefined}
    >
      {truncated ? `${stringValue.substring(0, maxLength)}...` : stringValue}
    </span>
  );
}

export default DataTableRow;
