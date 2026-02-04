import { useState, useRef, useEffect } from 'react';
import { Pipette } from 'lucide-react';

// Preset colors for quick selection
const presetColors = [
  '#EF4444', '#F97316', '#F59E0B', '#EAB308',
  '#84CC16', '#22C55E', '#10B981', '#14B8A6',
  '#06B6D4', '#0EA5E9', '#3B82F6', '#6366F1',
  '#8B5CF6', '#A855F7', '#D946EF', '#EC4899',
];

function ColorInput({ value, onChange, showHex = false, size = 'md' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const popoverRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (/^#[0-9A-Fa-f]{6}$/.test(newValue)) {
      onChange(newValue);
    }
  };

  const handleColorChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
  };

  const handlePresetClick = (color) => {
    setInputValue(color);
    onChange(color);
    setIsOpen(false);
  };

  const sizeClasses = {
    sm: {
      button: 'w-8 h-8',
      input: 'text-xs px-2 py-1',
    },
    md: {
      button: 'w-10 h-10',
      input: 'text-sm px-3 py-1.5',
    },
    lg: {
      button: 'w-12 h-12',
      input: 'text-base px-3 py-2',
    },
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2">
        {/* Color Swatch Button */}
        <button
          ref={buttonRef}
          onClick={() => setIsOpen(!isOpen)}
          className={`${sizeClasses[size].button} rounded-lg border-2 border-gray-200 shadow-sm hover:border-gray-300 transition-colors overflow-hidden`}
          style={{ backgroundColor: value }}
          title="Click to pick color"
        >
          <span className="sr-only">Pick color</span>
        </button>

        {/* Hex Input */}
        {showHex && (
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            className={`${sizeClasses[size].input} w-24 border border-gray-200 rounded-lg font-mono uppercase focus:outline-none focus:ring-2 focus:ring-primary-500`}
            placeholder="#000000"
          />
        )}
      </div>

      {/* Color Picker Popover */}
      {isOpen && (
        <div
          ref={popoverRef}
          className="absolute z-50 top-full left-0 mt-2 p-4 bg-white rounded-xl shadow-xl border border-gray-200"
          style={{ minWidth: '240px' }}
        >
          {/* Native Color Picker */}
          <div className="mb-4">
            <label className="block text-xs text-gray-500 mb-2">
              Color Picker
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={value}
                onChange={handleColorChange}
                className="w-full h-10 rounded-lg cursor-pointer border-0"
              />
              <button
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                title="Use eyedropper"
              >
                <Pipette className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Preset Colors */}
          <div>
            <label className="block text-xs text-gray-500 mb-2">
              Preset Colors
            </label>
            <div className="grid grid-cols-8 gap-1.5">
              {presetColors.map((color) => (
                <button
                  key={color}
                  onClick={() => handlePresetClick(color)}
                  className={`w-6 h-6 rounded-md border-2 transition-transform hover:scale-110 ${
                    value.toLowerCase() === color.toLowerCase()
                      ? 'border-gray-900 ring-2 ring-offset-1 ring-gray-400'
                      : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Hex Input in Popover */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <label className="block text-xs text-gray-500 mb-2">
              Hex Color
            </label>
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg font-mono text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="#000000"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default ColorInput;
