# Testing Guide for QuickDigest AI

## Pre-Launch Testing Checklist

### Installation Testing
- [ ] Extension loads without errors in Chrome
- [ ] Icons display correctly in toolbar
- [ ] No console errors on extension load
- [ ] Manifest validation passes
- [ ] All permissions work correctly

### UI/UX Testing
- [ ] Popup opens instantly
- [ ] Dark mode colors look professional
- [ ] All buttons are clickable and responsive
- [ ] Text is readable and properly sized
- [ ] Settings icon opens options page
- [ ] Usage counter displays correctly
- [ ] Loading spinner shows during processing
- [ ] Error messages are clear and helpful

### Core Functionality
- [ ] Summarize button triggers analysis
- [ ] Content extraction works on various sites
- [ ] API call completes successfully
- [ ] Summary displays in structured format
- [ ] TL;DR section populated
- [ ] Key Points shown as bullets
- [ ] Action Items extracted (or "None")
- [ ] "New Summary" button returns to initial view

### Content Extraction Testing

Test on these website types:

#### News Articles
- [ ] New York Times
- [ ] BBC News
- [ ] CNN
- [ ] TechCrunch
- [ ] The Verge

#### Blog Posts
- [ ] Medium articles
- [ ] Substack posts
- [ ] Personal blogs
- [ ] WordPress sites

#### Documentation
- [ ] GitHub README files
- [ ] API documentation
- [ ] Technical tutorials
- [ ] Wikipedia articles

#### E-commerce
- [ ] Amazon product pages
- [ ] Product review sites
- [ ] Long product descriptions

#### Social/Forums
- [ ] Reddit threads (may not work well)
- [ ] Hacker News
- [ ] Stack Overflow questions

### Usage Tracking
- [ ] Daily counter starts at 10/10
- [ ] Counter decrements after each use
- [ ] Counter shows warning at 3 remaining
- [ ] Counter shows error at 0 remaining
- [ ] Upgrade prompt shows when limit reached
- [ ] Counter resets at midnight
- [ ] Pro users see "Unlimited"

### Settings/Options Page
- [ ] Options page opens from settings icon
- [ ] API key input accepts valid keys
- [ ] Show/Hide password toggle works
- [ ] Model selection dropdown works
- [ ] Settings save successfully
- [ ] Settings persist after browser restart
- [ ] License key validation works
- [ ] Pro status updates correctly
- [ ] Usage stats display accurately
- [ ] Reset usage button works

### API Integration
- [ ] Valid API key authenticates
- [ ] Invalid API key shows error
- [ ] Rate limiting handled gracefully
- [ ] Network errors caught and displayed
- [ ] Response parsing works correctly
- [ ] Haiku model works
- [ ] Sonnet model works (if testing)
- [ ] Opus model works (if testing)

### Error Handling
- [ ] Chrome:// pages show appropriate message
- [ ] Pages without content handled
- [ ] Login-protected pages handled
- [ ] Network failures shown clearly
- [ ] API errors displayed with context
- [ ] Empty responses handled
- [ ] Invalid license keys rejected

### Performance
- [ ] Popup opens in <300ms
- [ ] Summarization completes in <10s
- [ ] No memory leaks after multiple uses
- [ ] CPU usage reasonable during processing
- [ ] Extension doesn't slow down browsing

### Cross-Browser Testing
- [ ] Chrome (primary)
- [ ] Edge (Chromium-based)
- [ ] Brave (Chromium-based)
- [ ] Opera (Chromium-based)

### Security Testing
- [ ] API key stored securely
- [ ] No API key leakage in console
- [ ] No sensitive data in localStorage
- [ ] HTTPS-only API calls
- [ ] No XSS vulnerabilities
- [ ] Content script properly sandboxed

## Test Cases

### Test Case 1: First Time User Flow
1. Install extension
2. Click icon (no API key set)
3. Try to summarize (should fail with clear message)
4. Open settings
5. Add API key
6. Save settings
7. Return to popup
8. Summarize a page
9. Verify success

**Expected:** Clear onboarding, helpful error messages, successful summary

### Test Case 2: Free User Hitting Limit
1. Set dailyUsage to 9 in storage
2. Use extension once (should work)
3. Counter shows 0/10
4. Try to use again
5. Upgrade prompt appears
6. Summarize button disabled

**Expected:** Clear limit messaging, upgrade CTA

### Test Case 3: Pro User Activation
1. Open settings
2. Enter valid license key: `QUICKDIGEST-TEST-1234-ABCD`
3. Click Activate
4. Pro badge shows
5. Usage counter shows "Unlimited"
6. Can use extension without limits

**Expected:** Smooth activation, immediate access

### Test Case 4: Complex Page Content
1. Navigate to long Wikipedia article
2. Click summarize
3. Wait for processing
4. Verify structured output
5. Check that summary is coherent

**Expected:** Good quality summary with all sections

### Test Case 5: API Key Rotation
1. Use extension with API key A
2. Change to API key B in settings
3. Use extension again
4. Verify new key is used

**Expected:** Seamless key switching

## Automated Testing (Future)

Set up automated tests with:
- Playwright for E2E testing
- Jest for unit tests
- Chrome Extension Testing Framework

## Bug Reporting Template

```
**Bug Title:** [Brief description]

**Severity:** Critical / High / Medium / Low

**Steps to Reproduce:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Environment:**
- Chrome Version: 
- OS: 
- Extension Version: 1.0.0

**Screenshots:**
[Attach if relevant]

**Console Errors:**
[Copy any errors from console]
```

## Performance Benchmarks

Target metrics:
- Popup load time: <300ms
- Summarization time: 3-8 seconds (depending on model)
- Memory usage: <50MB
- Storage usage: <1MB

## Pre-Submit Checklist (Chrome Web Store)

- [ ] All tests passing
- [ ] No console errors
- [ ] Screenshots prepared (1280x800)
- [ ] Store listing written
- [ ] Privacy policy created
- [ ] Terms of service created
- [ ] Support email set up
- [ ] Landing page live
- [ ] Payment system ready (for Pro)
- [ ] License validation working
- [ ] Version number updated
- [ ] Changelog written

## Known Issues / Limitations

Document any known issues:

1. **Single Page Apps (SPAs)** — Content may not load immediately
   - Workaround: Wait 2-3 seconds before summarizing
   
2. **Paywalled Content** — Cannot summarize content behind logins
   - Expected behavior
   
3. **Image-heavy pages** — May not extract much text
   - Expected behavior

4. **Very long pages** — Content truncated at 15,000 characters
   - To avoid API token limits

## Beta Testing

Before public launch, recruit 10-20 beta testers:

1. Share unpacked extension
2. Collect feedback via Google Form
3. Track issues in GitHub/GitLab
4. Iterate based on feedback
5. Fix critical bugs
6. Launch publicly

## Success Criteria

Extension is ready for launch when:
- All critical bugs fixed
- 90%+ of test cases passing
- Positive beta tester feedback
- Performance within targets
- Security review passed
- Store assets prepared

---

**Current Status:** Ready for local testing
**Next Step:** Install in Chrome and run through all test cases
