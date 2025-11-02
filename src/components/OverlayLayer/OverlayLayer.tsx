import { useRef } from 'react';
import { useDebuggerStore } from '@/store/useDebuggerStore';
import './OverlayLayer.css';
import { PDFElementStyle } from '@/types';

interface OverlayLayerProps {
  elements: PDFElementStyle[];
  showBoundingBoxes: boolean;
  gridEnabled: boolean;
  gridSize: number;
  gridColor: string;
  zoom: number;
}

/**
 * Overlay Layer Component
 * Renders bounding boxes and grid overlay on top of PDF
 */
function OverlayLayer({
  elements,
  showBoundingBoxes,
  gridEnabled,
  gridSize,
  gridColor,
  zoom,
}: OverlayLayerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const { setSelectedElement, highlightOnHover } = useDebuggerStore();

  /**
   * Handle element click
   */
  const handleElementClick = (element: PDFElementStyle) => {
    setSelectedElement(element);
  };

  /**
   * Handle element hover
   */
  const handleElementHover = (element: PDFElementStyle | null) => {
    if (highlightOnHover && element) {
      // Highlight effect handled by CSS
    }
  };

  return (
    <div ref={overlayRef} className="overlay-layer">
      {/* Grid overlay */}
      {gridEnabled && (
        <div
          className="overlay-grid"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${gridColor} 1px, transparent 1px),
              linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)
            `,
            backgroundSize: `${gridSize * zoom}px ${gridSize * zoom}px`,
          }}
        />
      )}

      {/* Bounding boxes */}
      {showBoundingBoxes &&
        elements.map((element) => (
          <div
            key={element.id}
            className="overlay-bbox"
            style={{
              left: `${element.boundingBox.x}px`,
              top: `${element.boundingBox.y}px`,
              width: `${element.boundingBox.width}px`,
              height: `${element.boundingBox.height}px`,
            }}
            onClick={() => handleElementClick(element)}
            onMouseEnter={() => handleElementHover(element)}
            onMouseLeave={() => handleElementHover(null)}
            title={element.textContent || 'PDF Element'}
          />
        ))}
    </div>
  );
}

export default OverlayLayer;

