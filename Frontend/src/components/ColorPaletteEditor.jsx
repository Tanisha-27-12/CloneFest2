//ColorPaletteEditor.jsx
import React, { useState } from 'react';
import { Palette, RotateCcw } from 'lucide-react';

function ColorPaletteEditor({ theme, onThemeChange }) {
  const [localTheme, setLocalTheme] = useState(theme);

  const colorOptions = [
    { key: 'primary', label: 'Primary Color', description: 'Main brand color' },
    { key: 'secondary', label: 'Secondary Color', description: 'Supporting color' },
    { key: 'accent', label: 'Accent Color', description: 'Highlight color' },
    { key: 'background', label: 'Background Color', description: 'Page background' },
    { key: 'text', label: 'Text Color', description: 'Main text color' }
  ];

  const handleColorChange = (key, value) => {
    const newTheme = { ...localTheme, [key]: value };
    setLocalTheme(newTheme);
    onThemeChange(newTheme);
  };

  const resetToDefaults = () => {
    const defaultTheme = {
      primary: '#3B82F6',
      secondary: '#64748B',
      accent: '#10B981',
      background: '#FFFFFF',
      text: '#1F2937'
    };
    setLocalTheme(defaultTheme);
    onThemeChange(defaultTheme);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Palette className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-900">Theme Customizer</h3>
        </div>
        <button
          onClick={resetToDefaults}
          className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      <div className="space-y-4">
        {colorOptions.map(({ key, label, description }) => (
          <div key={key} className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg">
            <div className="flex-shrink-0">
              <input
                type="color"
                value={localTheme[key]}
                onChange={(e) => handleColorChange(key, e.target.value)}
                className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
              />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{label}</h4>
              <p className="text-sm text-gray-600">{description}</p>
              <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded mt-1 inline-block">
                {localTheme[key]}
              </code>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-3">Live Preview</h4>
        <div className="space-y-3">
          <div 
            className="p-3 rounded-lg"
            style={{ backgroundColor: localTheme.primary, color: 'white' }}
          >
            Primary Color Sample
          </div>
          <div 
            className="p-3 rounded-lg"
            style={{ backgroundColor: localTheme.secondary, color: 'white' }}
          >
            Secondary Color Sample
          </div>
          <div 
            className="p-3 rounded-lg"
            style={{ backgroundColor: localTheme.accent, color: 'white' }}
          >
            Accent Color Sample
          </div>
        </div>
      </div>
    </div>
  );
}

export default ColorPaletteEditor;