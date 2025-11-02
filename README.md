# PDF Style Debugger

A Chrome Extension that lets developers inspect, visualize, and debug styles/layouts in PDFs — similar to how Chrome DevTools lets them inspect HTML pages.

## 🎯 Features

### Core Features (MVP)

- ✅ Load and render PDFs using pdf.js
- ✅ Overlay element bounding boxes visually
- ✅ Inspector sidebar with style data:
  - Font name & size
  - Color (RGB/Hex)
  - Bounding box dimensions (width, height, x, y)
  - Text content
- ✅ Toggle grid overlay for alignment debugging
- ✅ Zoom, pan, and element search
- ✅ Persistent settings via Chrome storage

### Advanced Features (Future)

- 🔜 Side-by-side HTML vs PDF comparison view
- 🔜 Detect layout mismatches
- 🔜 Generate debug PDF (with overlays drawn directly)
- 🔜 Enhanced "Inspector Mode" (click element → highlight box + show info)
- 🔜 Export findings (JSON/CSV)

## 🧩 Tech Stack

- **Extension Type**: Chrome Manifest V3 (MV3)
- **Frontend**: React 18 + TypeScript + TailwindCSS + Vite
- **PDF Engine**: pdf.js (v4.x)
- **State Management**: Zustand
- **UI Components**: Custom components with TailwindCSS
- **Animations**: Framer Motion
- **Storage**: Chrome Storage API
- **Testing**: Vitest + Playwright (configured)

## 📁 Project Structure

```
PdfStyleDebugger/
├── src/
│   ├── background/          # Service worker (background.ts)
│   ├── content/              # Content script (content.ts, content.css)
│   ├── popup/               # Extension popup UI
│   │   ├── App.tsx          # Popup main component
│   │   ├── main.tsx         # Popup entry point
│   │   └── index.html       # Popup HTML
│   ├── sidepanel/           # Side panel UI (inspector)
│   │   ├── App.tsx          # Side panel main component
│   │   ├── main.tsx         # Side panel entry point
│   │   └── index.html       # Side panel HTML
│   ├── components/          # React components
│   │   ├── PDFViewer/       # PDF rendering component
│   │   ├── OverlayLayer/    # Bounding box overlay
│   │   ├── InspectorPanel/  # Style inspector sidebar
│   │   ├── SettingsPanel/   # Settings UI
│   │   └── ZoomControls/    # Zoom & navigation
│   ├── store/               # Zustand state management
│   │   └── useDebuggerStore.ts
│   ├── utils/               # Utility functions
│   │   ├── constants.ts     # App constants
│   │   ├── storage.ts       # Chrome storage helpers
│   │   └── pdfUtils.ts      # PDF.js utilities
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── icons/               # Extension icons
│   │   └── icon.svg         # Source SVG icon
│   └── manifest.json        # Chrome extension manifest
├── dist/                    # Build output (generated)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Google Chrome or Chromium-based browser
- Basic knowledge of React, TypeScript, and Chrome Extensions

### Installation

1. **Clone or navigate to the project directory:**

   ```bash
   cd PdfStyleDebugger
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Generate PNG icons from SVG** (if needed):

   - The extension requires PNG icons (16x16, 32x32, 48x48, 128x128)
   - Use an online tool like [CloudConvert](https://cloudconvert.com/svg-to-png) or a tool like ImageMagick:
     ```bash
     # Using ImageMagick (if installed)
     convert -background none src/icons/icon.svg -resize 16x16 src/icons/icon16.png
     convert -background none src/icons/icon.svg -resize 32x32 src/icons/icon32.png
     convert -background none src/icons/icon.svg -resize 48x48 src/icons/icon48.png
     convert -background none src/icons/icon.svg -resize 128x128 src/icons/icon128.png
     ```
   - Place the generated PNG files in `src/icons/`

4. **Build the extension:**

   ```bash
   npm run build
   ```

5. **Load the extension in Chrome:**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right)
   - Click "Load unpacked"
   - Select the `dist` folder from the project directory

### Development

1. **Start development mode (watch mode):**

   ```bash
   npm run dev
   ```

   This will build the extension in watch mode. After making changes:

   - Rebuild with `npm run build`
   - Reload the extension in `chrome://extensions/`

2. **Type checking:**

   ```bash
   npm run type-check
   ```

3. **Linting:**

   ```bash
   npm run lint
   npm run lint:fix
   ```

4. **Testing:**
   ```bash
   npm test              # Unit tests with Vitest
   npm run test:ui       # Vitest UI
   npm run test:e2e      # E2E tests with Playwright
   ```

## 📖 Usage

### Basic Usage

1. **Enable the Debugger:**

   - Click the extension icon in your Chrome toolbar
   - Click the toggle button to enable the debugger

2. **Navigate to a PDF:**

   - Open any PDF in Chrome (e.g., `https://example.com/document.pdf`)
   - The extension will automatically detect PDF pages

3. **Open the Inspector:**

   - Click "Open Inspector" in the popup to open the side panel
   - Or click the extension icon to open the side panel directly

4. **Inspect Elements:**

   - Click on any bounding box overlay to inspect it
   - View font, color, dimensions, and text content in the inspector panel

5. **Use Debug Tools:**
   - Toggle grid overlay for alignment debugging
   - Use zoom controls (mouse wheel + Ctrl/Cmd)
   - Pan by clicking and dragging
   - Navigate pages using page controls

### Keyboard Shortcuts

- `Ctrl/Cmd + Mouse Wheel`: Zoom in/out
- `Click + Drag`: Pan around the PDF
- Click bounding box: Select element for inspection

## 🧪 Testing

### Unit Tests

Tests are written with Vitest and located in `src/**/*.test.ts` or `src/**/*.spec.ts`.

```bash
npm test
```

### E2E Tests

E2E tests use Playwright and test the extension in a real Chrome environment.

```bash
npm run test:e2e
```

## 🏗️ Building for Production

1. **Build the extension:**

   ```bash
   npm run build
   ```

2. **Verify the build:**

   - Check that `dist/` folder contains all necessary files
   - Load the extension from `dist/` folder in Chrome

3. **Create a ZIP for Chrome Web Store:**
   ```bash
   cd dist
   zip -r ../pdf-style-debugger.zip .
   ```

## 📦 Publishing to Chrome Web Store

1. **Prepare assets:**

   - Create a 128x128 icon
   - Create screenshots (1280x800 or 640x400)
   - Write store description

2. **Zip the extension:**

   ```bash
   npm run build
   cd dist
   zip -r ../pdf-style-debugger.zip .
   ```

3. **Submit to Chrome Web Store:**
   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   - Create a new item
   - Upload the ZIP file
   - Fill in store listing details
   - Submit for review

## 🔧 Configuration

### Manifest Permissions

The extension requires the following permissions:

- `storage`: Save user settings
- `sidePanel`: Open inspector panel
- `activeTab`: Access PDF content in current tab

### Environment Variables

Create a `.env` file for environment-specific settings (if needed):

```env
VITE_PDFJS_WORKER_URL=/path/to/worker
```

## 🐛 Troubleshooting

### Extension doesn't load

- Make sure you've built the extension (`npm run build`)
- Check that `dist/manifest.json` exists
- Verify Chrome Developer Mode is enabled

### PDF not rendering

- Ensure you're on a PDF page (URL ends with `.pdf`)
- Check browser console for errors
- Verify pdf.js worker is loading correctly

### Styles not appearing

- Check that TailwindCSS is compiling correctly
- Verify CSS files are included in manifest
- Clear browser cache and reload extension

### Inspector panel not opening

- Check Chrome version (requires Chrome 114+ for sidePanel API)
- Verify sidePanel permission in manifest
- Try reloading the extension

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Code Style

- TypeScript strict mode enabled
- ESLint for code quality
- Prettier for formatting (if configured)
- Follow React best practices
- Use semantic component names
- Document complex functions with JSDoc

## 🔒 Security

- No eval() or dangerous code execution
- Input sanitization for user-provided data
- Manifest V3 security best practices
- No external dependencies with known vulnerabilities

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- [pdf.js](https://mozilla.github.io/pdf.js/) - PDF rendering library
- [React](https://react.dev/) - UI framework
- [TailwindCSS](https://tailwindcss.com/) - CSS framework
- [Zustand](https://github.com/pmndrs/zustand) - State management

## 🗺️ Roadmap

- [ ] Enhanced element extraction with better style detection
- [ ] Layout comparison tools
- [ ] Export debug reports
- [ ] Keyboard shortcuts for all actions
- [ ] Dark mode support
- [ ] Accessibility improvements
- [ ] Performance optimizations for large PDFs
- [ ] Support for password-protected PDFs

---

**Version**: 1.0.0  
**Last Updated**: 2024
