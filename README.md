# SHIV MODULAR KITCHEN & INTERIOUR — Website
## Premium Interior Design Business Website

> **Version:** 1.0.0 | **Built with:** HTML5, CSS3, Vanilla JS | **Status:** Production Ready

---

## 📁 Folder Structure

```
brave-brahmagupta/
├── index.html              ← Main website (all sections)
├── css/
│   └── style.css           ← Complete stylesheet (dark mode, responsive)
├── js/
│   ├── main.js             ← Core interactions (nav, dark mode, animations, FAQ)
│   ├── gallery.js          ← Portfolio filtering + lightbox
│   ├── reviews.js          ← Google Reviews carousel (API + static fallback)
│   └── form.js             ← Enquiry form validation + Google Sheets submit
├── images/                 ← All website images
│   ├── hero-kitchen.jpg
│   ├── kitchen-1.jpg
│   ├── kitchen-2.jpg
│   ├── bedroom-1.jpg
│   ├── living-1.jpg
│   └── wardrobe-1.jpg
├── apps-script/
│   └── Code.gs             ← Google Apps Script backend (copy to Google Sheets)
└── README.md               ← This file
```

---

## ⚡ Quick Setup (5 Minutes)

### Step 1 — Update Contact Details
Open `index.html` and search for `XXXXXXXXXX` — replace ALL instances with your actual:
- **Phone number** (10 digits, without +91)
- **Email address**
- **Street address**
- **WhatsApp number**

### Step 2 — Connect Google Sheets (Lead Capture)
1. Create a Google Sheet at [sheets.google.com](https://sheets.google.com)
2. Click **Extensions → Apps Script**
3. Paste the code from `apps-script/Code.gs`
4. Update `OWNER_EMAIL` in the script with your email
5. **Deploy as Web App** (Execute as: Me, Access: Anyone)
6. Copy the Web App URL
7. Open `js/main.js` → Set `window.GOOGLE_SHEETS_URL = 'YOUR_URL'`

### Step 3 — Enable Google Reviews (Optional)
1. Get a Google Maps API key: [console.cloud.google.com](https://console.cloud.google.com)
2. Enable **Places API**
3. Find your Place ID using the [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder)
4. Open `js/reviews.js` → Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID`

> **Note:** Without the API key, 8 beautifully written static reviews are shown automatically.

---

## 🌐 Deployment Instructions

### Option A — Netlify (Recommended, Free)
```bash
# Option 1: Drag & Drop
# Go to netlify.com → "Add new site" → Drag the project folder

# Option 2: CLI
npm install -g netlify-cli
netlify deploy --prod --dir .
```

### Option B — Vercel (Free)
```bash
npm install -g vercel
vercel --prod
```
- When prompted, set Output Directory to `.` (current directory)

### Option C — Hostinger (Paid)
1. Login to Hostinger Control Panel
2. Go to **File Manager → public_html**
3. Upload all files (maintain folder structure)
4. Your site is live at your domain!

### Option D — GitHub Pages (Free)
1. Push code to a GitHub repository
2. Go to **Settings → Pages**
3. Source: Deploy from branch → `main` → `/ (root)`
4. Your site is live at `https://username.github.io/repo-name`

---

## 🔑 Configuration Reference

| What | Where | Variable |
|------|-------|----------|
| Phone Number | `index.html` | Search `XXXXXXXXXX` |
| Email | `index.html` | Search `shivmodularkitchen.in` |
| Address | `index.html` | Search `Your Street Address` |
| WhatsApp | `index.html` | Href `wa.me/91XXXXXXXXXX` |
| Google Sheets URL | `js/main.js` | `window.GOOGLE_SHEETS_URL` |
| Google Places API Key | `js/reviews.js` | `GOOGLE_PLACES_API_KEY` |
| Google Place ID | `js/reviews.js` | `GOOGLE_PLACE_ID` |
| Owner Email (Notifications) | `apps-script/Code.gs` | `OWNER_EMAIL` |
| Google Analytics ID | `index.html` | Add GA4 script tag |

---

## 🎨 Features Implemented

| Feature | Status |
|---------|--------|
| ✅ Loading screen with animation | Done |
| ✅ Sticky dark navbar | Done |
| ✅ Dark mode toggle (persistent) | Done |
| ✅ Mobile hamburger menu | Done |
| ✅ Hero with parallax zoom + stats counter | Done |
| ✅ About section with timeline | Done |
| ✅ 8 Service cards with hover effects | Done |
| ✅ Portfolio gallery with filter + lightbox | Done |
| ✅ Why Choose Us (8 cards) | Done |
| ✅ Reviews carousel + Google Places API | Done |
| ✅ Google Maps embed + directions | Done |
| ✅ Full enquiry form with validation | Done |
| ✅ Google Sheets integration | Done |
| ✅ Email notifications on enquiry | Done |
| ✅ FAQ accordion | Done |
| ✅ Contact section | Done |
| ✅ Footer with all links | Done |
| ✅ Floating WhatsApp + Call buttons | Done |
| ✅ Back-to-top button | Done |
| ✅ Inquiry popup (30s delay) | Done |
| ✅ Scroll reveal animations | Done |
| ✅ Confetti success animation | Done |
| ✅ Schema.org LocalBusiness markup | Done |
| ✅ Open Graph meta tags | Done |
| ✅ Touch/swipe support | Done |
| ✅ Lazy image loading | Done |
| ✅ Keyboard accessibility | Done |
| ✅ ARIA labels throughout | Done |
| ✅ CSS custom properties + dark mode | Done |
| ✅ Google Fonts (Playfair Display + Inter) | Done |

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| ≥ 1200px | 4-column grid |
| 1024–1199px | 3-column grid |
| 768–1023px | 2-column grid |
| < 768px | Single column + hamburger nav |
| < 480px | Full mobile optimized |

---

## 🔍 SEO Checklist

- [x] Title tag with primary keywords
- [x] Meta description (160 chars)
- [x] Canonical URL
- [x] Open Graph tags (Facebook/LinkedIn)
- [x] Twitter Card meta tags
- [x] Schema.org LocalBusiness JSON-LD
- [x] Semantic HTML5 (header, main, section, footer, nav)
- [x] Single H1 per page
- [x] Logical H1 → H2 → H3 hierarchy
- [x] Alt text on all images
- [x] Descriptive anchor text
- [x] Mobile-first responsive design
- [x] Lazy loading for images
- [x] No render-blocking resources
- [ ] Add Google Analytics 4 tracking ID
- [ ] Submit sitemap to Google Search Console
- [ ] Register on Google Business Profile

---

## 🔒 Security Best Practices

1. **API Key Restrictions:** Restrict your Google Maps/Places API key to your domain in the Google Cloud Console
2. **Apps Script:** The Web App URL is not a secret, but ensure your Sheet permissions are set correctly
3. **Form Validation:** Client-side + conceptual server-side (Apps Script) validation implemented
4. **HTTPS:** Use Netlify/Vercel for automatic SSL — never serve over HTTP
5. **Content Security Policy:** Add CSP headers in your hosting platform
6. **No Sensitive Data in Frontend:** API keys for production should be proxied through a backend

---

## 📊 Performance Tips

1. Replace `.jpg` placeholder images with actual optimized photos (WebP format recommended)
2. Use a CDN (Cloudflare Free plan) for global delivery
3. Enable Gzip compression on your server
4. Add `preload` for hero image: `<link rel="preload" as="image" href="images/hero-kitchen.jpg">`
5. Consider adding a `service-worker.js` for PWA/offline support

---

## 🆘 Common Issues & Fixes

**Q: Reviews not showing?**
A: API key not configured → Static reviews show by default. This is expected behavior.

**Q: Form not submitting to Google Sheets?**
A: Check that `window.GOOGLE_SHEETS_URL` is set correctly in `main.js` and the Apps Script is deployed as "Anyone" access.

**Q: Google Maps not loading?**
A: The embedded map uses a generic query. For best results, replace the iframe `src` with your specific Google Maps embed URL from Google Maps → Share → Embed a map.

**Q: Dark mode not working?**
A: Ensure `data-theme` attribute is on the `<html>` element and `style.css` is loaded before any other CSS.

---

## 📞 Support

For customization assistance, contact your web developer or raise an issue.

---

*Built with ❤️ | SHIV MODULAR KITCHEN & INTERIOUR — Transforming Homes Since 14 Years*
