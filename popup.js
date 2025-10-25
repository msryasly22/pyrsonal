// Get DOM elements
const notesTextarea = document.getElementById('notes');
const saveNotesBtn = document.getElementById('saveNotes');
const pageTitleSpan = document.getElementById('pageTitle');
const pageUrlSpan = document.getElementById('pageUrl');
const copyUrlBtn = document.getElementById('copyUrl');
const pagesVisitedSpan = document.getElementById('pagesVisited');
const notesSavedSpan = document.getElementById('notesSaved');

// Load saved notes when popup opens
chrome.storage.local.get(['notes', 'stats'], (result) => {
  if (result.notes) {
    notesTextarea.value = result.notes;
  }
  
  if (result.stats) {
    pagesVisitedSpan.textContent = result.stats.pagesVisited || 0;
    notesSavedSpan.textContent = result.stats.notesSaved || 0;
  }
});

// Get current tab information
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (tabs[0]) {
    pageTitleSpan.textContent = tabs[0].title || 'N/A';
    pageUrlSpan.textContent = tabs[0].url || 'N/A';
  }
});

// Save notes functionality
saveNotesBtn.addEventListener('click', () => {
  const notesContent = notesTextarea.value;
  
  // Get current stats
  chrome.storage.local.get(['stats'], (result) => {
    const stats = result.stats || { pagesVisited: 0, notesSaved: 0 };
    stats.notesSaved += 1;
    
    // Save notes and updated stats
    chrome.storage.local.set({ 
      notes: notesContent,
      stats: stats
    }, () => {
      // Update UI
      notesSavedSpan.textContent = stats.notesSaved;
      
      // Show feedback
      const originalText = saveNotesBtn.textContent;
      saveNotesBtn.textContent = '✓ Saved!';
      saveNotesBtn.style.background = '#4caf50';
      
      setTimeout(() => {
        saveNotesBtn.textContent = originalText;
        saveNotesBtn.style.background = '';
      }, 1500);
    });
  });
});

// Copy URL functionality
copyUrlBtn.addEventListener('click', () => {
  const url = pageUrlSpan.textContent;
  
  if (url && url !== 'N/A') {
    navigator.clipboard.writeText(url).then(() => {
      // Show feedback
      const originalText = copyUrlBtn.textContent;
      copyUrlBtn.textContent = '✓ Copied!';
      copyUrlBtn.style.background = '#4caf50';
      copyUrlBtn.style.color = 'white';
      
      setTimeout(() => {
        copyUrlBtn.textContent = originalText;
        copyUrlBtn.style.background = '';
        copyUrlBtn.style.color = '';
      }, 1500);
    }).catch(() => {
      // Show error feedback to user
      const originalText = copyUrlBtn.textContent;
      copyUrlBtn.textContent = '✗ Failed';
      copyUrlBtn.style.background = '#f44336';
      copyUrlBtn.style.color = 'white';
      
      setTimeout(() => {
        copyUrlBtn.textContent = originalText;
        copyUrlBtn.style.background = '';
        copyUrlBtn.style.color = '';
      }, 1500);
    });
  }
});

// Auto-save notes as user types (debounced)
// Note: Auto-save doesn't increment the notesSaved counter - only manual saves do
let autoSaveTimeout;
notesTextarea.addEventListener('input', () => {
  clearTimeout(autoSaveTimeout);
  autoSaveTimeout = setTimeout(() => {
    const notesContent = notesTextarea.value;
    chrome.storage.local.set({ notes: notesContent });
  }, 1000); // Save 1 second after user stops typing
});
