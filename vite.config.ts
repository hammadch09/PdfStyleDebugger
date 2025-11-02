import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, existsSync, rmSync } from 'fs';

// Copy PDF.js worker, manifest, icons, and CSS to dist after build
function copyAssets() {
    return {
        name: 'copy-assets',
        writeBundle() {
            // Copy manifest.json
            const manifestSrc = resolve(__dirname, 'src/manifest.json');
            const manifestDest = resolve(__dirname, 'dist/manifest.json');
            if (existsSync(manifestSrc)) {
                copyFileSync(manifestSrc, manifestDest);
            }

            // Copy content.css
            const cssSrc = resolve(__dirname, 'src/content/content.css');
            const cssDest = resolve(__dirname, 'dist/content.css');
            if (existsSync(cssSrc)) {
                copyFileSync(cssSrc, cssDest);
            }

            // Move HTML files from dist/src/* to dist/*
            const srcPopupHtml = resolve(__dirname, 'dist/src/popup/index.html');
            const destPopupHtml = resolve(__dirname, 'dist/popup/index.html');
            if (existsSync(srcPopupHtml)) {
                mkdirSync(resolve(__dirname, 'dist/popup'), { recursive: true });
                copyFileSync(srcPopupHtml, destPopupHtml);
            }

            const srcSidepanelHtml = resolve(__dirname, 'dist/src/sidepanel/index.html');
            const destSidepanelHtml = resolve(__dirname, 'dist/sidepanel/index.html');
            if (existsSync(srcSidepanelHtml)) {
                mkdirSync(resolve(__dirname, 'dist/sidepanel'), { recursive: true });
                copyFileSync(srcSidepanelHtml, destSidepanelHtml);
            }

            // Remove the dist/src directory after copying
            const distSrcDir = resolve(__dirname, 'dist/src');
            if (existsSync(distSrcDir)) {
                rmSync(distSrcDir, { recursive: true, force: true });
            }

            // Copy PDF.js worker
            const workerSrc = resolve(__dirname, 'node_modules/pdfjs-dist/build/pdf.worker.min.mjs');
            const workerDest = resolve(__dirname, 'dist/assets/pdf.worker.min.mjs');
            if (existsSync(workerSrc)) {
                mkdirSync(resolve(__dirname, 'dist/assets'), { recursive: true });
                copyFileSync(workerSrc, workerDest);
            }

            // Copy icons if they exist
            const iconSizes = [16, 32, 48, 128];
            iconSizes.forEach((size) => {
                const iconPath = resolve(__dirname, `src/icons/icon${size}.png`);
                if (existsSync(iconPath)) {
                    mkdirSync(resolve(__dirname, 'dist/icons'), { recursive: true });
                    copyFileSync(iconPath, resolve(__dirname, `dist/icons/icon${size}.png`));
                }
            });
        },
    };
}

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        copyAssets(),
    ],
    resolve: {
        alias: {
            '@': resolve(__dirname, './src'),
            '@components': resolve(__dirname, './src/components'),
            '@utils': resolve(__dirname, './src/utils'),
            '@types': resolve(__dirname, './src/types'),
            '@store': resolve(__dirname, './src/store'),
            '@hooks': resolve(__dirname, './src/hooks'),
        },
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                popup: resolve(__dirname, 'src/popup/index.html'),
                sidepanel: resolve(__dirname, 'src/sidepanel/index.html'),
                background: resolve(__dirname, 'src/background/background.ts'),
                content: resolve(__dirname, 'src/content/content.ts'),
            },
            output: {
                entryFileNames: (chunkInfo) => {
                    if (chunkInfo.name === 'popup') return 'popup/index.js';
                    if (chunkInfo.name === 'sidepanel') return 'sidepanel/index.js';
                    return '[name].js';
                },
                chunkFileNames: 'chunks/[name]-[hash].js',
                assetFileNames: (assetInfo) => {
                    const name = assetInfo.name || '';
                    // Handle HTML files
                    if (name.endsWith('.html')) {
                        if (name.includes('popup')) return 'popup/index.html';
                        if (name.includes('sidepanel')) return 'sidepanel/index.html';
                    }
                    // Handle CSS files
                    if (name.endsWith('.css')) {
                        if (name.includes('popup')) return 'popup/index.css';
                        if (name.includes('sidepanel')) return 'sidepanel/index.css';
                    }
                    return 'assets/[name]-[hash].[ext]';
                },
            },
        },
    },
});
