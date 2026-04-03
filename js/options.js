// Constants
const FREE_DAILY_LIMIT = 10;

// DOM Elements
const licenseKeyInput = document.getElementById('licenseKey');
const validateBtn = document.getElementById('validateBtn');
const proStatus = document.getElementById('proStatus');
const licenseSuccess = document.getElementById('licenseSuccess');
const licenseError = document.getElementById('licenseError');

const apiKeyInput = document.getElementById('apiKey');
const toggleApiKeyBtn = document.getElementById('toggleApiKey');
const modelSelect = document.getElementById('model');
const useProxyCheckbox = document.getElementById('useProxy');
const proxySettings = document.getElementById('proxySettings');
const proxyEndpointInput = document.getElementById('proxyEndpoint');

const todayUsage = document.getElementById('todayUsage');
const remainingUsage = document.getElementById('remainingUsage');
const planType = document.getElementById('planType');
const resetUsageBtn = document.getElementById('resetUsageBtn');

const saveBtn = document.getElementById('saveBtn');
const saveSuccess = document.getElementById('saveSuccess');

// Initialize
document.addEventListener('DOMContentLoaded', loadSettings);

// Event Listeners
validateBtn.addEventListener('click', validateLicense);
toggleApiKeyBtn.addEventListener('click', toggleApiKeyVisibility);
useProxyCheckbox.addEventListener('change', toggleProxySettings);
saveBtn.addEventListener('click', saveSettings);
resetUsageBtn.addEventListener('click', resetUsage);

// Load settings from storage
async function loadSettings() {
  const data = await chrome.storage.local.get([
    'isPro',
    'licenseKey',
    'apiKey',
    'model',
    'useProxy',
    'apiEndpoint',
    'dailyUsage'
  ]);

  // Pro status
  if (data.isPro) {
    proStatus.textContent = 'Pro Plan';
    proStatus.classList.add('pro');
    licenseKeyInput.value = data.licenseKey || '';
  }

  // API settings
  apiKeyInput.value = data.apiKey || '';
  modelSelect.value = data.model || 'claude-3-haiku-20240307';
  useProxyCheckbox.checked = data.useProxy || false;
  proxyEndpointInput.value = data.apiEndpoint || '';

  // Show/hide proxy settings
  toggleProxySettings();

  // Update usage stats
  await updateUsageStats();
}

// Validate license key
async function validateLicense() {
  const licenseKey = licenseKeyInput.value.trim();

  if (!licenseKey) {
    showLicenseError('Please enter a license key');
    return;
  }

  validateBtn.disabled = true;
  validateBtn.textContent = 'Validating...';

  try {
    // Send to background script for validation
    const result = await chrome.runtime.sendMessage({
      action: 'validateLicense',
      licenseKey: licenseKey
    });

    if (result.valid) {
      // Save license and activate pro
      await chrome.storage.local.set({
        isPro: true,
        licenseKey: licenseKey,
        licenseValidatedAt: new Date().toISOString(),
        licenseExpiresAt: result.expiresAt
      });

      showLicenseSuccess();
      proStatus.textContent = 'Pro Plan';
      proStatus.classList.add('pro');
      await updateUsageStats();

    } else {
      showLicenseError(result.message || 'Invalid license key');
    }

  } catch (error) {
    showLicenseError('Validation failed. Please try again.');
    console.error('License validation error:', error);
  } finally {
    validateBtn.disabled = false;
    validateBtn.textContent = 'Activate';
  }
}

// Toggle API key visibility
function toggleApiKeyVisibility() {
  if (apiKeyInput.type === 'password') {
    apiKeyInput.type = 'text';
    toggleApiKeyBtn.textContent = 'Hide';
  } else {
    apiKeyInput.type = 'password';
    toggleApiKeyBtn.textContent = 'Show';
  }
}

// Toggle proxy settings visibility
function toggleProxySettings() {
  if (useProxyCheckbox.checked) {
    proxySettings.classList.remove('hidden');
  } else {
    proxySettings.classList.add('hidden');
  }
}

// Save all settings
async function saveSettings() {
  const settings = {
    apiKey: apiKeyInput.value.trim(),
    model: modelSelect.value,
    useProxy: useProxyCheckbox.checked,
    apiEndpoint: proxyEndpointInput.value.trim()
  };

  // Validate API key format if provided
  if (settings.apiKey && !settings.apiKey.startsWith('sk-ant-')) {
    showSaveError('Invalid API key format. Anthropic API keys start with "sk-ant-"');
    return;
  }

  // Validate proxy endpoint if proxy is enabled
  if (settings.useProxy && !settings.apiEndpoint) {
    showSaveError('Please provide a proxy endpoint URL');
    return;
  }

  try {
    await chrome.storage.local.set(settings);
    showSaveSuccess();
  } catch (error) {
    showSaveError('Failed to save settings');
    console.error('Save error:', error);
  }
}

// Reset usage counter
async function resetUsage() {
  if (!confirm('Are you sure you want to reset your usage counter?')) {
    return;
  }

  await chrome.storage.local.set({
    dailyUsage: 0,
    lastResetDate: new Date().toDateString()
  });

  await updateUsageStats();
  alert('Usage counter has been reset');
}

// Update usage statistics display
async function updateUsageStats() {
  const data = await chrome.storage.local.get(['isPro', 'dailyUsage']);

  const usage = data.dailyUsage || 0;

  if (data.isPro) {
    todayUsage.textContent = 'Unlimited';
    remainingUsage.textContent = 'Unlimited';
    planType.textContent = 'Pro';
  } else {
    todayUsage.textContent = usage;
    remainingUsage.textContent = Math.max(0, FREE_DAILY_LIMIT - usage);
    planType.textContent = 'Free';
  }
}

// Show license success message
function showLicenseSuccess() {
  licenseSuccess.classList.remove('hidden');
  licenseError.classList.add('hidden');

  setTimeout(() => {
    licenseSuccess.classList.add('hidden');
  }, 5000);
}

// Show license error message
function showLicenseError(message) {
  licenseError.textContent = message;
  licenseError.classList.remove('hidden');
  licenseSuccess.classList.add('hidden');
}

// Show save success message
function showSaveSuccess() {
  saveSuccess.classList.remove('hidden');

  setTimeout(() => {
    saveSuccess.classList.add('hidden');
  }, 3000);
}

// Show save error message
function showSaveError(message) {
  alert(message);
}
