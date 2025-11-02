/**
 * Application-wide constants
 */

/** Default zoom level */
export const DEFAULT_ZOOM = 1.0;

/** Minimum zoom level */
export const MIN_ZOOM = 0.5;

/** Maximum zoom level */
export const MAX_ZOOM = 3.0;

/** Zoom step increment */
export const ZOOM_STEP = 0.1;

/** Default grid size in pixels */
export const DEFAULT_GRID_SIZE = 20;

/** Default grid color */
export const DEFAULT_GRID_COLOR = '#e0e0e0';

/** Chrome storage keys */
export const STORAGE_KEYS = {
    SETTINGS: 'pdf_debugger_settings',
    LAST_PDF_URL: 'pdf_debugger_last_url',
} as const;

/** Default settings */
export const DEFAULT_SETTINGS = {
    enabled: false,
    zoom: DEFAULT_ZOOM,
    grid: {
        enabled: false,
        size: DEFAULT_GRID_SIZE,
        color: DEFAULT_GRID_COLOR,
    },
    showBoundingBoxes: true,
    highlightOnHover: true,
} as const;

/** PDF.js worker URL (will be bundled) */
export const PDFJS_WORKER_URL = '/node_modules/pdfjs-dist/build/pdf.worker.min.mjs';

