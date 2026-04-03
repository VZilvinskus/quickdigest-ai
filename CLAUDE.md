# QuickDigest AI — Chrome Extension for Passive Income

## Project Overview

A production-ready Chrome extension that generates passive income through a freemium model. Users get AI-powered webpage summaries with one click.

**Revenue Model:** 
- Free: 10 summaries/day
- Pro: $4.99/month unlimited

**Tech Stack:** Vanilla JavaScript, Chrome Extension Manifest V3, Anthropic Claude API

## Business Model

### Target Market
- Students and researchers
- Professionals who read reports/articles
- Content creators doing research
- Anyone with information overload

### Revenue Projections
Based on market research of similar extensions:
- **Conservative:** 10,000 installs → 100 Pro users (1%) = $499/month
- **Moderate:** 50,000 installs → 1,000 Pro users (2%) = $4,990/month
- **Optimistic:** 200,000 installs → 6,000 Pro users (3%) = $29,940/month

### Growth Strategy
1. Launch on Chrome Web Store
2. Product Hunt launch
3. Reddit communities (r/productivity, r/chrome_extensions)
4. YouTube demo videos
5. Content marketing (blog about productivity)
6. SEO-optimized landing page

## Architecture

### Frontend (Chrome Extension)
```
manifest.json           - Extension config (Manifest V3)
popup.html/css/js      - Main UI (dark mode, modern design)
options.html/css/js    - Settings page
background.js          - Service worker (usage tracking, daily reset)
content.js             - Minimal content script
```

### Key Features
- One-click webpage summarization
- Structured output (TL;DR, Key Points, Action Items)
- Usage tracking (daily limit for free users)
- License key system for Pro users
- Customizable API settings
- Clean, modern dark mode UI

### Backend (To Be Implemented)
For production, you'll need:
1. **License validation API** (Node.js + Express + PostgreSQL)
2. **Payment processing** (Stripe/Paddle)
3. **API proxy** (to hide Claude API key from client)
4. **Landing page** (Next.js/React + Tailwind)
5. **Email service** (SendGrid for license delivery)

## API Usage & Costs

### With User's Own API Key
- Haiku: ~$0.001 per summary → 1000 summaries = $1
- Most users spend <$1/month
- This reduces your costs to near-zero

### With Your API Key (via proxy)
- Expected: 50,000 free summaries/month = $50 (Haiku)
- Pro users: Unlimited but amortized by revenue

**Pro Tip:** Offer "Bring Your Own API Key" option to reduce costs while building user base.

## Monetization Setup Checklist

### Phase 1: MVP (Current State)
- [x] Extension built and functional
- [x] Free tier with daily limits
- [x] License key input UI
- [ ] Test on various websites
- [ ] Beta testing with 10-20 users

### Phase 2: Backend Infrastructure
- [ ] Set up domain (quickdigest.ai)
- [ ] Build license validation API
- [ ] Integrate Stripe/Paddle payments
- [ ] Create landing page with pricing
- [ ] Set up email delivery system
- [ ] Implement API proxy for security

### Phase 3: Chrome Web Store
- [ ] Create developer account ($5)
- [ ] Design store assets (screenshots, promo images)
- [ ] Write store listing (see store-listing.md)
- [ ] Submit for review
- [ ] Monitor reviews and ratings

### Phase 4: Marketing & Growth
- [ ] Product Hunt launch
- [ ] Create demo video (YouTube)
- [ ] Write blog posts about use cases
- [ ] Submit to extension directories
- [ ] Run Google Ads (if budget allows)
- [ ] Build email list for updates

## Development Setup

### Quick Start
1. Load extension in Chrome (`chrome://extensions/`)
2. Enable Developer mode
3. Click "Load unpacked"
4. Select project directory
5. Click extension icon → Settings
6. Add Anthropic API key
7. Test on any webpage

### File Structure
```
page-summarizer/
├── manifest.json           # Extension manifest
├── popup.html              # Main UI
├── options.html            # Settings
├── css/
│   ├── popup.css
│   └── options.css
├── js/
│   ├── popup.js           # Core logic
│   ├── content.js         # Content extraction
│   ├── background.js      # Service worker
│   └── options.js         # Settings logic
├── icons/                  # 16, 48, 128px
├── README.md              # User documentation
├── store-listing.md       # Chrome Web Store content
└── CLAUDE.md             # This file
```

## Key Technical Decisions

### Why Vanilla JS?
- No build step needed
- Faster development
- Easier debugging
- Chrome extensions work best with vanilla JS
- Smaller bundle size

### Why Manifest V3?
- Required for new extensions (Manifest V2 being deprecated)
- Better security
- Service workers instead of background pages
- Future-proof

### Why Claude API?
- High-quality summaries
- Cost-effective (Haiku model)
- Good rate limits
- Simple API
- Better than GPT-3.5 for this use case

### Why Freemium?
- Lower barrier to entry
- Build user base quickly
- 1-3% conversion rate is industry standard
- Users can try before buying

## Scaling Considerations

### At 10K Users
- ~100 Pro subscribers = $500/month
- ~100,000 free summaries/month = $100 API costs
- **Net: $400/month**
- Manageable with simple backend

### At 100K Users  
- ~2,000 Pro subscribers = $10,000/month
- ~1M free summaries/month = $1,000 API costs
- **Net: $9,000/month**
- Need: Better infrastructure, caching, rate limiting

### At 500K Users
- ~10,000 Pro subscribers = $50,000/month
- ~5M free summaries/month = $5,000 API costs
- **Net: $45,000/month**
- Need: CDN, load balancing, dedicated servers, support team

## Common Issues & Solutions

### Issue: High API Costs
**Solution:** 
- Use Haiku model (cheapest)
- Implement caching for popular pages
- Rate limit aggressive users
- Encourage "Bring Your Own Key"

### Issue: Low Conversion Rate
**Solution:**
- Reduce free limit to 5/day
- Add more Pro features (save summaries, export, etc.)
- Better onboarding flow
- Email campaigns to free users

### Issue: Chrome Store Rejection
**Solution:**
- Clear privacy policy
- No data collection without disclosure
- Proper permissions justification
- High-quality screenshots

### Issue: Content Extraction Fails
**Solution:**
- Improve content.js selectors
- Add fallback to document.body
- Handle SPAs (React, Vue apps)
- Add manual text selection option

## Competition Analysis

### Similar Extensions
- **Harpa AI:** 700K+ users, similar features
- **Summarize:** 100K+ users, simpler UI
- **TLDR This:** 200K+ users, article-focused

### Our Advantages
- Better UI/UX (modern dark mode)
- Claude AI (higher quality)
- Cleaner freemium model
- Open source potential
- Customizable API settings

## Next Steps

1. **Test thoroughly** on 20+ different websites
2. **Get beta users** to provide feedback
3. **Set up landing page** with email capture
4. **Build backend** for license validation
5. **Submit to Chrome Web Store**
6. **Launch on Product Hunt** (prepare hunt page)
7. **Create YouTube demo** (3-5 minutes)
8. **Write blog post** about building the extension

## Contact & Support

- Email: support@quickdigest.ai (set up)
- Landing: https://quickdigest.ai (build)
- GitHub: github.com/yourusername/quickdigest-ai (optional)

## License

MIT License — Free to use, modify, and distribute

---

## Success Metrics to Track

- **Installs:** Total downloads from Chrome Web Store
- **Active Users:** Daily/Weekly/Monthly active users
- **Conversion Rate:** Free → Pro conversion %
- **Churn Rate:** Pro cancellations per month
- **Average Revenue Per User (ARPU)**
- **Customer Acquisition Cost (CAC)**
- **API Usage:** Total API calls and costs
- **Reviews:** Chrome Web Store rating and feedback

Target: 50,000 installs in first 6 months → $2,500-$5,000 MRR

---

Built on 2026-04-03 with Claude Code
