# Pyrsonal Chrome Extension

A personal Chrome extension to enhance your browsing experience with note-taking, page tracking, and productivity features.

## Features

- **Quick Notes**: Take and save notes directly from the browser extension popup
- **Auto-save**: Notes are automatically saved as you type
- **Page Information**: View and copy the current page's title and URL
- **Statistics Tracking**: Track the number of pages visited and notes saved
- **Clean UI**: Modern, gradient-themed interface with smooth animations
- **Persistent Storage**: All your notes and statistics are saved locally

## Installation

### From Source (Developer Mode)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/msryasly22/pyrsonal.git
   cd pyrsonal
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable "Developer mode" by toggling the switch in the top-right corner

4. Click "Load unpacked" button

5. Select the `pyrsonal` directory (the folder containing `manifest.json`)

6. The Pyrsonal extension should now appear in your extensions list and toolbar

## Usage

### Taking Notes

1. Click the Pyrsonal icon in your browser toolbar
2. Type your notes in the "Quick Notes" textarea
3. Click "Save Notes" or just wait - notes auto-save after 1 second of inactivity
4. Your notes persist across browser sessions

### Viewing Page Information

- The extension automatically displays the current page's title and URL
- Click "Copy URL" to copy the current page URL to clipboard

### Tracking Statistics

- The extension tracks:
  - **Pages Visited**: Number of pages you've visited (HTTP/HTTPS only)
  - **Notes Saved**: Number of times you've explicitly saved notes

## File Structure

```
pyrsonal/
├── manifest.json       # Extension configuration
├── popup.html          # Extension popup interface
├── popup.css           # Popup styling
├── popup.js            # Popup functionality
├── background.js       # Background service worker
├── content.js          # Content script for web pages
├── icons/              # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md           # This file
```

## Permissions

The extension requires the following permissions:

- **storage**: To save notes and statistics locally
- **activeTab**: To access information about the current tab

## Development

To modify the extension:

1. Make your changes to the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the Pyrsonal extension card
4. Test your changes

## Privacy

All data is stored locally on your device using Chrome's storage API. No data is sent to external servers or third parties.

## Version

Current version: 1.0.0

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## Support

For issues or questions, please open an issue on the GitHub repository.