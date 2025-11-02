import { useEffect, useState } from 'react';
import { useDebuggerStore } from '@store/useDebuggerStore';
import { Settings, Power, Grid, Eye, MousePointer } from 'lucide-react';
import './App.css';

/**
 * Popup component for PDF Style Debugger
 * Provides quick toggle and basic settings
 */
function App() {
  const {
    enabled,
    grid,
    showBoundingBoxes,
    highlightOnHover,
    initialize,
    setEnabled,
    toggleGrid,
    setShowBoundingBoxes,
    setHighlightOnHover,
  } = useDebuggerStore();

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize store from storage
    initialize().then(() => {
      setIsLoading(false);
    });
  }, [initialize]);

  const handleToggle = async () => {
    const newEnabledState = !enabled;
    console.log('POPUP: Toggling from', enabled, 'to', newEnabledState);
    
    // Direct storage update - bypass store
    try {
      const result = await chrome.storage.local.get('pdf_debugger_settings');
      const currentSettings = result.pdf_debugger_settings || {};
      const updatedSettings = { ...currentSettings, enabled: newEnabledState };
      
      console.log('POPUP: Saving to storage:', updatedSettings);
      await chrome.storage.local.set({ pdf_debugger_settings: updatedSettings });
      console.log('POPUP: Saved successfully!');
      
      // Also update local state
      setEnabled(newEnabledState);
      
      // Verify
      const verify = await chrome.storage.local.get('pdf_debugger_settings');
      console.log('POPUP: Verified storage:', verify);
    } catch (error) {
      console.error('POPUP: Error saving:', error);
    }
    
    // Notify content script
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab.id) {
      chrome.tabs.sendMessage(tab.id, {
        type: 'DEBUGGER_STATE_CHANGED',
        enabled: newEnabledState,
      }).catch(err => console.log('Could not notify tab:', err));
    }
    
    // Auto-open side panel when enabling
    if (newEnabledState) {
      setTimeout(() => {
        chrome.sidePanel.open({ windowId: chrome.windows.WINDOW_ID_CURRENT })
          .catch(err => console.log('Could not open side panel:', err));
      }, 200);
    }
  };

  const handleOpenSidePanel = () => {
    chrome.sidePanel.open({ windowId: chrome.windows.WINDOW_ID_CURRENT });
  };

  if (isLoading) {
    return (
      <div className="popup-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="popup-container">
      <header className="popup-header">
        <h1 className="popup-title">PDF Style Debugger</h1>
        <p className="popup-subtitle">Inspect PDF styles & layouts</p>
      </header>

      <main className="popup-content">
        {/* Main Toggle */}
        <section className="toggle-section">
          <button
            className={`toggle-button ${enabled ? 'enabled' : ''}`}
            onClick={handleToggle}
          >
            <Power className="toggle-icon" size={20} />
            <span className="toggle-text">
              {enabled ? 'Enabled' : 'Disabled'}
            </span>
          </button>
        </section>

        {/* Quick Settings */}
        {enabled && (
          <section className="settings-section">
            <h2 className="settings-title">Quick Settings</h2>

            <div className="setting-item">
              <button
                className={`setting-toggle ${grid.enabled ? 'active' : ''}`}
                onClick={toggleGrid}
              >
                <Grid size={16} />
                <span>Grid Overlay</span>
              </button>
            </div>

            <div className="setting-item">
              <button
                className={`setting-toggle ${showBoundingBoxes ? 'active' : ''}`}
                onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
              >
                <Eye size={16} />
                <span>Bounding Boxes</span>
              </button>
            </div>

            <div className="setting-item">
              <button
                className={`setting-toggle ${highlightOnHover ? 'active' : ''}`}
                onClick={() => setHighlightOnHover(!highlightOnHover)}
              >
                <MousePointer size={16} />
                <span>Highlight on Hover</span>
              </button>
            </div>
          </section>
        )}

        {/* Actions */}
        <section className="actions-section">
          <button
            className="action-button secondary"
            onClick={handleOpenSidePanel}
          >
            <Settings size={16} />
            <span>Open Inspector</span>
          </button>
        </section>
      </main>

      <footer className="popup-footer">
        <p className="footer-text">
          {enabled
            ? 'Click on PDF elements to inspect them'
            : 'Enable debugger to start inspecting PDFs'}
        </p>
      </footer>
    </div>
  );
}

export default App;

