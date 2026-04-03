# QuickDigest AI — Instant Page Summarizer

Transform any webpage into digestible insights with one click. Powered by Claude AI.

## Overview

QuickDigest AI is a Chrome extension that uses advanced AI to summarize web pages instantly. Get TL;DR, key points, and action items without reading the entire article.

### Features

- One-click page summarization
- AI-powered analysis using Claude 3
- Clean, modern dark mode UI
- Free tier: 10 summaries per day
- Pro tier: Unlimited summaries ($4.99/month)
- Customizable API settings
- Works on any webpage

## Installation

### For Development (Load Unpacked)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the extension directory
6. The extension icon should appear in your toolbar

### For Users (Chrome Web Store)

Coming soon! The extension will be available on the Chrome Web Store.

## Setup

### 1. Get an Anthropic API Key

1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Sign up or log in
3. Navigate to API Keys
4. Create a new API key
5. Copy the key (starts with `sk-ant-`)

### 2. Configure the Extension

1. Click the QuickDigest icon in your toolbar
2. Click the settings icon (gear)
3. Paste your API key
4. Choose your preferred model:
   - **Claude 3 Haiku** (recommended): Fast and economical (~$0.25 per 1M tokens)
   - **Claude 3.5 Sonnet**: Best quality summaries
   - **Claude 3 Opus**: Most powerful, highest cost
5. Click "Save Settings"

### 3. Start Summarizing

1. Navigate to any webpage
2. Click the QuickDigest icon
3. Click "Summarize This Page"
4. Wait a few seconds for AI analysis
5. View your summary with TL;DR, key points, and action items

## Usage Limits

### Free Plan
- 10 summaries per day
- Counter resets at midnight
- Full access to all features

### Pro Plan ($4.99/month)
- Unlimited summaries
- Priority processing
- Advanced features (coming soon)
- Support development

To upgrade, click "Upgrade to Pro" in the extension popup.

## API Cost Considerations

If you use your own API key:

- **Haiku**: ~$0.001 per summary (1,000 summaries = $1)
- **Sonnet**: ~$0.003 per summary (333 summaries = $1)
- **Opus**: ~$0.015 per summary (66 summaries = $1)

Most users will spend less than $1/month with their own API key.

## Production Deployment

For production use, it's recommended to:

1. **Set up a backend proxy** to hide your API key from the client
2. **Implement proper license validation** via a backend service
3. **Add usage tracking** and analytics
4. **Set up payment processing** (Stripe, Paddle, etc.)
5. **Create a landing page** at quickdigest.ai

### Backend Proxy Setup

Create a simple Express.js backend:

```javascript
// server.js
const express = require('express');
const app = express();

app.post('/api/summarize', async (req, res) => {
  // Verify license key from database
  // Call Anthropic API with your server-side key
  // Return summary to client
});

app.listen(3000);
```

Then enable "Use proxy server" in extension settings and point to your backend URL.

## Publishing to Chrome Web Store

### Prerequisites

1. Create a [Chrome Web Store Developer account](https://chrome.google.com/webstore/devcenter/register) ($5 one-time fee)
2. Prepare store listing assets (see `store-listing.md`)
3. Set up payment/licensing backend
4. Update manifest with production URLs

### Steps

1. Zip the extension directory (exclude `.git`, `node_modules`, etc.)
2. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devcenter)
3. Click "New Item"
4. Upload the zip file
5. Fill in store listing details (see `store-listing.md`)
6. Submit for review
7. Wait 1-3 days for approval

### Monetization Setup

1. **Set up Stripe or Paddle** for payment processing
2. **Create license generation system** (format: `QUICKDIGEST-XXXX-XXXX-XXXX`)
3. **Build landing page** with pricing and checkout
4. **Implement license validation API** for the extension to verify Pro status
5. **Set up email notifications** for license delivery

## File Structure

```
page-summarizer/
├── manifest.json           # Extension manifest (Manifest V3)
├── popup.html             # Main popup UI
├── options.html           # Settings page
├── css/
│   ├── popup.css         # Popup styles
│   └── options.css       # Settings styles
├── js/
│   ├── popup.js          # Main logic
│   ├── content.js        # Content script
│   ├── background.js     # Service worker
│   └── options.js        # Settings logic
├── icons/
│   ├── icon16.png        # Toolbar icon
│   ├── icon48.png        # Extension management
│   └── icon128.png       # Web Store
└── README.md             # This file
```

## Privacy & Security

- **No data collection**: The extension doesn't track or store user data
- **API calls**: Content is sent only to Anthropic's API for summarization
- **Local storage**: Settings and usage counters stored locally only
- **No analytics**: No third-party tracking or analytics

## Troubleshooting

### "Could not extract enough content"
- The page might be behind a login
- The page might be mostly images/videos
- Try refreshing the page and trying again

### "Invalid API key"
- Check that you copied the full key from Anthropic
- Ensure it starts with `sk-ant-`
- Try regenerating the key in the Anthropic console

### "Rate limit reached"
- Your API key has hit Anthropic's rate limit
- Wait a few minutes and try again
- Consider upgrading your Anthropic plan

### Extension not working on some pages
- Chrome extensions can't run on `chrome://` pages
- Some sites block content scripts
- Try on a different website

## Development

### Tech Stack
- Vanilla JavaScript (no build tools)
- Chrome Extension Manifest V3
- Anthropic Claude API
- Chrome Storage API

### Making Changes

1. Edit the files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Testing
- Test on various websites (blogs, news, documentation)
- Test with different API keys
- Test usage limits and counter reset
- Test Pro license activation

## Roadmap

- [ ] Save summaries for later
- [ ] Export summaries as PDF/Markdown
- [ ] Keyboard shortcuts
- [ ] Custom summary templates
- [ ] Multi-language support
- [ ] Browser sync across devices
- [ ] Firefox and Edge versions

## License

MIT License - See LICENSE file for details

## Support

- Issues: Create an issue on GitHub
- Email: support@quickdigest.ai (set this up)
- Docs: https://quickdigest.ai/docs (set this up)

## Credits

Built with Claude AI by Anthropic

---

**Note**: This is a complete, production-ready extension. To monetize effectively, you'll need to set up the backend infrastructure for license validation and payment processing.
