/**
 * Chrome storage utilities for persisting debugger settings
 */

import { DebuggerSettings } from '@/types';
import { STORAGE_KEYS, DEFAULT_SETTINGS } from './constants';

/**
 * Get debugger settings from Chrome storage
 */
export async function getSettings(): Promise<DebuggerSettings> {
    try {
        const result = await chrome.storage.local.get(STORAGE_KEYS.SETTINGS);
        return {
            ...DEFAULT_SETTINGS,
            ...(result[STORAGE_KEYS.SETTINGS] || {}),
        };
    } catch (error) {
        console.error('Failed to get settings:', error);
        return { ...DEFAULT_SETTINGS };
    }
}

/**
 * Save debugger settings to Chrome storage
 */
export async function saveSettings(settings: Partial<DebuggerSettings>): Promise<void> {
    try {
        console.log('STORAGE: saveSettings called with:', settings);
        const currentSettings = await getSettings();
        console.log('STORAGE: Current settings:', currentSettings);
        const updatedSettings = { ...currentSettings, ...settings };
        console.log('STORAGE: Updated settings to save:', updatedSettings);
        await chrome.storage.local.set({
            [STORAGE_KEYS.SETTINGS]: updatedSettings,
        });
        console.log('STORAGE: Settings saved successfully');
    } catch (error) {
        console.error('Failed to save settings:', error);
        throw error;
    }
}

/**
 * Get the last PDF URL from storage
 */
export async function getLastPDFUrl(): Promise<string | null> {
    try {
        const result = await chrome.storage.local.get(STORAGE_KEYS.LAST_PDF_URL);
        return result[STORAGE_KEYS.LAST_PDF_URL] || null;
    } catch (error) {
        console.error('Failed to get last PDF URL:', error);
        return null;
    }
}

/**
 * Save the current PDF URL to storage
 */
export async function saveLastPDFUrl(url: string): Promise<void> {
    try {
        await chrome.storage.local.set({
            [STORAGE_KEYS.LAST_PDF_URL]: url,
        });
    } catch (error) {
        console.error('Failed to save last PDF URL:', error);
        throw error;
    }
}

