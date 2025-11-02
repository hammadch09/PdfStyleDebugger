import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { useDebuggerStore } from '@/store/useDebuggerStore';
import OverlayLayer from '../OverlayLayer/OverlayLayer';
import ZoomControls from '../ZoomControls/ZoomControls';
import './PDFViewer.css';

// Set up PDF.js worker
if (typeof window !== 'undefined') {
  // Try to use worker from assets, fallback to CDN
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = chrome.runtime.getURL('assets/pdf.worker.min.mjs');
  } catch {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.min.mjs',
      import.meta.url
    ).toString();
  }
}

/**
 * PDF Viewer Component
 * Renders PDF pages using pdf.js and handles zoom/pan
 */
function PDFViewer() {
  const {
    enabled,
    zoom,
    grid,
    showBoundingBoxes,
    pdfElements,
    currentPage,
    totalPages,
    setZoom,
    setCurrentPage,
    setTotalPages,
    setPDFElements,
  } = useDebuggerStore();

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  /**
   * Load PDF from current tab URL
   */
  useEffect(() => {
    const loadPDF = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // First check if content script detected a PDF
        const storage = await chrome.storage.local.get(['current_pdf_url', 'current_pdf_detected']);
        let pdfUrl: string | null = null;

        if (storage.current_pdf_detected && storage.current_pdf_url) {
          pdfUrl = storage.current_pdf_url;
          console.log('PDF detected from content script:', pdfUrl);
        } else {
          // Fallback: try to get from tabs API
          try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            pdfUrl = tab?.url || null;
            console.log('Got URL from tabs API:', pdfUrl);
          } catch (err) {
            console.warn('Failed to get URL from tabs API:', err);
          }
        }

        if (!pdfUrl) {
          setError('No PDF detected. Please open a PDF page and enable the debugger.');
          setIsLoading(false);
          return;
        }

        // Try to load the PDF document directly
        console.log('Attempting to load PDF from:', pdfUrl);
        try {
          const loadingTask = pdfjsLib.getDocument({ 
            url: pdfUrl,
            withCredentials: true, // Include cookies for authentication
          });
          const doc = await loadingTask.promise;
          setPdfDoc(doc);
          setTotalPages(doc.numPages);
          console.log('PDF loaded successfully! Pages:', doc.numPages);

          // Don't extract elements here - wait for renderPage to do it
        } catch (loadError: any) {
          console.error('PDF loading error:', loadError);
          // If loading fails, check if it's because it's not a PDF
          if (loadError?.message?.includes('Invalid PDF') || 
              loadError?.message?.includes('Missing PDF header') ||
              loadError?.name === 'InvalidPDFException') {
            setError('This page does not appear to be a PDF. Please navigate to a PDF document.');
          } else if (loadError?.message?.includes('CORS') || loadError?.message?.includes('cross-origin')) {
            setError('Cannot load PDF due to CORS restrictions. Try opening the PDF in a new tab.');
          } else {
            setError(`Failed to load PDF: ${loadError?.message || 'Unknown error'}`);
          }
          setIsLoading(false);
          return;
        }
      } catch (err: any) {
        console.error('Failed to load PDF:', err);
        setError(`Failed to load PDF: ${err?.message || 'Unknown error'}`);
      } finally {
        setIsLoading(false);
      }
    };

    if (enabled) {
      loadPDF();
    }
  }, [enabled]);

  /**
   * Render current PDF page
   */
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(currentPage);
        const viewport = page.getViewport({ scale: zoom });
        const canvas = canvasRef.current!;
        const context = canvas.getContext('2d')!;

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const renderContext = {
          canvasContext: context,
          viewport: viewport,
        };

        // Wait for render to complete
        await page.render(renderContext).promise;
        console.log('Page rendered, extracting elements...');

        // Extract elements after canvas is fully rendered
        // Pass the same viewport used for rendering
        requestAnimationFrame(() => {
          extractElements(pdfDoc, currentPage, viewport);
        });
      } catch (err) {
        console.error('Failed to render page:', err);
      }
    };

    renderPage();
  }, [pdfDoc, currentPage, zoom]);

  /**
   * Extract elements from PDF page with proper coordinate transformation
   */
  const extractElements = async (
    doc: pdfjsLib.PDFDocumentProxy, 
    pageNum: number, 
    viewport: pdfjsLib.PageViewport
  ) => {
    try {
      const page = await doc.getPage(pageNum);
      const textContent = await page.getTextContent();
      
      // Extract text items with proper coordinate transformation
      const elements = textContent.items
        .map((item: any, index: number) => {
          if (!item.transform || !item.str) return null;
          
          // Get transform matrix [a, b, c, d, e, f]
          const tx = item.transform;
          
          // Calculate position and size
          const fontHeight = Math.sqrt(tx[2] * tx[2] + tx[3] * tx[3]);
          const width = item.width * viewport.scale;
          const height = fontHeight * viewport.scale;
          
          // Transform coordinates from PDF space to viewport space
          // PDF origin is bottom-left, viewport is top-left
          const x = tx[4] * viewport.scale;
          const y = viewport.height - (tx[5] * viewport.scale) - height;
          
          return {
            id: `pdf-element-${pageNum}-${index}`,
            boundingBox: {
              x: Math.round(x),
              y: Math.round(y),
              width: Math.round(width),
              height: Math.round(height),
            },
            font: {
              name: item.fontName || 'Unknown',
              size: Math.round(fontHeight),
            },
            color: {
              r: 0,
              g: 0,
              b: 0,
              hex: '#000000',
            },
            textContent: item.str,
            pageNumber: pageNum,
          };
        })
        .filter((el): el is NonNullable<typeof el> => el !== null);

      console.log(`Extracted ${elements.length} elements from page ${pageNum}`);
      setPDFElements(elements);
    } catch (err) {
      console.error('Failed to extract elements:', err);
    }
  };

  /**
   * Handle mouse down for panning
   */
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panX, y: e.clientY - panY });
    }
  };

  /**
   * Handle mouse move for panning
   */
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && dragStart) {
      setPanX(e.clientX - dragStart.x);
      setPanY(e.clientY - dragStart.y);
    }
  };

  /**
   * Handle mouse up
   */
  const handleMouseUp = () => {
    setIsDragging(false);
    setDragStart(null);
  };

  /**
   * Handle wheel for zoom
   */
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      const newZoom = Math.max(0.5, Math.min(3.0, zoom + delta));
      setZoom(newZoom);
    }
  };

  // Debug logging
  useEffect(() => {
    console.log('PDFViewer - enabled state:', enabled);
  }, [enabled]);

  if (!enabled) {
    return (
      <div className="pdf-viewer-container">
        <div className="pdf-viewer-placeholder">
          <p>Enable the debugger from the popup to start inspecting PDFs</p>
          <button 
            onClick={() => {
              console.log('Current enabled state:', enabled);
              chrome.storage.local.get(null, (items) => {
                console.log('All storage:', items);
              });
            }}
            style={{ marginTop: '10px', padding: '8px 16px', cursor: 'pointer' }}
          >
            Debug: Check State
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="pdf-viewer-container">
        <div className="pdf-viewer-loading">Loading PDF...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pdf-viewer-container">
        <div className="pdf-viewer-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="pdf-viewer-container">
      <div
        ref={containerRef}
        className="pdf-viewer-wrapper"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        style={{
          cursor: isDragging ? 'grabbing' : 'grab',
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <canvas ref={canvasRef} className="pdf-canvas" />
          
          {/* Overlay layer for bounding boxes and grid */}
          <OverlayLayer
            elements={pdfElements}
            showBoundingBoxes={showBoundingBoxes}
            gridEnabled={grid.enabled}
            gridSize={grid.size}
            gridColor={grid.color}
            zoom={zoom}
          />
        </div>
      </div>

      {/* Zoom controls */}
      <ZoomControls
        zoom={zoom}
        onZoomChange={setZoom}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default PDFViewer;

