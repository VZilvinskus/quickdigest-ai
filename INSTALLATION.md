# Installation & Quick Start Guide

Get up and running with QuickDigest AI in 5 minutes.

## Step 1: Install the Extension

### Option A: Load Unpacked (Development)

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked**
5. Select the `page-summarizer` folder
6. The QuickDigest icon should appear in your toolbar

### Option B: Chrome Web Store (Coming Soon)

1. Visit Chrome Web Store
2. Search "QuickDigest AI"
3. Click "Add to Chrome"
4. Confirm installation

## Step 2: Get an API Key

QuickDigest uses the Anthropic Claude API for AI summarization.

1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Sign up for a free account
3. Navigate to **API Keys** section
4. Click **Create Key**
5. Copy your API key (starts with `sk-ant-`)

**Cost:** Claude Haiku costs ~$0.001 per summary. 1000 summaries = $1.

## Step 3: Configure the Extension

1. Click the QuickDigest icon in your Chrome toolbar
2. Click the ⚙️ **Settings** icon (top-right)
3. Paste your API key in the **Anthropic API Key** field
4. (Optional) Choose a different model:
   - **Claude 3 Haiku** — Fast & economical (recommended)
   - **Claude 3.5 Sonnet** — Higher quality
   - **Claude 3 Opus** — Most powerful
5. Click **Save Settings**

## Step 4: Summarize Your First Page

1. Navigate to any article or webpage (try a blog post or news article)
2. Click the QuickDigest icon
3. Click **Summarize This Page**
4. Wait 3-5 seconds for analysis
5. Review your summary with TL;DR, Key Points, and Action Items

## Usage Limits

### Free Plan
- **10 summaries per day**
- Counter resets at midnight
- All features included

### Pro Plan ($4.99/month)
- **Unlimited summaries**
- Priority processing
- Support development

To upgrade, click "Upgrade to Pro" in the extension popup.

## Testing Recommendations

Try summarizing these types of content:

1. **Blog posts** — Medium, Substack articles
2. **News articles** — NY Times, BBC, Reuters
3. **Technical docs** — GitHub README files
4. **Research papers** — arXiv, academic sites
5. **Product pages** — Long product descriptions

## Troubleshooting

### Extension not working
- Make sure you're not on a `chrome://` page
- Check that you've added your API key in settings
- Try refreshing the page

### "Could not extract content" error
- The page might be behind a login
- The page might be mostly images/videos
- Try a different page

### "Invalid API key" error
- Verify your key starts with `sk-ant-`
- Make sure you copied the entire key
- Try regenerating the key in Anthropic console

### Rate limit errors
- Your API key hit Anthropic's rate limits
- Wait 1-2 minutes and try again
- Check your Anthropic dashboard for limits

## Tips for Best Results

1. **Use on text-heavy pages** — Articles, blogs, documentation
2. **Wait for page to fully load** before summarizing
3. **Try different models** — Sonnet gives better quality for complex content
4. **Save your summaries** — Copy important ones to notes (save feature coming soon)

## Privacy & Security

- Your API key is stored locally in Chrome
- Page content is sent only to Anthropic API
- No data is collected or tracked by QuickDigest
- No third-party analytics

## Next Steps

- Explore the Settings page for customization options
- Try Pro plan for unlimited summaries
- Share feedback and suggestions

## Support

- GitHub Issues: [Create an issue]
- Email: support@quickdigest.ai
- Help Center: https://quickdigest.ai/help

## Updates

The extension checks for updates automatically. When a new version is available:

1. Chrome will download it automatically
2. Click "Update" when prompted
3. Or go to `chrome://extensions/` and click "Update"

---

**Ready to start?** Click the QuickDigest icon and summarize your first page!
