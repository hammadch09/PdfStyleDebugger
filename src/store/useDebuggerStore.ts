/**
 * Zustand store for managing debugger state
 */

import { create } from 'zustand';
// import type { DebuggerSettings, PDFElementStyle, InspectorState } from '@types/index';
import { getSettings, saveSettings } from '@utils/storage';
import { DEFAULT_SETTINGS, STORAGE_KEYS } from '@utils/constants';
import { DebuggerSettings, InspectorState, PDFElementStyle } from '@/types';

interface DebuggerStore extends DebuggerSettings {
    inspector: InspectorState;
    pdfElements: PDFElementStyle[];
    currentPage: number;
    totalPages: number;

    // Actions
    initialize: () => Promise<void>;
    setEnabled: (enabled: boolean) => Promise<void>;
    setZoom: (zoom: number) => Promise<void>;
    toggleGrid: () => Promise<void>;
    setGridSize: (size: number) => Promise<void>;
    setShowBoundingBoxes: (show: boolean) => Promise<void>;
    setHighlightOnHover: (highlight: boolean) => Promise<void>;
    setSelectedElement: (element: PDFElementStyle | null) => void;
    setInspectorVisible: (visible: boolean) => void;
    setPDFElements: (elements: PDFElementStyle[]) => void;
    setCurrentPage: (page: number) => void;
    setTotalPages: (pages: number) => void;
    reset: () => Promise<void>;
}

export const useDebuggerStore = create<DebuggerStore>((set, get) => ({
    // Initial state
    ...DEFAULT_SETTINGS,
    inspector: {
        selectedElement: null,
        isVisible: false,
    },
    pdfElements: [],
    currentPage: 1,
    totalPages: 0,

    // Initialize from storage
    initialize: async () => {
        const settings = await getSettings();
        set({
            ...settings,
            inspector: {
                selectedElement: null,
                isVisible: false,
            },
        });

        // Listen for storage changes from other contexts (popup, background, etc.)
        chrome.storage.onChanged.addListener((changes, areaName) => {
            if (areaName === 'local' && changes[STORAGE_KEYS.SETTINGS]) {
                const newSettings = changes[STORAGE_KEYS.SETTINGS].newValue;
                if (newSettings) {
                    console.log('Storage changed, updating store:', newSettings);
                    set({
                        ...newSettings,
                        inspector: get().inspector, // Keep inspector state
                        pdfElements: get().pdfElements, // Keep elements
                    });
                }
            }
        });
    },

    // Update enabled state
    setEnabled: async (enabled: boolean) => {
        console.log('STORE: setEnabled called with:', enabled);
        set({ enabled });
        console.log('STORE: State updated, now saving to storage...');
        await saveSettings({ enabled });
        console.log('STORE: Saved to storage successfully');
    },

    // Update zoom
    setZoom: async (zoom: number) => {
        set({ zoom });
        await saveSettings({ zoom });
    },

    // Toggle grid
    toggleGrid: async () => {
        const current = get().grid.enabled;
        const newGrid = { ...get().grid, enabled: !current };
        set({ grid: newGrid });
        await saveSettings({ grid: newGrid });
    },

    // Set grid size
    setGridSize: async (size: number) => {
        const newGrid = { ...get().grid, size };
        set({ grid: newGrid });
        await saveSettings({ grid: newGrid });
    },

    // Set show bounding boxes
    setShowBoundingBoxes: async (show: boolean) => {
        set({ showBoundingBoxes: show });
        await saveSettings({ showBoundingBoxes: show });
    },

    // Set highlight on hover
    setHighlightOnHover: async (highlight: boolean) => {
        set({ highlightOnHover: highlight });
        await saveSettings({ highlightOnHover: highlight });
    },

    // Set selected element
    setSelectedElement: (element: PDFElementStyle | null) => {
        set({
            inspector: {
                ...get().inspector,
                selectedElement: element,
                isVisible: element !== null,
            },
        });
    },

    // Set inspector visibility
    setInspectorVisible: (visible: boolean) => {
        set({
            inspector: {
                ...get().inspector,
                isVisible: visible,
            },
        });
    },

    // Set PDF elements
    setPDFElements: (elements: PDFElementStyle[]) => {
        set({ pdfElements: elements });
    },

    // Set current page
    setCurrentPage: (page: number) => {
        set({ currentPage: page });
    },

    // Set total pages
    setTotalPages: (pages: number) => {
        set({ totalPages: pages });
    },

    // Reset to defaults
    reset: async () => {
        set({
            ...DEFAULT_SETTINGS,
            inspector: {
                selectedElement: null,
                isVisible: false,
            },
            pdfElements: [],
            currentPage: 1,
            totalPages: 0,
        });
        await saveSettings(DEFAULT_SETTINGS);
    },
}));

