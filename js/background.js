// Background service worker for QuickDigest AI

// Handle extension installation
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    // Set default values on first install
    await chrome.storage.local.set({
      dailyUsage: 0,
      lastResetDate: new Date().toDateString(),
      isPro: false,
      apiKey: '',
      model: 'claude-3-haiku-20240307',
      useProxy: false
    });

    // Open welcome page
    chrome.tabs.create({
      url: 'options.html'
    });
  } else if (details.reason === 'update') {
    // Handle updates if needed
    console.log('Extension updated to version', chrome.runtime.getManifest().version);
  }
});

// Daily usage reset alarm
chrome.alarms.create('dailyReset', {
  when: getNextMidnight(),
  periodInMinutes: 24 * 60 // 24 hours
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'dailyReset') {
    await resetDailyUsage();
  }
});

// Reset daily usage counter
async function resetDailyUsage() {
  const today = new Date().toDateString();
  await chrome.storage.local.set({
    dailyUsage: 0,
    lastResetDate: today
  });
  console.log('Daily usage reset at', today);
}

// Calculate next midnight
function getNextMidnight() {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow.getTime();
}

// License key validation
async function validateLicenseKey(licenseKey) {
  // Simple validation for now
  // In production, this should call a backend API to verify the license

  if (!licenseKey || licenseKey.trim() === '') {
    return { valid: false, message: 'License key is required' };
  }

  // Format: QUICKDIGEST-XXXX-XXXX-XXXX
  const pattern = /^QUICKDIGEST-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

  if (!pattern.test(licenseKey)) {
    return { valid: false, message: 'Invalid license key format' };
  }

  // TODO: Call backend API to validate
  // For demo purposes, accept any key with correct format
  // In production, implement proper validation:
  /*
  try {
    const response = await fetch('https://api.quickdigest.ai/validate-license', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ licenseKey })
    });
    const data = await response.json();
    return data;
  } catch (error) {
    return { valid: false, message: 'Validation service unavailable' };
  }
  */

  return {
    valid: true,
    message: 'License activated successfully',
    expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() // 1 year
  };
}

// Handle messages from popup or content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'validateLicense') {
    validateLicenseKey(request.licenseKey).then(sendResponse);
    return true; // Keep message channel open for async response
  }

  if (request.action === 'getUsageStats') {
    chrome.storage.local.get(['dailyUsage', 'isPro', 'lastResetDate']).then(sendResponse);
    return true;
  }
});

// Context menu (optional - could be added in future versions)
// chrome.contextMenus.create({
//   id: 'summarizePage',
//   title: 'Summarize this page',
//   contexts: ['page']
// });

console.log('QuickDigest AI background service worker initialized');
