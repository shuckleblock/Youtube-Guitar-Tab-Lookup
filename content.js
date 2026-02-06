// YouTube Guitar Chords Extension - Content Script v2.0
// Now with Ultimate Guitar tab integration!

let chordsPanel = null;
let currentVideoId = null;
let currentTitle = null;
let updateInterval = null;

// Initialize the extension
function init() {
  console.log('YouTube Guitar Chords Extension v2.0 initialized');
  createChordsPanel();
  
  // Wait a bit for YouTube to load, then start checking
  setTimeout(() => {
    observeVideoChanges();
    checkForNewVideo();
    
    // Check for video changes every 2 seconds
    updateInterval = setInterval(checkForNewVideo, 2000);
    
    // Also try to hook into YouTube's player if available
    setupYouTubePlayerListener();
  }, 1000);
}

// Create the chords display panel
function createChordsPanel() {
  if (chordsPanel) return;
  
  chordsPanel = document.createElement('div');
  chordsPanel.id = 'guitar-chords-panel';
  chordsPanel.innerHTML = `
    <div class="chords-header" id="chords-header">
      <h3>⋮⋮ 🎸 Guitar Tabs</h3>
      <button class="close-btn" id="close-chords">×</button>
      <button class="toggle-btn" id="toggle-chords">−</button>
    </div>
    <div class="chords-content has-padding">
      <div class="chords-loading">Waiting for video...</div>
    </div>
  `;
  
  document.body.appendChild(chordsPanel);
  
  // Add event listeners
  document.getElementById('close-chords').addEventListener('click', () => {
    chordsPanel.style.display = 'none';
  });
  
  document.getElementById('toggle-chords').addEventListener('click', (e) => {
    const content = chordsPanel.querySelector('.chords-content');
    const btn = e.target;
    if (content.style.display === 'none') {
      content.style.display = 'block';
      btn.textContent = '−';
    } else {
      content.style.display = 'none';
      btn.textContent = '+';
    }
  });
  
  // Make the panel draggable
  makePanelDraggable();
}

// Make the panel draggable by its header
function makePanelDraggable() {
  const header = document.getElementById('chords-header');
  let isDragging = false;
  let currentX;
  let currentY;
  let initialX;
  let initialY;
  let xOffset = 0;
  let yOffset = 0;
  
  // Get initial position from current styles
  const computedStyle = window.getComputedStyle(chordsPanel);
  const right = parseInt(computedStyle.right);
  const top = parseInt(computedStyle.top);
  
  // Convert right-positioned to left-positioned for easier dragging
  const viewportWidth = window.innerWidth;
  const panelWidth = chordsPanel.offsetWidth;
  const initialLeft = viewportWidth - right - panelWidth;
  
  // Set initial position
  chordsPanel.style.right = 'auto';
  chordsPanel.style.left = initialLeft + 'px';
  chordsPanel.style.top = top + 'px';
  
  header.addEventListener('mousedown', dragStart);
  document.addEventListener('mousemove', drag);
  document.addEventListener('mouseup', dragEnd);
  
  // Touch events for mobile
  header.addEventListener('touchstart', dragStart);
  document.addEventListener('touchmove', drag);
  document.addEventListener('touchend', dragEnd);
  
  function dragStart(e) {
    // Don't drag if clicking buttons
    if (e.target.tagName === 'BUTTON') {
      return;
    }
    
    if (e.type === 'touchstart') {
      initialX = e.touches[0].clientX - xOffset;
      initialY = e.touches[0].clientY - yOffset;
    } else {
      initialX = e.clientX - xOffset;
      initialY = e.clientY - yOffset;
    }
    
    isDragging = true;
    header.style.cursor = 'grabbing';
  }
  
  function drag(e) {
    if (isDragging) {
      e.preventDefault();
      
      if (e.type === 'touchmove') {
        currentX = e.touches[0].clientX - initialX;
        currentY = e.touches[0].clientY - initialY;
      } else {
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
      }
      
      xOffset = currentX;
      yOffset = currentY;
      
      // Keep panel within viewport bounds
      const maxX = window.innerWidth - chordsPanel.offsetWidth;
      const maxY = window.innerHeight - chordsPanel.offsetHeight;
      
      const boundedX = Math.max(0, Math.min(currentX, maxX));
      const boundedY = Math.max(0, Math.min(currentY, maxY));
      
      setTranslate(boundedX, boundedY, chordsPanel);
    }
  }
  
  function dragEnd(e) {
    if (isDragging) {
      initialX = currentX;
      initialY = currentY;
      isDragging = false;
      header.style.cursor = 'grab';
    }
  }
  
  function setTranslate(xPos, yPos, el) {
    el.style.left = xPos + 'px';
    el.style.top = yPos + 'px';
  }
}

// Try to listen to YouTube's player state changes
function setupYouTubePlayerListener() {
  const video = document.querySelector('video');
  if (video) {
    video.addEventListener('loadedmetadata', () => {
      console.log('Video metadata loaded');
      setTimeout(checkForNewVideo, 500);
    });
    
    video.addEventListener('play', () => {
      console.log('Video playing');
      setTimeout(checkForNewVideo, 300);
    });
  }
  
  if (!video) {
    setTimeout(setupYouTubePlayerListener, 2000);
  }
}

// Observe for video changes (YouTube is a SPA)
function observeVideoChanges() {
  // Watch for changes in the title element specifically
  const observer = new MutationObserver((mutations) => {
    const titleElement = document.querySelector('h1.ytd-watch-metadata yt-formatted-string');
    if (titleElement && titleElement.textContent.trim()) {
      checkForNewVideo();
    }
  });
  
  const targetNode = document.querySelector('ytd-app') || document.body;
  observer.observe(targetNode, {
    childList: true,
    subtree: true
  });
  
  // Also observe URL changes directly with more aggressive checking
  let lastUrl = location.href;
  setInterval(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      console.log('URL changed, checking for new video...');
      // Check immediately and then a few more times to catch the title loading
      checkForNewVideo();
      setTimeout(checkForNewVideo, 300);
      setTimeout(checkForNewVideo, 600);
      setTimeout(checkForNewVideo, 1000);
    }
  }, 500);
}

// Check if a new video is playing
function checkForNewVideo() {
  const videoId = getVideoId();
  const title = getVideoTitle();
  
  // If we don't have title yet, wait for it
  if (videoId && !title) {
    console.log('Video detected but title not loaded yet, waiting...');
    return;
  }
  
  // Check if EITHER the video ID OR the title changed
  // This handles cases where the title updates before we detect the video change
  if (videoId && title) {
    const videoChanged = videoId !== currentVideoId;
    const titleChanged = title !== currentTitle;
    
    if (videoChanged || (titleChanged && currentVideoId === videoId)) {
      console.log('Video change detected - ID:', videoId, 'Title:', title);
      currentVideoId = videoId;
      currentTitle = title;
      searchAndDisplayTab(title);
    }
  } else if (!videoId) {
    // No video playing - reset state
    currentVideoId = null;
    currentTitle = null;
    const content = chordsPanel.querySelector('.chords-content');
    if (content) {
      content.className = 'chords-content has-padding';
      content.innerHTML = '<div class="chords-loading">Waiting for video...</div>';
    }
  }
}

// Get current video ID from URL
function getVideoId() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('v');
}

// Get video title
function getVideoTitle() {
  const titleElement = document.querySelector('h1.ytd-watch-metadata yt-formatted-string');
  return titleElement ? titleElement.textContent.trim() : '';
}

// Get channel name
function getChannelName() {
  // Try multiple selectors as YouTube's DOM can vary
  const channelSelectors = [
    'ytd-channel-name#channel-name yt-formatted-string a',
    'ytd-channel-name a',
    '#owner-name a',
    'ytd-video-owner-renderer .ytd-channel-name a'
  ];
  
  for (const selector of channelSelectors) {
    const channelElement = document.querySelector(selector);
    if (channelElement && channelElement.textContent) {
      return channelElement.textContent.trim();
    }
  }
  
  return '';
}

// Parse song title to extract artist and song name
function parseSongTitle(title, channelName = '') {
  let artist = '';
  let song = title;
  
  // Remove common suffixes
  song = song.replace(/\s*\(.*?(Official|Audio|Video|Lyric|Music Video|HD|4K|Live|Performance|Remaster).*?\)/gi, '');
  song = song.replace(/\s*\[.*?(Official|Audio|Video|Lyric|Music Video|HD|4K|Live|Performance|Remaster).*?\]/gi, '');
  
  // Try to split by common separators
  if (song.includes(' - ')) {
    const parts = song.split(' - ');
    artist = parts[0].trim();
    song = parts[1].trim();
  } else if (song.includes(' – ')) {
    const parts = song.split(' – ');
    artist = parts[0].trim();
    song = parts[1].trim();
  } else if (song.includes(': ')) {
    const parts = song.split(': ');
    artist = parts[0].trim();
    song = parts[1].trim();
  } else if (song.includes(' by ')) {
    const parts = song.split(' by ');
    song = parts[0].trim();
    artist = parts[1].trim();
  }
  
  // If we still don't have an artist, use the channel name as fallback
  if (!artist && channelName) {
    // Clean up common channel name suffixes
    artist = channelName
      .replace(/\s*-?\s*Topic$/i, '') // Remove "- Topic" or "Topic"
      .replace(/\s*VEVO$/i, '') // Remove "VEVO"
      .replace(/Official/i, '') // Remove "Official"
      .trim();
    
    // Only use if it looks like an artist name (not generic channels)
    const genericChannels = ['youtube', 'music', 'official', 'videos', 'channel'];
    const isGeneric = genericChannels.some(generic => 
      artist.toLowerCase().includes(generic) && artist.toLowerCase() === generic
    );
    
    if (isGeneric) {
      artist = ''; // Don't use generic channel names
    }
  }
  
  return { artist, song: song.trim(), original: title };
}

// Search and display tab for the song
async function searchAndDisplayTab(songTitle) {
  const content = chordsPanel.querySelector('.chords-content');
  
  // Get channel name as potential fallback for artist
  const channelName = getChannelName();
  const parsed = parseSongTitle(songTitle, channelName);
  
  console.log('Parsed song info:', parsed);
  console.log('Channel name:', channelName);
  
  // Build search URL - use Ultimate Guitar's direct search
  const searchQuery = encodeURIComponent(
    parsed.artist ? `${parsed.artist} ${parsed.song}` : parsed.song
  );
  const searchUrl = `https://www.ultimate-guitar.com/search.php?search_type=title&value=${searchQuery}`;
  
  content.className = 'chords-content has-padding';
  content.innerHTML = `
    <div class="song-info">
      <strong>${parsed.artist || 'Unknown Artist'}</strong><br>
      ${parsed.song}
    </div>
    <div class="chords-note">
      🎸 Ready to find tabs for this song!
    </div>
    <div style="margin-top: 20px;">
      <button class="search-link" id="open-ug-search" style="width: 100%; padding: 14px; cursor: pointer; border: none; font-size: 15px;">
        🎵 Find Tabs on Ultimate Guitar →
      </button>
    </div>
    <div class="api-note" style="margin-top: 20px;">
      <p><strong>💡 What happens next:</strong></p>
      <p style="font-size: 13px; line-height: 1.6; color: #d0d0d0;">
        Clicking the button above will open Ultimate Guitar in a new tab, 
        automatically searching for <strong>${parsed.artist ? `"${parsed.artist} ${parsed.song}"` : `"${parsed.song}"`}</strong>.
        <br><br>
        You'll see all available tabs for this song - chords, guitar tabs, bass tabs, and more!
      </p>
    </div>
    <div style="margin-top: 16px; padding: 12px; background: rgba(100, 200, 100, 0.1); border-radius: 8px; border: 1px solid rgba(100, 200, 100, 0.3);">
      <p style="margin: 0; font-size: 12px; color: #c0ffc0;">
        <strong>Tip:</strong> The extension automatically updates when you switch to a different video!
      </p>
    </div>
  `;
  
  // Add event listener
  document.getElementById('open-ug-search').addEventListener('click', () => {
    window.open(searchUrl, '_blank');
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Also check immediately if we're already on a video page
window.addEventListener('load', () => {
  setTimeout(() => {
    const videoId = getVideoId();
    if (videoId) {
      console.log('Page loaded with video already present');
      checkForNewVideo();
    }
  }, 1500);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (updateInterval) {
    clearInterval(updateInterval);
  }
});
