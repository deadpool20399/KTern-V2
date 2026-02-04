import { useState } from 'react';
import { Palette, Type, Layers, Sparkles } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import ColorInput from './ColorInput';

const colorGroups = [
  {
    id: 'primary',
    label: 'Primary',
    description: 'Main brand color for buttons, links, and key elements',
  },
  {
    id: 'accent',
    label: 'Accent',
    description: 'Secondary brand color for highlights and accents',
  },
  {
    id: 'success',
    label: 'Success',
    description: 'Positive actions, confirmations, and success states',
  },
  {
    id: 'warning',
    label: 'Warning',
    description: 'Warnings, alerts, and attention-grabbing elements',
  },
  {
    id: 'danger',
    label: 'Danger',
    description: 'Errors, destructive actions, and critical alerts',
  },
];

const surfaceColors = [
  {
    id: 'background',
    label: 'Background',
    description: 'Page background color',
  },
  {
    id: 'surface',
    label: 'Surface',
    description: 'Card and panel background',
  },
  {
    id: 'surfaceHover',
    label: 'Surface Hover',
    description: 'Hover state for surfaces',
  },
  {
    id: 'border',
    label: 'Border',
    description: 'Border and divider color',
  },
  {
    id: 'text',
    label: 'Text',
    description: 'Primary text color',
  },
  {
    id: 'textSecondary',
    label: 'Text Secondary',
    description: 'Secondary text color',
  },
  {
    id: 'textMuted',
    label: 'Text Muted',
    description: 'Muted and placeholder text',
  },
];

const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];

function ThemeCustomizer() {
  const { theme, updateColor, updateSurfaceColor } = useTheme();
  const [activeColorGroup, setActiveColorGroup] = useState('primary');
  const [activeSection, setActiveSection] = useState('brand');

  return (
    <div className="space-y-6">
      {/* Section Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        {[
          { id: 'brand', label: 'Brand Colors', icon: Palette },
          { id: 'surface', label: 'Surface Colors', icon: Layers },
        ].map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeSection === section.id
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <section.icon className="w-4 h-4" />
            {section.label}
          </button>
        ))}
      </div>

      {activeSection === 'brand' && (
        <div className="grid grid-cols-3 gap-6">
          {/* Color Group Selector */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-slate-900 mb-4">Color Palette</h3>
            <div className="space-y-2">
              {colorGroups.map((group) => (
                <button
                  key={group.id}
                  onClick={() => setActiveColorGroup(group.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left ${
                    activeColorGroup === group.id
                      ? 'bg-primary-50 border border-primary-200'
                      : 'hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-lg"
                    style={{ backgroundColor: theme.colors[group.id][500] }}
                  />
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        activeColorGroup === group.id
                          ? 'text-primary-700'
                          : 'text-slate-900'
                      }`}
                    >
                      {group.label}
                    </p>
                    <p className="text-xs text-gray-500">{group.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Shade Editor */}
          <div className="col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900">
                {colorGroups.find((g) => g.id === activeColorGroup)?.label} Shades
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Base color:</span>
                <ColorInput
                  value={theme.colors[activeColorGroup][500]}
                  onChange={(value) => updateColor(activeColorGroup, '500', value)}
                  size="sm"
                />
              </div>
            </div>

            {/* Color Scale Preview */}
            <div className="flex rounded-lg overflow-hidden mb-6">
              {shades.map((shade) => (
                <div
                  key={shade}
                  className="flex-1 h-12 relative group"
                  style={{ backgroundColor: theme.colors[activeColorGroup][shade] }}
                >
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity px-1 py-0.5 rounded bg-black/50 text-white">
                    {shade}
                  </span>
                </div>
              ))}
            </div>

            {/* Individual Shade Editors */}
            <div className="grid grid-cols-5 gap-4">
              {shades.map((shade) => (
                <div key={shade}>
                  <label className="block text-xs text-gray-500 mb-1.5">
                    Shade {shade}
                  </label>
                  <ColorInput
                    value={theme.colors[activeColorGroup][shade]}
                    onChange={(value) => updateColor(activeColorGroup, shade, value)}
                    showHex
                    size="sm"
                  />
                </div>
              ))}
            </div>

            {/* Quick Generate Tip */}
            <div className="mt-6 p-4 bg-accent-50 border border-accent-200 rounded-lg">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-accent-800">
                    Quick Tip: Base Color
                  </p>
                  <p className="text-xs text-accent-700 mt-1">
                    For best results, set your main brand color as shade 500.
                    Use lighter shades (50-400) for backgrounds and hover states,
                    and darker shades (600-900) for text and active states.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'surface' && (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-slate-900 mb-4">Surface & Text Colors</h3>
          <div className="grid grid-cols-3 gap-6">
            {surfaceColors.map((color) => (
              <div
                key={color.id}
                className="p-4 rounded-lg border border-gray-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {color.label}
                    </p>
                    <p className="text-xs text-gray-500">{color.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ColorInput
                    value={theme.colors[color.id]}
                    onChange={(value) => updateSurfaceColor(color.id, value)}
                    showHex
                  />
                  <div
                    className="flex-1 h-10 rounded-lg border border-gray-200"
                    style={{ backgroundColor: theme.colors[color.id] }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Preview */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-slate-900 mb-3">Preview</h4>
            <div
              className="p-6 rounded-xl"
              style={{ backgroundColor: theme.colors.background }}
            >
              <div
                className="p-4 rounded-lg border"
                style={{
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                }}
              >
                <h5
                  className="text-base font-semibold mb-1"
                  style={{ color: theme.colors.text }}
                >
                  Sample Card Title
                </h5>
                <p
                  className="text-sm mb-2"
                  style={{ color: theme.colors.textSecondary }}
                >
                  This is some secondary text that describes the content.
                </p>
                <p
                  className="text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  Updated 2 hours ago
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ThemeCustomizer;
