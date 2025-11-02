import { motion, AnimatePresence } from 'framer-motion';
import { useDebuggerStore } from '@store/useDebuggerStore';
import { X, Copy } from 'lucide-react';
import './InspectorPanel.css';

/**
 * Inspector Panel Component
 * Displays style details for selected PDF element
 */
function InspectorPanel() {
  const { inspector, setSelectedElement } = useDebuggerStore();
  const { selectedElement, isVisible } = inspector;

  const handleClose = () => {
    setSelectedElement(null);
  };

  const handleCopyValue = (value: string) => {
    navigator.clipboard.writeText(value);
  };

  if (!isVisible || !selectedElement) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        className="inspector-panel"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        <header className="inspector-header">
          <h2 className="inspector-title">Element Inspector</h2>
          <button className="inspector-close" onClick={handleClose}>
            <X size={20} />
          </button>
        </header>

        <main className="inspector-content">
          {/* Text Content */}
          {selectedElement.textContent && (
            <section className="inspector-section">
              <h3 className="inspector-section-title">Text Content</h3>
              <div className="inspector-field">
                <span className="inspector-field-value">
                  {selectedElement.textContent}
                </span>
                <button
                  className="inspector-copy-button"
                  onClick={() => handleCopyValue(selectedElement.textContent!)}
                  title="Copy text"
                >
                  <Copy size={14} />
                </button>
              </div>
            </section>
          )}

          {/* Bounding Box */}
          <section className="inspector-section">
            <h3 className="inspector-section-title">Bounding Box</h3>
            <div className="inspector-grid">
              <div className="inspector-field">
                <span className="inspector-field-label">X:</span>
                <span className="inspector-field-value">
                  {Math.round(selectedElement.boundingBox.x)}
                </span>
              </div>
              <div className="inspector-field">
                <span className="inspector-field-label">Y:</span>
                <span className="inspector-field-value">
                  {Math.round(selectedElement.boundingBox.y)}
                </span>
              </div>
              <div className="inspector-field">
                <span className="inspector-field-label">Width:</span>
                <span className="inspector-field-value">
                  {Math.round(selectedElement.boundingBox.width)}
                </span>
              </div>
              <div className="inspector-field">
                <span className="inspector-field-label">Height:</span>
                <span className="inspector-field-value">
                  {Math.round(selectedElement.boundingBox.height)}
                </span>
              </div>
            </div>
          </section>

          {/* Font Information */}
          <section className="inspector-section">
            <h3 className="inspector-section-title">Font</h3>
            <div className="inspector-field">
              <span className="inspector-field-label">Name:</span>
              <span className="inspector-field-value">
                {selectedElement.font.name}
              </span>
            </div>
            <div className="inspector-field">
              <span className="inspector-field-label">Size:</span>
              <span className="inspector-field-value">
                {Math.round(selectedElement.font.size)}px
              </span>
            </div>
            {selectedElement.font.weight && (
              <div className="inspector-field">
                <span className="inspector-field-label">Weight:</span>
                <span className="inspector-field-value">
                  {selectedElement.font.weight}
                </span>
              </div>
            )}
          </section>

          {/* Color Information */}
          <section className="inspector-section">
            <h3 className="inspector-section-title">Color</h3>
            <div className="inspector-field">
              <span className="inspector-field-label">Hex:</span>
              <div className="inspector-color-field">
                <span
                  className="inspector-color-preview"
                  style={{ backgroundColor: selectedElement.color.hex }}
                />
                <span className="inspector-field-value">
                  {selectedElement.color.hex}
                </span>
                <button
                  className="inspector-copy-button"
                  onClick={() => handleCopyValue(selectedElement.color.hex)}
                  title="Copy color"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>
            <div className="inspector-field">
              <span className="inspector-field-label">RGB:</span>
              <span className="inspector-field-value">
                rgb({selectedElement.color.r}, {selectedElement.color.g},{' '}
                {selectedElement.color.b})
              </span>
            </div>
          </section>

          {/* Page Information */}
          <section className="inspector-section">
            <h3 className="inspector-section-title">Page</h3>
            <div className="inspector-field">
              <span className="inspector-field-label">Page Number:</span>
              <span className="inspector-field-value">
                {selectedElement.pageNumber}
              </span>
            </div>
          </section>
        </main>
      </motion.div>
    </AnimatePresence>
  );
}

export default InspectorPanel;

