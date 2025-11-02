/**
 * Content script for PDF Style Debugger
 * Detects PDF pages and injects debugger functionality
 */

import './content.css';

/**
 * Check if current page is a PDF
 */
function isPDFPage(): boolean {
    // Check document content type
    if (document.contentType === 'application/pdf') {
        return true;
    }

    // Check if URL ends with .pdf
    if (window.location.pathname.endsWith('.pdf')) {
        return true;
    }

    // Check for PDF embed/iframe
    if (document.querySelector('embed[type="application/pdf"]') !== null) {
        return true;
    }

    // Check if it's Chrome's built-in PDF viewer
    const body = document.body;
    if (body && body.querySelector('embed') && body.childElementCount === 1) {
        const embed = body.querySelector('embed');
        if (embed && (embed.type === 'application/pdf' || embed.getAttribute('type') === 'application/pdf')) {
            return true;
        }
    }

    // Check for PDF.js viewer or Chrome PDF plugin
    if (document.querySelector('embed#plugin') ||
        document.querySelector('[type="application/pdf"]')) {
        return true;
    }

    return false;
}

/**
 * Initialize content script
 */
function init() {
    console.log('Content script loaded on:', window.location.href);
    console.log('Document content type:', document.contentType);

    if (isPDFPage()) {
        console.log('PDF page detected! URL:', window.location.href);

        // Store PDF info in storage for sidepanel to access
        chrome.storage.local.set({
            'current_pdf_url': window.location.href,
            'current_pdf_detected': true
        });

        // Notify background script
        chrome.runtime.sendMessage({
            type: 'PDF_DETECTED',
            url: window.location.href,
        }).catch(err => console.log('Could not send message:', err));

        // Listen for debugger state changes
        chrome.runtime.onMessage.addListener((message) => {
            if (message.type === 'DEBUGGER_STATE_CHANGED') {
                // Reload page or inject debugger UI
                if (message.enabled) {
                    injectDebugger();
                } else {
                    removeDebugger();
                }
            }
        });

        // Check initial state
        chrome.storage.local.get('pdf_debugger_settings').then((result) => {
            const settings = result.pdf_debugger_settings;
            if (settings?.enabled) {
                injectDebugger();
            }
        });
    } else {
        console.log('Not a PDF page');
        // Clear PDF detection
        chrome.storage.local.set({
            'current_pdf_detected': false
        });
    }
}

/**
 * Inject debugger UI
 */
function injectDebugger() {
    // This will be enhanced when we build the viewer component
    console.log('Injecting PDF debugger...');
}

/**
 * Remove debugger UI
 */
function removeDebugger() {
    console.log('Removing PDF debugger...');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

