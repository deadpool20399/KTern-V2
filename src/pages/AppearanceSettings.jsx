import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Palette,
  Sun,
  Moon,
  Monitor,
  Check,
  RotateCcw,
  Download,
  Upload,
  ChevronRight,
  Sparkles,
  Circle,
  Square,
  RectangleHorizontal,
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import ThemeSelector from '../components/settings/ThemeSelector';
import ThemeCustomizer from '../components/settings/ThemeCustomizer';
import ThemePreview from '../components/settings/ThemePreview';

function AppearanceSettings() {
  const {
    theme,
    settings,
    presetThemes,
    setTheme,
    setBorderRadius,
    setDensity,
    resetToDefault,
    exportTheme,
    importTheme,
    isDarkTheme,
    isCustomTheme,
  } = useTheme();

  const [activeTab, setActiveTab] = useState('themes');
  const [showImportModal, setShowImportModal] = useState(false);
  const [importJson, setImportJson] = useState('');
  const [importError, setImportError] = useState('');

  const handleExport = () => {
    const json = exportTheme();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ktern-theme-${theme.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    if (importTheme(importJson)) {
      setShowImportModal(false);
      setImportJson('');
      setImportError('');
    } else {
      setImportError('Invalid theme file. Please check the JSON format.');
    }
  };

  const lightThemes = presetThemes.filter((t) => t.category === 'light');
  const darkThemes = presetThemes.filter((t) => t.category === 'dark');

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-primary-600">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span>Settings</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900">Appearance</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              Appearance Settings
            </h1>
            <p className="text-gray-500 mt-1">
              Customize the look and feel of your KTern workspace
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export Theme
            </button>
            <button
              onClick={() => setShowImportModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Import Theme
            </button>
            <button
              onClick={resetToDefault}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset to Default
            </button>
          </div>
        </div>
      </div>

      {/* Current Theme Info */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: theme.colors.primary[500] }}
            >
              {isDarkTheme ? (
                <Moon className="w-7 h-7 text-white" />
              ) : (
                <Sun className="w-7 h-7 text-white" />
              )}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {theme.name}
                {isCustomTheme && (
                  <span className="ml-2 px-2 py-0.5 text-xs bg-accent-100 text-accent-700 rounded-full">
                    Custom
                  </span>
                )}
              </h2>
              <p className="text-sm text-gray-500">{theme.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                Mode
              </p>
              <p className="text-sm font-medium text-slate-900 capitalize">
                {theme.category}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                Corners
              </p>
              <p className="text-sm font-medium text-slate-900 capitalize">
                {settings.borderRadius}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                Density
              </p>
              <p className="text-sm font-medium text-slate-900 capitalize">
                {settings.density}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        {[
          { id: 'themes', label: 'Themes', icon: Palette },
          { id: 'customize', label: 'Customize', icon: Sparkles },
          { id: 'preview', label: 'Preview', icon: Monitor },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'themes' && (
        <div className="space-y-8">
          {/* Light Themes */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sun className="w-5 h-5 text-warning-500" />
              <h3 className="text-lg font-semibold text-slate-900">
                Light Themes
              </h3>
            </div>
            <ThemeSelector
              themes={lightThemes}
              selectedThemeId={theme.id}
              onSelectTheme={setTheme}
            />
          </div>

          {/* Dark Themes */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Moon className="w-5 h-5 text-primary-500" />
              <h3 className="text-lg font-semibold text-slate-900">
                Dark Themes
              </h3>
            </div>
            <ThemeSelector
              themes={darkThemes}
              selectedThemeId={theme.id}
              onSelectTheme={setTheme}
            />
          </div>

          {/* Appearance Options */}
          <div className="grid grid-cols-2 gap-6">
            {/* Border Radius */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-slate-900 mb-4">
                Corner Style
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'sharp', label: 'Sharp', icon: Square },
                  { id: 'rounded', label: 'Rounded', icon: RectangleHorizontal },
                  { id: 'pill', label: 'Pill', icon: Circle },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setBorderRadius(option.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-colors ${
                      settings.borderRadius === option.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <option.icon
                      className={`w-6 h-6 ${
                        settings.borderRadius === option.id
                          ? 'text-primary-600'
                          : 'text-gray-500'
                      }`}
                    />
                    <span
                      className={`text-sm font-medium ${
                        settings.borderRadius === option.id
                          ? 'text-primary-600'
                          : 'text-gray-700'
                      }`}
                    >
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Density */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-slate-900 mb-4">
                Information Density
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'compact', label: 'Compact', desc: 'More content' },
                  { id: 'default', label: 'Default', desc: 'Balanced' },
                  { id: 'comfortable', label: 'Comfortable', desc: 'More space' },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setDensity(option.id)}
                    className={`flex flex-col items-center gap-1 p-4 rounded-lg border-2 transition-colors ${
                      settings.density === option.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex gap-0.5">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`${
                            option.id === 'compact'
                              ? 'w-2 h-4'
                              : option.id === 'default'
                              ? 'w-3 h-5'
                              : 'w-4 h-6'
                          } rounded-sm ${
                            settings.density === option.id
                              ? 'bg-primary-400'
                              : 'bg-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        settings.density === option.id
                          ? 'text-primary-600'
                          : 'text-gray-700'
                      }`}
                    >
                      {option.label}
                    </span>
                    <span className="text-xs text-gray-500">{option.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'customize' && <ThemeCustomizer />}

      {activeTab === 'preview' && <ThemePreview />}

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Import Theme
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Paste the theme JSON below to import a custom theme.
            </p>
            <textarea
              value={importJson}
              onChange={(e) => {
                setImportJson(e.target.value);
                setImportError('');
              }}
              placeholder='{"name": "My Theme", "colors": {...}}'
              className="w-full h-48 px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
            {importError && (
              <p className="text-sm text-danger-600 mt-2">{importError}</p>
            )}
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  setShowImportModal(false);
                  setImportJson('');
                  setImportError('');
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleImport}
                className="px-4 py-2 bg-primary-500 text-white text-sm font-medium rounded-lg hover:bg-primary-600 transition-colors"
              >
                Import
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AppearanceSettings;
