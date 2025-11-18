# SecureMe Extension - Deployment & Testing Guide

## Part 1: Build the Extension

### Step 1: Install Dependencies
```bash
cd c:\Users\UN1GUY\Desktop\secureme\secureme-smart-security-privacy-assistant
npm install
```

**What it does:** Installs all required packages (React, TypeScript, Webpack, etc.)

**Expected output:** You should see:
```
added XXX packages
```

---

### Step 2: Build the Extension
```bash
npm run build
```

**What it does:** Compiles TypeScript, bundles code, and generates the `dist/` folder

**Expected output:**
```
asset popup.html 3.2 KiB [compared for emit] (name: popup)
asset popup.js XXX KiB [compared for emit] (name: popup)
asset options.html 2.8 KiB [compared for emit]
asset options.js XXX KiB [compared for emit]
asset background.js XX KiB [compared for emit]
asset content-scripts/password-strength.js XX KiB
asset content-scripts/ad-blocker.js X KiB
asset content-scripts/link-safety.js XX KiB
asset content-scripts/download-protector.js X KiB
asset content-scripts/downloader.js X KiB
asset manifest.json 2.5 KiB [compared for emit]
asset rules.json 1.2 KiB [compared for emit]
asset icons/icon16.svg X bytes
asset icons/icon48.svg X bytes
asset icons/icon128.svg X bytes
```

**Files created:**
- `dist/` folder with all compiled files
- `dist/manifest.json` (extension configuration)
- `dist/popup.html` & `dist/popup.js` (extension popup UI)
- `dist/options.html` & `dist/options.js` (settings page)
- `dist/background.js` (background service worker)
- `dist/content-scripts/` (all content scripts)
- `dist/icons/` (extension icons)

---

## Part 2: Load Extension in Chrome (Local Testing)

### Step 3: Open Chrome Extensions Page
1. Open **Google Chrome**
2. Click the **menu button** (three dots) → **More tools** → **Extensions**
3. Or directly navigate to: `chrome://extensions/`

---

### Step 4: Enable Developer Mode
1. Look for **"Developer mode"** toggle in the **top right** corner
2. Click to **enable** it (should turn blue)

---

### Step 5: Load Unpacked Extension
1. Click **"Load unpacked"** button (top left)
2. Navigate to: `c:\Users\UN1GUY\Desktop\secureme\secureme-smart-security-privacy-assistant\dist`
3. Click **"Select Folder"**

**Expected result:**
- Extension card appears showing:
  - ✅ "SecureMe – Smart Security & Privacy Assistant"
  - Version 1.0.0
  - Blue extension icon
  - Enabled toggle (blue)

---

### Step 6: Verify Extension Loaded Successfully
You should see:
- ✅ Extension ID displayed
- ✅ No errors in the details
- ✅ Blue toggle showing **Enabled**
- ✅ "Reload" button available

---

## Part 3: Test All Features

### Step 7: Test Popup Interface
1. Click the **SecureMe icon** in the Chrome toolbar (top right)
2. The popup should display with **5 tabs:**
   - Link Safety
   - Link Cleaner
   - Password
   - Adblock/Downloader
   - Settings

**✓ Popup Test Passed** if all tabs are visible and clickable

---

### Step 8: Test Link Safety Feature
1. In popup, go to **"Link Safety"** tab
2. The current URL should auto-populate
3. Click **"Check"** button
4. You should see:
   - Risk Score (0-1)
   - Classification (Safe/Suspicious/Risky)
   - Warnings list

**Test with different URLs:**
- `https://google.com` → Should show "Safe" (HTTPS, trusted domain)
- `http://example.com` → Should show "Suspicious" (No HTTPS)
- `https://xn--example.com` → Should show "Risky" (Punycode detected)

**✓ Link Safety Test Passed** if analysis works correctly

---

### Step 9: Test Password Generator
1. Go to **"Password"** tab
2. Adjust the **length slider** (try 16)
3. Toggle character type checkboxes
4. Click **"Generate Password"** button
5. Verify:
   - Password appears with correct length
   - Shows strength (Weak/Medium/Strong)
   - "Copy" button works
   - "Save to file" button downloads password.txt

**Test Passphrase:**
1. Scroll down in Password tab
2. Adjust word count slider
3. Choose separator
4. Click **"Generate Passphrase"**
5. Verify it generates readable phrases like: `apple-dog-happy-blue`

**✓ Password Generator Test Passed** if both work correctly

---

### Step 10: Test Link Cleaner
1. Go to **"Link Cleaner"** tab
2. Paste a URL with tracking parameters:
   ```
   https://example.com/page?utm_source=google&utm_campaign=sale&fbclid=123456
   ```
3. Click **"Clean"** button
4. Verify cleaned URL removes all tracking params:
   ```
   https://example.com/page
   ```
5. Click **"Copy"** button (should copy to clipboard)

**✓ Link Cleaner Test Passed** if tracking parameters are removed

---

### Step 11: Test Adblock Feature
1. Go to **"Adblock/Downloader"** tab
2. You should see **"Enable Adblock"** checkbox (checked by default)
3. Try toggling it on/off
4. Storage should persist the setting

**Test on an ad-heavy site:**
1. Visit a website with ads (e.g., news site)
2. Reload the page
3. Verify fewer ads appear (CSS selectors hiding them)

**✓ Adblock Test Passed** if toggle works and ads are hidden

---

### Step 12: Test Media Downloader
1. Go to **"Adblock/Downloader"** tab
2. Visit a page with videos/audio (e.g., YouTube, SoundCloud)
3. Click **"Scan for media"** button
4. Media items should appear in the list
5. Click on a media link to download

**✓ Media Downloader Test Passed** if media is detected

---

### Step 13: Test Settings Tab
1. Go to **"Settings"** tab
2. Verify all 8 feature toggles visible:
   - Link Safety Check
   - Password Generator
   - Ad Blocker
   - Download Protector
   - Link Cleaner
   - Site Security Badge
   - AI Analysis (disabled by default)
   - WHOIS Lookup (disabled by default)

3. Toggle each setting
4. Click **"Save Settings"** button
5. Verify "✓ Settings saved successfully" message appears

**✓ Settings Test Passed** if toggles work and save

---

### Step 14: Test Options Page
1. Right-click the SecureMe icon → **"Options"**
2. Or go to `chrome://extensions/` → SecureMe → Details → **"Extension options"**
3. Verify options page opens with:
   - Feature Control section (6 checkboxes)
   - API Configuration section (AI & WHOIS keys)
   - Save button

**✓ Options Page Test Passed** if page opens and loads

---

### Step 15: Test Site Security Badge
1. Keep the extension enabled
2. Visit different websites:
   - `https://google.com` → Badge should show **"OK"** (green)
   - `http://example.com` → Badge should show **"!"** (orange)
   - `https://xn--test.com` → Badge should show **"X"** (red)

3. The badge appears next to the address bar

**✓ Badge Test Passed** if icons change based on site safety

---

### Step 16: Test Download Protection
1. Find a downloadable file link
2. Right-click and try to download
3. If it's a suspicious type (.exe, .bat, etc.), should show alert:
   ```
   ⚠️ Download Protection Alert
   File: filename.exe
   Reason: Potentially dangerous file type
   Do you want to proceed anyway?
   ```

**✓ Download Protection Test Passed** if warning appears for suspicious files

---

### Step 17: Test Password Strength Meter (Content Script)
1. Visit any website with password input fields
2. Start typing in password fields
3. A strength indicator should appear above/below the field
4. Indicator shows: "Strength: Weak/Medium/Strong"

**✓ Password Strength Meter Test Passed** if indicator appears

---

## Part 4: Verify Console for Errors

### Step 18: Check for JavaScript Errors
1. Right-click the SecureMe icon → **"Inspect popup"**
2. Go to **Console** tab
3. Verify **NO red errors** appear
4. You may see warnings (that's OK)

**✓ No Errors Test Passed** if console is clean

---

### Step 19: Check Background Service Worker
1. Go to `chrome://extensions/`
2. Find SecureMe → Click **"Details"**
3. Scroll to **"Inspect views"**
4. Click on **"service_worker"**
5. In Console tab, verify NO critical errors

**✓ Service Worker Test Passed** if console is clean

---

## Part 5: Optional - Add API Keys

### Step 20: Add OpenAI API Key (Optional)
1. Get API key from https://platform.openai.com/api-keys
2. In Settings tab, check **"Enable AI Analysis"**
3. Paste your API key
4. Click **"Save Settings"**
5. Go to Link Safety → Click **"Run AI Analysis"** to test

**Note:** AI analysis requires paid OpenAI credits

---

### Step 21: Add WHOIS API Key (Optional)
1. Get API key from https://www.whoisxmlapi.com/
2. In Settings tab, check **"Enable WHOIS Lookup"**
3. Paste your API key
4. Click **"Save Settings"**
5. Go to Link Safety → Domain age should now show days

---

## Part 6: Prepare for Chrome Web Store

### Step 22: Create Extension Package
```bash
npm run pack
```

**What it creates:** `secureme.zip` file containing the dist/ folder

**Use this file to:**
- Upload to Chrome Web Store
- Share with others
- Backup

---

### Step 23: Prepare for Chrome Web Store Upload
1. Create a Google Developer account: https://chrome.google.com/webstore/devconsole
2. Pay the **$5 developer registration fee**
3. Verify your email

---

### Step 24: Upload to Chrome Web Store
1. Go to **Chrome Web Store Developer Dashboard**
2. Click **"Create new item"**
3. Upload `secureme.zip`
4. Fill in details:
   - **Name:** SecureMe – Smart Security & Privacy Assistant
   - **Description:** Comprehensive security and privacy protection browser extension
   - **Category:** Security
   - **Language:** English
   - **Detailed description:**
   ```
   SecureMe protects your online security and privacy with:
   
   ✓ Link Safety Analysis - Detect phishing and malicious URLs
   ✓ Password Generator - Create strong, memorable passwords
   ✓ Ad Blocker - Block ads and trackers
   ✓ Download Protection - Warn about dangerous files
   ✓ Link Cleaner - Remove tracking parameters
   ✓ Media Downloader - Download videos and audio
   ✓ Site Security Badge - Visual security indicators
   
   Optional Features:
   • AI-powered URL analysis (OpenAI)
   • Domain age verification (WHOIS)
   • Password strength meter on login forms
   ```

5. Upload screenshots:
   - Popup screenshot
   - Options page screenshot
   - Feature demonstration

6. Set **Visibility:** Public or Unlisted
7. Click **"Submit for review"**

---

### Step 25: Wait for Review
- Chrome Web Store will review your extension (typically 1-3 days)
- You'll receive email confirmation when approved or if changes needed
- Once approved, it's live at: `https://chrome.google.com/webstore/detail/secureme.../`

---

## Troubleshooting

### Extension Not Loading?
1. Check console for errors: Right-click icon → Inspect popup
2. Verify `dist/manifest.json` exists
3. Reload extension (click reload button)
4. Check file permissions

### Features Not Working?
1. Make sure extension is **Enabled** (blue toggle)
2. Reload the page you're testing on
3. Check popup console for errors
4. Try incognito mode (some features disabled in incognito)

### Build Fails?
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
npm run build
```

### API Features Not Working?
1. Verify API key is correct in Settings
2. Check API provider quota (OpenAI, WHOIS)
3. Ensure API is enabled in provider dashboard

---

## Checklist - Before Publishing

- [ ] npm install completed successfully
- [ ] npm run build completed without errors
- [ ] Extension loads in Chrome successfully
- [ ] All 5 popup tabs work
- [ ] Link Safety analysis works
- [ ] Password generator works
- [ ] Link cleaner works
- [ ] Adblock toggle works
- [ ] Settings save correctly
- [ ] Options page opens
- [ ] No console errors
- [ ] Badge displays on tabs
- [ ] Download protection works
- [ ] Password strength meter works
- [ ] No critical errors in service worker
- [ ] API keys work (if added)
- [ ] Screenshots prepared
- [ ] Description written
- [ ] Ready for Web Store submission

---

## Quick Reference - File Locations

| File/Folder | Purpose |
|---|---|
| `c:\Users\UN1GUY\Desktop\secureme\...` | Project root |
| `dist/` | Built extension (load this in Chrome) |
| `src/` | Source code |
| `src/popup/` | Popup UI components |
| `src/services/` | Core functionality |
| `src/content-scripts/` | Scripts that run on web pages |
| `src/background/background.ts` | Background service worker |
| `manifest.json` | Extension configuration |
| `package.json` | Project dependencies |

---

## Success! 🎉

Once all tests pass, you have a fully functional browser extension ready for:
- Personal use
- Chrome Web Store publication
- Team distribution
- Portfolio showcase
