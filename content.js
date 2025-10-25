// Content script for Pyrsonal extension
// This script runs on all web pages

// Listen for messages from the popup or background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getPageInfo') {
    sendResponse({
      title: document.title,
      url: window.location.href,
      domain: window.location.hostname
    });
  }
});

// You can add more content script functionality here
// For example:
// - Highlight text
// - Capture screenshots
// - Modify page content
// - Track user interactions
