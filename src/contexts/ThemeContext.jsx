import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  presetThemes,
  getThemeById,
  borderRadiusPresets,
  densityPresets,
  defaultThemeSettings
} from '../data/themes';

const ThemeContext = createContext(null);

const THEME_STORAGE_KEY = 'ktern-theme-settings';

// Convert theme colors to CSS variables
const applyThemeToDOM = (theme, borderRadius, density) => {
  const root = document.documentElement;

  // Apply color variables
  const { colors } = theme;

  // Primary colors
  Object.entries(colors.primary).forEach(([shade, value]) => {
    root.style.setProperty(`--color-primary-${shade}`, value);
  });

  // Accent colors
  Object.entries(colors.accent).forEach(([shade, value]) => {
    root.style.setProperty(`--color-accent-${shade}`, value);
  });

  // Success colors
  Object.entries(colors.success).forEach(([shade, value]) => {
    root.style.setProperty(`--color-success-${shade}`, value);
  });

  // Warning colors
  Object.entries(colors.warning).forEach(([shade, value]) => {
    root.style.setProperty(`--color-warning-${shade}`, value);
  });

  // Danger colors
  Object.entries(colors.danger).forEach(([shade, value]) => {
    root.style.setProperty(`--color-danger-${shade}`, value);
  });

  // Surface colors
  root.style.setProperty('--color-background', colors.background);
  root.style.setProperty('--color-surface', colors.surface);
  root.style.setProperty('--color-surface-hover', colors.surfaceHover);
  root.style.setProperty('--color-border', colors.border);
  root.style.setProperty('--color-text', colors.text);
  root.style.setProperty('--color-text-secondary', colors.textSecondary);
  root.style.setProperty('--color-text-muted', colors.textMuted);

  // Apply border radius
  const radiusValues = borderRadiusPresets[borderRadius] || borderRadiusPresets.rounded;
  Object.entries(radiusValues).forEach(([size, value]) => {
    root.style.setProperty(`--radius-${size}`, value);
  });

  // Apply density
  const densityValues = densityPresets[density] || densityPresets.default;
  root.style.setProperty('--density-spacing', densityValues.spacing);
  root.style.setProperty('--density-font-size', densityValues.fontSize);

  // Set dark mode class
  if (theme.category === 'dark') {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
  } else {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
  }

  // Apply body background
  document.body.style.backgroundColor = colors.background;
  document.body.style.color = colors.text;
};

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored) {
        return { ...defaultThemeSettings, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error('Failed to load theme settings:', e);
    }
    return defaultThemeSettings;
  });

  const [currentTheme, setCurrentTheme] = useState(() => {
    if (settings.customTheme) {
      return settings.customTheme;
    }
    return getThemeById(settings.themeId);
  });

  // Save settings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save theme settings:', e);
    }
  }, [settings]);

  // Apply theme to DOM
  useEffect(() => {
    applyThemeToDOM(currentTheme, settings.borderRadius, settings.density);
  }, [currentTheme, settings.borderRadius, settings.density]);

  // Set preset theme
  const setTheme = useCallback((themeId) => {
    const theme = getThemeById(themeId);
    setCurrentTheme(theme);
    setSettings(prev => ({
      ...prev,
      themeId,
      customTheme: null,
    }));
  }, []);

  // Set custom theme
  const setCustomTheme = useCallback((customTheme) => {
    setCurrentTheme(customTheme);
    setSettings(prev => ({
      ...prev,
      themeId: 'custom',
      customTheme,
    }));
  }, []);

  // Update single color
  const updateColor = useCallback((colorGroup, shade, value) => {
    setCurrentTheme(prev => ({
      ...prev,
      id: 'custom',
      name: 'Custom Theme',
      colors: {
        ...prev.colors,
        [colorGroup]: typeof shade === 'string' && shade in prev.colors[colorGroup]
          ? { ...prev.colors[colorGroup], [shade]: value }
          : (typeof shade === 'object' ? { ...prev.colors[colorGroup], ...shade } : value),
      },
    }));
    setSettings(prev => ({ ...prev, themeId: 'custom' }));
  }, []);

  // Update surface color (background, surface, border, text)
  const updateSurfaceColor = useCallback((key, value) => {
    setCurrentTheme(prev => ({
      ...prev,
      id: 'custom',
      name: 'Custom Theme',
      colors: {
        ...prev.colors,
        [key]: value,
      },
    }));
    setSettings(prev => ({ ...prev, themeId: 'custom' }));
  }, []);

  // Set border radius
  const setBorderRadius = useCallback((radius) => {
    setSettings(prev => ({ ...prev, borderRadius: radius }));
    setCurrentTheme(prev => ({ ...prev, borderRadius: radius }));
  }, []);

  // Set density
  const setDensity = useCallback((density) => {
    setSettings(prev => ({ ...prev, density }));
    setCurrentTheme(prev => ({ ...prev, density }));
  }, []);

  // Reset to default
  const resetToDefault = useCallback(() => {
    const defaultTheme = getThemeById('ktern-blue');
    setCurrentTheme(defaultTheme);
    setSettings(defaultThemeSettings);
  }, []);

  // Export theme as JSON
  const exportTheme = useCallback(() => {
    return JSON.stringify(currentTheme, null, 2);
  }, [currentTheme]);

  // Import theme from JSON
  const importTheme = useCallback((jsonString) => {
    try {
      const imported = JSON.parse(jsonString);
      if (imported.colors && imported.name) {
        setCustomTheme(imported);
        return true;
      }
      return false;
    } catch (e) {
      console.error('Failed to import theme:', e);
      return false;
    }
  }, [setCustomTheme]);

  const value = {
    // Current state
    theme: currentTheme,
    settings,
    presetThemes,

    // Theme actions
    setTheme,
    setCustomTheme,
    updateColor,
    updateSurfaceColor,
    setBorderRadius,
    setDensity,
    resetToDefault,

    // Import/Export
    exportTheme,
    importTheme,

    // Helpers
    isDarkTheme: currentTheme.category === 'dark',
    isCustomTheme: settings.themeId === 'custom',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export default ThemeContext;
