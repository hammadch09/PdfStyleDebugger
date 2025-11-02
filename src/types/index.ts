/**
 * Core type definitions for PDF Style Debugger
 */

/**
 * Bounding box coordinates
 */
export interface BoundingBox {
    x: number;
    y: number;
    width: number;
    height: number;
}

/**
 * RGB color representation
 */
export interface RGBColor {
    r: number;
    g: number;
    b: number;
    hex: string;
}

/**
 * Font information extracted from PDF
 */
export interface FontInfo {
    name: string;
    size: number;
    weight?: string;
    style?: string;
}

/**
 * Style data for a PDF element
 */
export interface PDFElementStyle {
    id: string;
    boundingBox: BoundingBox;
    font: FontInfo;
    color: RGBColor;
    backgroundColor?: RGBColor;
    textContent?: string;
    pageNumber: number;
}

/**
 * Zoom level configuration
 */
export type ZoomLevel = number; // 0.5 to 3.0

/**
 * Grid configuration
 */
export interface GridConfig {
    enabled: boolean;
    size: number; // Grid cell size in pixels
    color: string; // Hex color for grid lines
}

/**
 * Debugger settings stored in Chrome storage
 */
export interface DebuggerSettings {
    enabled: boolean;
    zoom: ZoomLevel;
    grid: GridConfig;
    showBoundingBoxes: boolean;
    highlightOnHover: boolean;
    lastSelectedElementId?: string;
}

/**
 * PDF document metadata
 */
export interface PDFMetadata {
    numPages: number;
    title?: string;
    author?: string;
    subject?: string;
    producer?: string;
}

/**
 * Inspector panel state
 */
export interface InspectorState {
    selectedElement: PDFElementStyle | null;
    isVisible: boolean;
}

/**
 * Viewer state for pan and zoom
 */
export interface ViewerState {
    scale: number;
    panX: number;
    panY: number;
    isDragging: boolean;
    dragStart: { x: number; y: number } | null;
}

