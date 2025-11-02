/**
 * Storage utility tests
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getSettings, saveSettings, getLastPDFUrl, saveLastPDFUrl } from './storage';
import { DEFAULT_SETTINGS } from './constants';
import { DebuggerSettings } from '@/types';

describe('Storage Utilities', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('getSettings', () => {
        it('should return default settings when storage is empty', async () => {
            chrome.storage.local.get = vi.fn(() => Promise.resolve({}));
            const settings = await getSettings();
            expect(settings).toEqual(DEFAULT_SETTINGS);
        });

        it('should return saved settings from storage', async () => {
            const savedSettings: DebuggerSettings = {
                ...DEFAULT_SETTINGS,
                enabled: true,
                zoom: 1.5,
            };
            chrome.storage.local.get = vi.fn(() =>
                Promise.resolve({ pdf_debugger_settings: savedSettings })
            );
            const settings = await getSettings();
            expect(settings.enabled).toBe(true);
            expect(settings.zoom).toBe(1.5);
        });
    });

    describe('saveSettings', () => {
        it('should save settings to Chrome storage', async () => {
            const mockSet = vi.fn(() => Promise.resolve());
            chrome.storage.local.set = mockSet;
            chrome.storage.local.get = vi.fn(() =>
                Promise.resolve({ pdf_debugger_settings: DEFAULT_SETTINGS })
            );

            await saveSettings({ enabled: true });
            expect(mockSet).toHaveBeenCalledWith({
                pdf_debugger_settings: expect.objectContaining({ enabled: true }),
            });
        });
    });

    describe('getLastPDFUrl', () => {
        it('should return null when no URL is stored', async () => {
            chrome.storage.local.get = vi.fn(() => Promise.resolve({}));
            const url = await getLastPDFUrl();
            expect(url).toBeNull();
        });

        it('should return stored PDF URL', async () => {
            const testUrl = 'https://example.com/test.pdf';
            chrome.storage.local.get = vi.fn(() =>
                Promise.resolve({ pdf_debugger_last_url: testUrl })
            );
            const url = await getLastPDFUrl();
            expect(url).toBe(testUrl);
        });
    });

    describe('saveLastPDFUrl', () => {
        it('should save PDF URL to storage', async () => {
            const mockSet = vi.fn(() => Promise.resolve());
            chrome.storage.local.set = mockSet;
            const testUrl = 'https://example.com/test.pdf';
            await saveLastPDFUrl(testUrl);
            expect(mockSet).toHaveBeenCalledWith({
                pdf_debugger_last_url: testUrl,
            });
        });
    });
});

