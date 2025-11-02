/**
 * PDF.js utilities for rendering and extracting information
 */

import { BoundingBox, RGBColor } from '@/types';
import * as pdfjsLib from 'pdfjs-dist';

// Set up PDF.js worker
if (typeof window !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url
    ).toString();
}

/**
 * Extract RGB color from PDF color space
 */
export function extractColorFromPDF(colorSpace: any, color: number[]): RGBColor {
    // Default to black if color extraction fails
    let r = 0;
    let g = 0;
    let b = 0;

    try {
        if (colorSpace.name === 'DeviceRGB' && color.length >= 3) {
            r = Math.round(color[0] * 255);
            g = Math.round(color[1] * 255);
            b = Math.round(color[2] * 255);
        } else if (colorSpace.name === 'DeviceGray' && color.length >= 1) {
            const gray = Math.round(color[0] * 255);
            r = gray;
            g = gray;
            b = gray;
        }
    } catch (error) {
        console.warn('Failed to extract color:', error);
    }

    return {
        r,
        g,
        b,
        hex: `#${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}`,
    };
}

/**
 * Extract font information from text operator
 */
export function extractFontInfo(
    textState: any,
    fontSize: number
): { name: string; size: number; weight?: string; style?: string } {
    const fontName = textState.fontName || 'Unknown';
    return {
        name: fontName,
        size: fontSize,
        weight: textState.fontWeight || 'normal',
        style: textState.fontStyle || 'normal',
    };
}

/**
 * Calculate bounding box from PDF text item
 */
export function calculateBoundingBox(
    textItem: any,
    transform: number[],
    fontSize?: number
): BoundingBox {
    const [a, , , d, e, f] = transform;
    const x = e;
    const y = f;
    const width = Math.abs(a * (textItem.width || 0));
    const height = Math.abs(d * (textItem.height || fontSize || 12));

    return {
        x,
        y,
        width,
        height,
    };
}

/**
 * Generate unique ID for PDF element
 */
export function generateElementId(pageNumber: number, index: number): string {
    return `pdf-element-${pageNumber}-${index}`;
}

/**
 * Load PDF document from URL or File
 */
export async function loadPDFDocument(
    source: string | File | ArrayBuffer
): Promise<pdfjsLib.PDFDocumentProxy> {
    try {
        const loadingTask = pdfjsLib.getDocument({ url: source as string });
        return await loadingTask.promise;
    } catch (error) {
        console.error('Failed to load PDF:', error);
        throw error;
    }
}

