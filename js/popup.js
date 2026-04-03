// Constants
const FREE_DAILY_LIMIT = 10;
const API_ENDPOINT = 'https://api.anthropic.com/v1/messages';

// DOM Elements
const initialView = document.getElementById('initialView');
const loadingView = document.getElementById('loadingView');
const summaryView = document.getElementById('summaryView');
const errorView = document.getElementById('errorView');

const summarizeBtn = document.getElementById('summarizeBtn');
const newSummaryBtn = document.getElementById('newSummaryBtn');
const retryBtn = document.getElementById('retryBtn');
const settingsBtn = document.getElementById('settingsBtn');
const upgradeBtn = document.getElementById('upgradeBtn');

const usageText = document.getElementById('usageText');
const usageCount = document.getElementById('usageCount');
const upgradePrompt = document.getElementById('upgradePrompt');

const tldrContent = document.getElementById('tldrContent');
const keyPointsContent = document.getElementById('keyPointsContent');
const actionItemsContent = document.getElementById('actionItemsContent');
const errorMessage = document.getElementById('errorMessage');

// State
let currentTab = null;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await updateUsageDisplay();
  await checkDailyReset();

  // Get current tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  currentTab = tab;

  // Check if we can summarize this page
  if (!canSummarizePage(tab.url)) {
    showError('Cannot summarize this page. Chrome extension pages and some system pages are not supported.');
    summarizeBtn.disabled = true;
  }
});

// Event Listeners
summarizeBtn.addEventListener('click', handleSummarize);
newSummaryBtn.addEventListener('click', () => showView('initial'));
retryBtn.addEventListener('click', handleSummarize);
settingsBtn.addEventListener('click', () => chrome.runtime.openOptionsPage());
upgradeBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: 'https://quickdigest.ai/upgrade' });
});

// Main summarization function
async function handleSummarize() {
  try {
    // Check usage limits
    const canUse = await checkUsageLimit();
    if (!canUse) {
      upgradePrompt.classList.remove('hidden');
      return;
    }

    showView('loading');

    // Extract page content
    const pageContent = await extractPageContent();

    if (!pageContent || pageContent.trim().length < 100) {
      throw new Error('Could not extract enough content from this page. The page might be too short or behind a login.');
    }

    // Get API configuration
    const config = await getApiConfig();

    if (!config.apiKey) {
      throw new Error('No API key configured. Please set your Anthropic API key in the settings.');
    }

    // Generate summary
    const summary = await generateSummary(pageContent, config);

    // Display summary
    displaySummary(summary);

    // Increment usage counter
    await incrementUsage();
    await updateUsageDisplay();

    showView('summary');

  } catch (error) {
    console.error('Summarization error:', error);
    showError(error.message);
  }
}

// Extract page content using content script
async function extractPageContent() {
  try {
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: currentTab.id },
      func: () => {
        // This function runs in the page context
        function extractMainContent() {
          // Try to find article content
          const article = document.querySelector('article');
          if (article) {
            return article.innerText;
          }

          // Try common content selectors
          const selectors = [
            'main',
            '[role="main"]',
            '.article-content',
            '.post-content',
            '.entry-content',
            '#content'
          ];

          for (const selector of selectors) {
            const element = document.querySelector(selector);
            if (element && element.innerText.length > 200) {
              return element.innerText;
            }
          }

          // Fall back to body, but try to remove nav, header, footer, sidebar
          const body = document.body.cloneNode(true);
          const removeSelectors = [
            'nav', 'header', 'footer', 'aside',
            '[role="navigation"]', '[role="banner"]', '[role="complementary"]',
            '.nav', '.header', '.footer', '.sidebar', '.menu',
            '.advertisement', '.ad', '.social-share'
          ];

          removeSelectors.forEach(selector => {
            body.querySelectorAll(selector).forEach(el => el.remove());
          });

          return body.innerText;
        }

        const content = extractMainContent();
        const title = document.title;
        const url = window.location.href;

        return {
          content: content.trim(),
          title: title,
          url: url
        };
      }
    });

    if (!result || !result.result) {
      throw new Error('Failed to extract page content');
    }

    const { content, title, url } = result.result;

    // Limit content length (Claude API has token limits)
    const maxLength = 15000;
    const truncatedContent = content.length > maxLength
      ? content.substring(0, maxLength) + '...[content truncated]'
      : content;

    return `Page Title: ${title}\nURL: ${url}\n\nContent:\n${truncatedContent}`;

  } catch (error) {
    console.error('Content extraction error:', error);
    throw new Error('Failed to extract page content. Please try refreshing the page.');
  }
}

// Generate summary using Claude API
async function generateSummary(content, config) {
  const prompt = `Please analyze the following webpage content and provide:

1. **TL;DR**: A 1-2 sentence summary of the main point
2. **Key Points**: 3-5 bullet points of the most important information
3. **Action Items**: Any actionable takeaways or next steps (if applicable)

Format your response exactly as follows:

TL;DR:
[Your summary here]

KEY POINTS:
• [Point 1]
• [Point 2]
• [Point 3]

ACTION ITEMS:
• [Action 1]
• [Action 2]

If there are no clear action items, write "None identified."

Content to analyze:
${content}`;

  try {
    const response = await fetch(config.apiEndpoint || API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': config.apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: config.model || 'claude-3-haiku-20240307',
        max_tokens: 1024,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your settings.');
      } else if (response.status === 429) {
        throw new Error('Rate limit reached. Please try again in a moment.');
      } else {
        throw new Error(errorData.error?.message || `API error: ${response.status}`);
      }
    }

    const data = await response.json();

    if (!data.content || !data.content[0] || !data.content[0].text) {
      throw new Error('Invalid response from API');
    }

    return parseSummary(data.content[0].text);

  } catch (error) {
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error. Please check your internet connection.');
    }
    throw error;
  }
}

// Parse the Claude response into structured sections
function parseSummary(text) {
  const sections = {
    tldr: '',
    keyPoints: [],
    actionItems: []
  };

  // Split by sections
  const tldrMatch = text.match(/TL;?DR:?\s*\n?(.*?)(?=\n\n|KEY POINTS|$)/is);
  const keyPointsMatch = text.match(/KEY POINTS:?\s*\n?(.*?)(?=\n\n|ACTION ITEMS|$)/is);
  const actionItemsMatch = text.match(/ACTION ITEMS:?\s*\n?(.*?)$/is);

  if (tldrMatch) {
    sections.tldr = tldrMatch[1].trim();
  }

  if (keyPointsMatch) {
    const points = keyPointsMatch[1]
      .split('\n')
      .map(line => line.trim())
      .filter(line => line && (line.startsWith('•') || line.startsWith('-') || line.startsWith('*')))
      .map(line => line.replace(/^[•\-*]\s*/, ''));
    sections.keyPoints = points;
  }

  if (actionItemsMatch) {
    const actions = actionItemsMatch[1]
      .split('\n')
      .map(line => line.trim())
      .filter(line => line && (line.startsWith('•') || line.startsWith('-') || line.startsWith('*')))
      .map(line => line.replace(/^[•\-*]\s*/, ''));
    sections.actionItems = actions;
  }

  return sections;
}

// Display the summary in the UI
function displaySummary(summary) {
  // TL;DR
  tldrContent.innerHTML = `<p>${escapeHtml(summary.tldr)}</p>`;

  // Key Points
  if (summary.keyPoints.length > 0) {
    keyPointsContent.innerHTML = '<ul>' +
      summary.keyPoints.map(point => `<li>${escapeHtml(point)}</li>`).join('') +
      '</ul>';
  } else {
    keyPointsContent.innerHTML = '<p>No key points identified.</p>';
  }

  // Action Items
  if (summary.actionItems.length > 0 &&
      !summary.actionItems[0].toLowerCase().includes('none identified')) {
    actionItemsContent.innerHTML = '<ul>' +
      summary.actionItems.map(item => `<li>${escapeHtml(item)}</li>`).join('') +
      '</ul>';
  } else {
    actionItemsContent.innerHTML = '<p>None identified.</p>';
  }
}

// Usage tracking functions
async function checkUsageLimit() {
  const data = await chrome.storage.local.get(['isPro', 'dailyUsage', 'lastResetDate']);

  // Pro users have unlimited access
  if (data.isPro) {
    return true;
  }

  // Check free tier limit
  const usage = data.dailyUsage || 0;
  return usage < FREE_DAILY_LIMIT;
}

async function incrementUsage() {
  const data = await chrome.storage.local.get(['isPro', 'dailyUsage']);

  if (data.isPro) {
    return; // Don't track usage for pro users
  }

  const newUsage = (data.dailyUsage || 0) + 1;
  await chrome.storage.local.set({ dailyUsage: newUsage });
}

async function updateUsageDisplay() {
  const data = await chrome.storage.local.get(['isPro', 'dailyUsage']);

  if (data.isPro) {
    usageText.textContent = 'Pro Plan';
    usageCount.textContent = 'Unlimited';
    usageCount.className = 'usage-count';
    upgradePrompt.classList.add('hidden');
  } else {
    const usage = data.dailyUsage || 0;
    const remaining = FREE_DAILY_LIMIT - usage;

    usageText.textContent = 'Free summaries today:';
    usageCount.textContent = `${remaining} of ${FREE_DAILY_LIMIT}`;

    if (remaining <= 0) {
      usageCount.className = 'usage-count error';
    } else if (remaining <= 3) {
      usageCount.className = 'usage-count warning';
    } else {
      usageCount.className = 'usage-count';
    }
  }
}

async function checkDailyReset() {
  const data = await chrome.storage.local.get(['lastResetDate']);
  const today = new Date().toDateString();

  if (data.lastResetDate !== today) {
    await chrome.storage.local.set({
      dailyUsage: 0,
      lastResetDate: today
    });
    await updateUsageDisplay();
  }
}

// API configuration
async function getApiConfig() {
  const data = await chrome.storage.local.get([
    'apiKey',
    'apiEndpoint',
    'model',
    'useProxy'
  ]);

  return {
    apiKey: data.apiKey || '',
    apiEndpoint: data.useProxy ? data.apiEndpoint : API_ENDPOINT,
    model: data.model || 'claude-3-haiku-20240307'
  };
}

// Utility functions
function canSummarizePage(url) {
  const unsupportedProtocols = ['chrome:', 'chrome-extension:', 'edge:', 'about:'];
  return !unsupportedProtocols.some(protocol => url.startsWith(protocol));
}

function showView(view) {
  initialView.classList.add('hidden');
  loadingView.classList.add('hidden');
  summaryView.classList.add('hidden');
  errorView.classList.add('hidden');

  switch(view) {
    case 'initial':
      initialView.classList.remove('hidden');
      break;
    case 'loading':
      loadingView.classList.remove('hidden');
      break;
    case 'summary':
      summaryView.classList.remove('hidden');
      break;
    case 'error':
      errorView.classList.remove('hidden');
      break;
  }
}

function showError(message) {
  errorMessage.textContent = message;
  showView('error');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
