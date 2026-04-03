// Content script - runs in the context of web pages
// This file is injected into every page, but we keep it minimal
// The actual content extraction is done via chrome.scripting.executeScript in popup.js
// for better control and error handling

// Listen for messages from popup or background script if needed
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'ping') {
    sendResponse({ status: 'ready' });
  }
  return true;
});

// Optional: Add a visual indicator when the extension is active
// This could be expanded in future versions
console.log('QuickDigest AI is ready');
