import { ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { MIN_ZOOM, MAX_ZOOM, ZOOM_STEP } from '@/utils/constants';
import './ZoomControls.css';

interface ZoomControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/**
 * Zoom Controls Component
 * Provides zoom in/out/reset and page navigation
 */
function ZoomControls({
  zoom,
  onZoomChange,
  currentPage,
  totalPages,
  onPageChange,
}: ZoomControlsProps) {
  const handleZoomIn = () => {
    const newZoom = Math.min(MAX_ZOOM, zoom + ZOOM_STEP);
    onZoomChange(newZoom);
  };

  const handleZoomOut = () => {
    const newZoom = Math.max(MIN_ZOOM, zoom - ZOOM_STEP);
    onZoomChange(newZoom);
  };

  const handleZoomReset = () => {
    onZoomChange(1.0);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="zoom-controls">
      {/* Page Navigation */}
      <div className="zoom-controls-section">
        <button
          className="zoom-control-button"
          onClick={handlePrevPage}
          disabled={currentPage <= 1}
          title="Previous page"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="zoom-control-text">
          {currentPage} / {totalPages}
        </span>
        <button
          className="zoom-control-button"
          onClick={handleNextPage}
          disabled={currentPage >= totalPages}
          title="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Zoom Controls */}
      <div className="zoom-controls-section">
        <button
          className="zoom-control-button"
          onClick={handleZoomOut}
          disabled={zoom <= MIN_ZOOM}
          title="Zoom out"
        >
          <ZoomOut size={16} />
        </button>
        <span className="zoom-control-text">{Math.round(zoom * 100)}%</span>
        <button
          className="zoom-control-button"
          onClick={handleZoomIn}
          disabled={zoom >= MAX_ZOOM}
          title="Zoom in"
        >
          <ZoomIn size={16} />
        </button>
        <button
          className="zoom-control-button"
          onClick={handleZoomReset}
          title="Reset zoom"
        >
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}

export default ZoomControls;

