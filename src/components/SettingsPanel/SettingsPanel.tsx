import { useState } from 'react';
import { useDebuggerStore } from '@store/useDebuggerStore';
import { Settings, Grid, Eye, MousePointer } from 'lucide-react';
import './SettingsPanel.css';

/**
 * Settings Panel Component
 * Provides access to debugger settings
 */
function SettingsPanel() {
  const {
    grid,
    showBoundingBoxes,
    highlightOnHover,
    toggleGrid,
    setGridSize,
    setShowBoundingBoxes,
    setHighlightOnHover,
  } = useDebuggerStore();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Settings Toggle Button */}
      <button
        className="settings-toggle-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Open settings"
      >
        <Settings size={20} />
      </button>

      {/* Settings Panel */}
      {isOpen && (
        <div className="settings-panel-overlay" onClick={() => setIsOpen(false)}>
          <div
            className="settings-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="settings-panel-header">
              <h2 className="settings-panel-title">Settings</h2>
              <button
                className="settings-panel-close"
                onClick={() => setIsOpen(false)}
              >
                ×
              </button>
            </header>

            <main className="settings-panel-content">
              {/* Grid Settings */}
              <section className="settings-section">
                <div className="settings-item">
                  <div className="settings-item-header">
                    <Grid size={16} />
                    <label className="settings-label">Grid Overlay</label>
                  </div>
                  <button
                    className={`settings-toggle ${grid.enabled ? 'active' : ''}`}
                    onClick={toggleGrid}
                  >
                    {grid.enabled ? 'On' : 'Off'}
                  </button>
                </div>

                {grid.enabled && (
                  <div className="settings-item">
                    <label className="settings-label">Grid Size</label>
                    <input
                      type="range"
                      min="10"
                      max="50"
                      step="5"
                      value={grid.size}
                      onChange={(e) => setGridSize(Number(e.target.value))}
                      className="settings-slider"
                    />
                    <span className="settings-value">{grid.size}px</span>
                  </div>
                )}
              </section>

              {/* Display Settings */}
              <section className="settings-section">
                <div className="settings-item">
                  <div className="settings-item-header">
                    <Eye size={16} />
                    <label className="settings-label">Show Bounding Boxes</label>
                  </div>
                  <button
                    className={`settings-toggle ${showBoundingBoxes ? 'active' : ''}`}
                    onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
                  >
                    {showBoundingBoxes ? 'On' : 'Off'}
                  </button>
                </div>

                <div className="settings-item">
                  <div className="settings-item-header">
                    <MousePointer size={16} />
                    <label className="settings-label">Highlight on Hover</label>
                  </div>
                  <button
                    className={`settings-toggle ${highlightOnHover ? 'active' : ''}`}
                    onClick={() => setHighlightOnHover(!highlightOnHover)}
                  >
                    {highlightOnHover ? 'On' : 'Off'}
                  </button>
                </div>
              </section>
            </main>
          </div>
        </div>
      )}
    </>
  );
}

export default SettingsPanel;

