# YouTube Guitar Tabs Finder

A simple Chrome extension that automatically searches Ultimate Guitar for tabs matching songs playing on YouTube.

## Features

- 🎸 **Automatically detects songs** playing on YouTube
- 🎵 **Smart parsing** - Extracts artist and song from various title formats
- 👤 **Channel fallback** - Uses channel name as artist if not in title
- 🔍 **One-click search** - Opens Ultimate Guitar with the perfect search query
- 🔄 **Auto-updates** when you change videos
- 🖱️ **Draggable panel** - Move it anywhere on screen by dragging the header
- 💫 **Clean, minimal UI** that doesn't interfere with YouTube
- ✨ **Lightweight** - no complex iframe handling

## How It Works

1. Play any song on YouTube
2. Extension automatically parses the artist and song name
3. Click the "Find Tabs" button
4. Ultimate Guitar opens in a new tab with your search already filled in
5. Browse and choose the tab you want!

### Smart Parsing Examples:

| YouTube Title | Detected Artist | Detected Song |
|--------------|-----------------|---------------|
| `The Beatles - Hey Jude (Official Video)` | The Beatles | Hey Jude |
| `Wonderwall by Oasis` | Oasis | Wonderwall |
| `Stairway to Heaven` (on Led Zeppelin channel) | Led Zeppelin | Stairway to Heaven |
| `Bohemian Rhapsody [Remastered]` (on Queen channel) | Queen | Bohemian Rhapsody |

If the artist isn't in the title, the extension uses the YouTube channel name as a fallback!

## Installation

### Option 1: Load Unpacked Extension (Developer Mode)

1. Download or clone this extension folder
2. Open Google Chrome
3. Navigate to `chrome://extensions/`
4. Enable "Developer mode" (toggle in top-right corner)
5. Click "Load unpacked"
6. Select the folder containing this extension
7. The extension should now be installed!

### Option 2: Create Icons (Optional but Recommended)

Before loading, you can add icons to make the extension look more professional:

1. Create three PNG images with the following dimensions:
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)

2. Save them in the extension folder
3. Then follow the steps in Option 1

Simple icon idea: A guitar pick with a music note, or just the text "🎸" saved as an image.

## How to Use

1. Install the extension
2. Go to YouTube.com and play any song
3. The extension panel appears in the top-right corner showing the detected song
4. Click "🎵 Find Tabs on Ultimate Guitar →"
5. Ultimate Guitar opens in a new tab with the search already filled in
6. Browse available tabs and pick the one you want!

**Pro Tips:**
- The extension automatically updates when you switch videos
- Click "−" to minimize the panel
- Click "×" to close it completely
- The extension intelligently parses artist and song from various title formats

## Why This Approach?

Simple and effective! Instead of dealing with iframe embedding limitations, this extension just makes it super easy to search Ultimate Guitar with one click. You get full access to all tab features (transpose, autoscroll, etc.) in their native interface.

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: 
  - `activeTab`: To access YouTube page content
  - `scripting`: To inject the chord panel
- **Technologies**: Vanilla JavaScript, CSS3

## Files Structure

```
youtube-chords-extension/
├── manifest.json      # Extension configuration
├── content.js         # Main script that runs on YouTube
├── styles.css         # Styling for the chord panel
├── README.md          # This file
└── icons/             # Extension icons (create these)
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Privacy

This extension:
- ✅ Only runs on YouTube.com
- ✅ Does not collect or transmit personal data
- ✅ Does not track your viewing history
- ✅ Runs entirely locally in your browser

## Contributing

Feel free to fork and improve this extension! Some ideas:
- Add more chord progressions to the database
- Improve song title parsing
- Add support for different instruments (ukulele, bass, etc.)
- Create a settings page
- Add keyboard shortcuts

## License

Free to use and modify for personal and educational purposes.

## Support

For issues or suggestions, please feel free to modify and improve the code!

---

**Note**: This is a demonstration/educational extension. For accurate chord data, you'll need to integrate with a proper chord database or API service.
