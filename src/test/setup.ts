/**
 * Vitest setup file
 * Mock Chrome extension APIs for testing
 */

import { vi } from 'vitest';

// Mock Chrome extension APIs
global.chrome = {
    storage: {
        local: {
            get: vi.fn((_keys: string | string[]) => Promise.resolve({})),
            set: vi.fn((_items: Record<string, any>) => Promise.resolve()),
            remove: vi.fn((_keys: string | string[]) => Promise.resolve()),
            clear: vi.fn(() => Promise.resolve()),
        },
        sync: {
            get: vi.fn((_keys: string | string[]) => Promise.resolve({})),
            set: vi.fn((_items: Record<string, any>) => Promise.resolve()),
            remove: vi.fn((_keys: string | string[]) => Promise.resolve()),
            clear: vi.fn(() => Promise.resolve()),
        },
    },
    tabs: {
        query: vi.fn(() => Promise.resolve([{ id: 1, url: 'https://example.com/test.pdf' }])),
        sendMessage: vi.fn(() => Promise.resolve()),
    },
    runtime: {
        getURL: vi.fn((path: string) => `chrome-extension://test-id/${path}`),
        sendMessage: vi.fn(() => Promise.resolve()),
        onMessage: {
            addListener: vi.fn(),
            removeListener: vi.fn(),
        },
    },
    sidePanel: {
        open: vi.fn(() => Promise.resolve()),
        setPanelBehavior: vi.fn(() => Promise.resolve()),
    },
} as any;

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
    })),
});

