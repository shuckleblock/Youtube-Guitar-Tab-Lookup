# Changelog

## Version 3.2 - Draggable Panel

### New Feature:
- **✨ Panel is now draggable!**
  - Drag the panel by its header to move it anywhere on screen
  - Visual drag indicator (⋮⋮) in the header
  - Cursor changes to "grab" when hovering over header
  - Stays within viewport bounds (won't drag off screen)
  - Works on both desktop (mouse) and mobile (touch)

### Improvements:
- Header shows grab cursor to indicate it's draggable
- Panel position is preserved while dragging
- Smooth dragging experience with boundary detection

---

## Version 3.1 - Bug Fixes & Channel Name Fallback

### Bug Fixes:
- **FIXED: Extension now shows current song instead of previous one**
  - Improved video change detection to check BOTH video ID and title changes
  - URL observer now polls every 500ms for faster detection
  - Multiple retry attempts when title is loading (300ms, 600ms, 1000ms after URL change)
  - Prevents showing stale/previous song information

### New Feature:
- **Channel name as artist fallback**
  - If video title doesn't contain artist name, uses YouTube channel name
  - Automatically cleans up "VEVO", "Topic", "Official" suffixes
  - Filters out generic channel names (YouTube, Music, etc.)
  - Examples:
    - Channel "Taylor Swift" + Title "Anti-Hero" → Searches "Taylor Swift Anti-Hero"
    - Channel "Ed Sheeran - Topic" + Title "Shape of You" → Searches "Ed Sheeran Shape of You"
    - Channel "Queen" + Title "Bohemian Rhapsody" → Searches "Queen Bohemian Rhapsody"

### Technical Improvements:
- Added multiple selector fallbacks for channel name detection
- Better state management for video transitions
- More aggressive polling when URL changes
- Improved logging for debugging

---

## Version 3.0 - Simplified Search-Only Approach

### Major Simplification:
- **REMOVED: Iframe embedding complexity**
- **NEW: Simple one-click search button**
- Opens Ultimate Guitar in a new tab with pre-filled search
- Much cleaner, more reliable user experience

### Why The Change?
- Ultimate Guitar's security prevents reliable iframe embedding
- Users get better experience in the full Ultimate Guitar interface
- Access to all features: transpose, autoscroll, print, etc.
- Simpler codebase = fewer bugs

### Changes:
- ✅ Removed iframe loading code
- ✅ Removed manual URL input field
- ✅ Simplified UI to just show song info + search button
- ✅ Smaller, more compact panel (380px vs 450px)
- ✅ Reduced permissions needed
- ✅ Faster and more lightweight

### User Flow Now:
1. Play YouTube video → Extension detects song
2. Click button → Ultimate Guitar opens with search
3. Choose your preferred tab → Done!

---

## Version 2.0 - Ultimate Guitar Integration

### Major Update:
- **NEW: Direct Ultimate Guitar tab integration!**
  - Extension now opens Ultimate Guitar search automatically
  - Paste any Ultimate Guitar tab URL to load it in the panel
  - Tabs display in an embedded iframe
  - Resizable panel (drag bottom-right corner)
  - Works with all tab types: chords, guitar tabs, bass tabs

### Features Added:
- One-click button to browse Ultimate Guitar
- Input field to paste and load any tab URL
- Iframe with sandbox security for safe tab loading
- Notice overlay explaining if tab embedding is blocked
- "Open in New Tab" button as fallback
- Back to search button to start over
- Panel is now resizable for better viewing

### UI Improvements:
- Wider default panel (450px vs 350px)
- Better loading states and user feedback
- Clear instructions for manual tab loading
- Professional notice system for iframe limitations

### Why Manual Loading?
Ultimate Guitar's security settings (X-Frame-Options) prevent automatic embedding. The manual approach gives users more control to choose their preferred tab version (Official, Pro, Community versions, etc.).

---

## Version 1.1 - Fixed Timing Issue

### Bug Fix:
- **Fixed: Chords now load when opening a video, not when leaving it**
  - Added multiple detection methods for when videos start playing
  - Improved observer pattern to watch for title element specifically
  - Added video element event listeners (loadedmetadata, play events)
  - Added immediate check when page loads with video already playing
  - Added retry logic to handle YouTube's dynamic content loading

### Technical Changes:
- Enhanced `observeVideoChanges()` to watch for specific title changes
- Added `setupYouTubePlayerListener()` to hook into video playback events
- Added window load listener for immediate detection
- Improved `checkForNewVideo()` to handle cases where video ID exists but title hasn't loaded yet
- Added multiple timing strategies to ensure chords load promptly

### How It Works Now:
1. Extension detects video ID from URL
2. Waits for title to be available (YouTube loads it dynamically)
3. Multiple triggers ensure quick detection:
   - URL change detection
   - Video metadata load event
   - Video play event
   - Periodic checks every 2 seconds
   - Immediate check on page load

### Result:
Chords should now appear within 1-2 seconds of opening a YouTube video, instead of only appearing when you navigate away.

---

## Version 1.0 - Initial Release

- Basic chord display functionality
- Common chord progressions
- Beautiful UI panel
- Minimize/close controls
- Links to Ultimate Guitar
