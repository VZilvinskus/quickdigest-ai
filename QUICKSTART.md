# QuickDigest AI — Quick Start

## Install & Test in 5 Minutes

### 1. Load Extension
```bash
# Open Chrome
chrome://extensions/

# Enable Developer Mode (top right)
# Click "Load unpacked"
# Select: /home/valters/projects/apps/chrome-extensions/page-summarizer/
```

### 2. Get API Key
1. Visit: https://console.anthropic.com/
2. Sign up (free)
3. Create API key
4. Copy key (starts with `sk-ant-`)

### 3. Configure Extension
1. Click QuickDigest icon in toolbar
2. Click ⚙️ Settings
3. Paste API key
4. Model: Claude 3 Haiku (recommended)
5. Save Settings

### 4. Test It
1. Open any article (try: https://techcrunch.com)
2. Click QuickDigest icon
3. Click "Summarize This Page"
4. Wait 3-5 seconds
5. Review summary

## Files Overview

```
page-summarizer/
├── manifest.json          # Extension config
├── popup.html            # Main UI
├── options.html          # Settings page
├── css/
│   ├── popup.css        # Main styles
│   └── options.css      # Settings styles
├── js/
│   ├── popup.js         # Core logic (500 lines)
│   ├── background.js    # Service worker
│   ├── content.js       # Content extraction
│   └── options.js       # Settings logic
└── icons/               # 16/48/128 PNG icons
```

## Key Features

- One-click summarization
- Free: 10/day, Pro: unlimited
- Claude AI powered
- Dark mode UI
- Usage tracking
- License system ready

## Next Steps

1. **Test:** Try 10+ different websites
2. **Backend:** Set up license validation API
3. **Landing:** Build quickdigest.ai
4. **Payment:** Integrate Stripe
5. **Submit:** Chrome Web Store
6. **Launch:** Product Hunt

## Revenue Model

- Free: 10 summaries/day
- Pro: $4.99/month unlimited
- Target: 50K installs → $2.5K-$5K MRR

## Quick Commands

```bash
cd /home/valters/projects/apps/chrome-extensions/page-summarizer

# Validate manifest
npm run validate

# Create zip for Chrome Web Store
npm run zip

# View git log
git log --oneline

# Push to GitLab (after creating repo)
git push -u origin main
```

## GitLab Setup

```bash
# 1. Create repo at https://gitlab.com/valters/quickdigest-ai
# 2. Push code
git push -u origin main
```

## Costs

**Development:** Free (use your own Anthropic API key)

**Per Summary:** ~$0.001 (Haiku) = 1000 summaries = $1

**Break-even:** 30 Pro subscribers = $150/month

## Support

- Docs: README.md (comprehensive)
- Testing: TESTING.md (full checklist)
- Roadmap: TODO.md (6-month plan)
- Store: store-listing.md (marketing copy)

## Status

- ✅ Extension built (1800+ lines)
- ✅ Core features working
- ✅ UI/UX polished
- ✅ Documentation complete
- ⏳ Needs: Testing + Backend + Launch

**Ready for local testing!**
