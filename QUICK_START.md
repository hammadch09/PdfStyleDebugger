# Quick Start Guide

## 🚀 Installation (5 minutes)

### Step 1: Install Dependencies

```bash
cd PdfStyleDebugger
npm install
```

### Step 2: Generate Icons

The extension needs PNG icons. You have two options:

**Option A: Use the provided script (requires ImageMagick, rsvg-convert, or Inkscape)**

```bash
./scripts/generate-icons.sh
```

**Option B: Manual conversion (recommended)**

1. Use an online tool like [CloudConvert](https://cloudconvert.com/svg-to-png)
2. Upload `src/icons/icon.svg`
3. Convert to PNG with sizes: 16x16, 32x32, 48x48, 128x128
4. Save as `src/icons/icon16.png`, `src/icons/icon32.png`, etc.

### Step 3: Build the Extension

```bash
npm run build
```

### Step 4: Load in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select the `dist` folder

## 🎯 First Use

1. **Open a PDF** in Chrome (any `.pdf` URL)
2. **Click the extension icon** in the toolbar
3. **Enable the debugger** by clicking the toggle button
4. **Click "Open Inspector"** to open the side panel
5. **Click any bounding box** on the PDF to inspect it

## 🛠️ Development

### Watch Mode (Auto-rebuild)

```bash
npm run dev
```

After making changes:

1. Wait for the build to complete
2. Go to `chrome://extensions/`
3. Click the reload icon on the extension

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
npm run lint:fix  # Auto-fix issues
```

### Testing

```bash
npm test              # Run unit tests
npm run test:ui       # Open test UI
npm run test:e2e      # Run E2E tests
```

## 📝 Common Tasks

### Adding a New Component

1. Create component in `src/components/YourComponent/`
2. Export from component folder
3. Import and use in parent component

### Updating Styles

- Use TailwindCSS classes (see `tailwind.config.js`)
- Add custom CSS in component's `.css` file
- CSS variables defined in `popup/index.css` and `sidepanel/index.css`

### Accessing Chrome Storage

```typescript
import { getSettings, saveSettings } from "@utils/storage";

// Get settings
const settings = await getSettings();

// Save settings
await saveSettings({ enabled: true });
```

### Debugging

1. **Popup**: Right-click extension icon → "Inspect popup"
2. **Side Panel**: Right-click in side panel → "Inspect"
3. **Content Script**: Open DevTools on the page → Check Console
4. **Background**: Go to `chrome://extensions/` → Click "Service worker" link

## ⚠️ Troubleshooting

### Extension won't load

- ✅ Run `npm run build` first
- ✅ Make sure `dist/manifest.json` exists
- ✅ Check for errors in Chrome extension page

### PDF not rendering

- ✅ Make sure you're on a `.pdf` URL
- ✅ Check browser console for errors
- ✅ Verify PDF.js worker is loading (check Network tab)

### Icons not showing

- ✅ Generate PNG icons (see Step 2 above)
- ✅ Make sure `dist/icons/` contains icon files
- ✅ Check manifest.json references icons correctly

### Styles not working

- ✅ Run `npm run build` after changing CSS
- ✅ Check TailwindCSS is compiling
- ✅ Clear browser cache

## 📚 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check component documentation in code comments
- Review `src/types/index.ts` for type definitions
- Explore examples in `src/components/`

---

**Need help?** Check the main README or open an issue on GitHub.
