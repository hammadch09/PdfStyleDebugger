import { useEffect, useState } from 'react';
import { useDebuggerStore } from '@store/useDebuggerStore';
import PDFViewer from '@components/PDFViewer/PDFViewer';
import InspectorPanel from '@components/InspectorPanel/InspectorPanel';
import SettingsPanel from '@components/SettingsPanel/SettingsPanel';
import './App.css';

/**
 * Main sidepanel component for PDF Style Debugger
 * Contains PDF viewer, inspector panel, and settings
 */
function App() {
  const { initialize } = useDebuggerStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize store from storage
    initialize().then(() => {
      setIsLoading(false);
    });
  }, [initialize]);

  if (isLoading) {
    return (
      <div className="sidepanel-container">
        <div className="loading">Loading PDF Debugger...</div>
      </div>
    );
  }

  return (
    <div className="sidepanel-container">
      <header className="sidepanel-header">
        <h1 className="sidepanel-title">PDF Style Debugger</h1>
      </header>

      <main className="sidepanel-content">
        <PDFViewer />
        <InspectorPanel />
        <SettingsPanel />
      </main>
    </div>
  );
}

export default App;

