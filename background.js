// Background service worker for Pyrsonal extension

// Initialize extension on install
chrome.runtime.onInstalled.addListener(() => {
  console.log('Pyrsonal extension installed');
  
  // Initialize storage with default values
  chrome.storage.local.get(['stats'], (result) => {
    if (!result.stats) {
      chrome.storage.local.set({
        stats: {
          pagesVisited: 0,
          notesSaved: 0
        }
      });
    }
  });
});

// Track page visits
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // Only count http(s) pages
    if (tab.url.startsWith('http://') || tab.url.startsWith('https://')) {
      chrome.storage.local.get(['stats'], (result) => {
        const stats = result.stats || { pagesVisited: 0, notesSaved: 0 };
        stats.pagesVisited += 1;
        chrome.storage.local.set({ stats: stats });
      });
    }
  }
});

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getStats') {
    chrome.storage.local.get(['stats'], (result) => {
      sendResponse({ stats: result.stats || { pagesVisited: 0, notesSaved: 0 } });
    });
    return true; // Keep the message channel open for async response
  }
});
