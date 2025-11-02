/**
 * Background service worker for PDF Style Debugger
 * Handles extension lifecycle and communication
 */

import { STORAGE_KEYS, DEFAULT_SETTINGS } from '@utils/constants';

/**
 * Initialize extension on install
 */
chrome.runtime.onInstalled.addListener(async (details) => {
    if (details.reason === 'install') {
        // Initialize default settings
        await chrome.storage.local.set({
            [STORAGE_KEYS.SETTINGS]: DEFAULT_SETTINGS,
        });
        console.log('PDF Style Debugger installed');
    }
});

/**
 * Handle messages from content scripts and popup
 */
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === 'TOGGLE_DEBUGGER') {
        // Toggle debugger state
        chrome.storage.local.get(STORAGE_KEYS.SETTINGS).then((result) => {
            const settings = result[STORAGE_KEYS.SETTINGS] || DEFAULT_SETTINGS;
            const newSettings = { ...settings, enabled: !settings.enabled };
            chrome.storage.local.set({ [STORAGE_KEYS.SETTINGS]: newSettings });

            // Notify all tabs to update
            chrome.tabs.query({}, (tabs) => {
                tabs.forEach((tab) => {
                    if (tab.id) {
                        chrome.tabs.sendMessage(tab.id, {
                            type: 'DEBUGGER_STATE_CHANGED',
                            enabled: newSettings.enabled,
                        });
                    }
                });
            });
        });
        sendResponse({ success: true });
        return true; // Keep message channel open for async response
    }

    if (message.type === 'GET_SETTINGS') {
        chrome.storage.local.get(STORAGE_KEYS.SETTINGS).then((result) => {
            sendResponse({ settings: result[STORAGE_KEYS.SETTINGS] || DEFAULT_SETTINGS });
        });
        return true;
    }

    if (message.type === 'GET_CURRENT_TAB_URL') {
        // Get current tab URL for side panel
        chrome.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
            const tab = tabs[0];
            sendResponse({ url: tab?.url || null });
        });
        return true; // Keep message channel open for async response
    }

    return false;
});

/**
 * Handle side panel opening
 */
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

console.log('PDF Style Debugger background service worker loaded');

