import { useState } from 'react';

const presetColors = [
  '#0070F2', // Primary blue
  '#00B4F0', // Accent cyan
  '#F0AB00', // Warning orange
  '#10B981', // Success green
  '#8B5CF6', // Purple
  '#EF4444', // Red
  '#F97316', // Orange
  '#FBBF24', // Yellow
  '#6366F1', // Indigo
  '#EC4899', // Pink
  '#14B8A6', // Teal
  '#64748B', // Slate
  '#84CC16', // Lime
  '#06B6D4', // Cyan
  '#A855F7', // Violet
  '#F43F5E', // Rose
];

function ColorPicker({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [customColor, setCustomColor] = useState(value || '#0070F2');

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Color
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center gap-2 bg-white"
      >
        <div
          className="w-5 h-5 rounded-full border border-gray-300"
          style={{ backgroundColor: value || '#0070F2' }}
        />
        <span className="text-gray-700">{value || '#0070F2'}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute z-20 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-3">
            <div className="grid grid-cols-8 gap-1 mb-3">
              {presetColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => {
                    onChange(color);
                    setIsOpen(false);
                  }}
                  className={`w-6 h-6 rounded-full border-2 ${
                    value === color ? 'border-gray-900' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="color"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
                className="w-10 h-10 rounded border border-gray-200 cursor-pointer"
              />
              <input
                type="text"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
                placeholder="#000000"
                className="flex-1 px-2 py-1 border border-gray-200 rounded text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  onChange(customColor);
                  setIsOpen(false);
                }}
                className="px-3 py-1 bg-primary-500 text-white rounded text-sm hover:bg-primary-600"
              >
                Apply
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ColorPicker;
