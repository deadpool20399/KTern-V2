import { Check } from 'lucide-react';

function ThemeSelector({ themes, selectedThemeId, onSelectTheme }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {themes.map((theme) => {
        const isSelected = theme.id === selectedThemeId;
        const colors = theme.colors;

        return (
          <button
            key={theme.id}
            onClick={() => onSelectTheme(theme.id)}
            className={`relative group rounded-xl overflow-hidden border-2 transition-all ${
              isSelected
                ? 'border-primary-500 ring-2 ring-primary-200'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {/* Theme Preview */}
            <div
              className="h-28 p-3"
              style={{ backgroundColor: colors.background }}
            >
              {/* Mini sidebar */}
              <div className="flex gap-2 h-full">
                <div
                  className="w-8 rounded-md"
                  style={{ backgroundColor: colors.surface }}
                >
                  <div
                    className="w-4 h-4 mx-auto mt-2 rounded"
                    style={{ backgroundColor: colors.primary[500] }}
                  />
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-5 h-1.5 mx-auto mt-2 rounded-full"
                      style={{ backgroundColor: colors.border }}
                    />
                  ))}
                </div>
                {/* Mini content */}
                <div className="flex-1 flex flex-col gap-1.5">
                  <div
                    className="h-3 w-20 rounded"
                    style={{ backgroundColor: colors.text }}
                  />
                  <div
                    className="flex-1 rounded-md p-2"
                    style={{ backgroundColor: colors.surface }}
                  >
                    <div className="flex gap-1 mb-1">
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: colors.primary[500] }}
                      />
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: colors.accent[500] }}
                      />
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: colors.success[500] }}
                      />
                    </div>
                    <div
                      className="h-1.5 w-full rounded-full"
                      style={{ backgroundColor: colors.border }}
                    />
                    <div
                      className="h-1.5 w-3/4 rounded-full mt-1"
                      style={{ backgroundColor: colors.border }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Theme Info */}
            <div
              className="p-3 border-t"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <p
                    className="text-sm font-medium"
                    style={{ color: colors.text }}
                  >
                    {theme.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: colors.textSecondary }}
                  >
                    {theme.description}
                  </p>
                </div>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            </div>

            {/* Color Swatches */}
            <div
              className="flex"
              style={{ backgroundColor: colors.surface }}
            >
              {['primary', 'accent', 'success', 'warning', 'danger'].map(
                (color) => (
                  <div
                    key={color}
                    className="flex-1 h-2"
                    style={{ backgroundColor: colors[color][500] }}
                  />
                )
              )}
            </div>

            {/* Default Badge */}
            {theme.isDefault && (
              <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-primary-500 text-white text-[10px] font-medium rounded">
                Default
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default ThemeSelector;
