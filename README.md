# NetConnect Technology Group Website

Modernized, mobile-responsive static website for **NetConnect Technology Group** (`www.netconnecttech.com`).

## Repository Structure

- **Branch `main`** — Modernized HTML5, Vanilla CSS3, and Vanilla ES6 JavaScript website (zero external JS/CSS frameworks).
- **Branch `legacy-2018`** — Exact untouched archive of the original source code copied from `https://www.netconnecttech.com` prior to modernization.

### Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About Us | `about.html` |
| Structured Cabling | `structured-cabling.html` |
| Network Architecture | `network-architecture.html` |
| IT Project Management | `project-management.html` |
| Implementation | `implementation.html` |
| Markets | `markets.html` |
| Contact | `contact.html` |

Legacy `/resources/*` paths are preserved via both Apache 301 rules (`.htaccess`) and static redirect stubs in `resources/`.

## Key Modernization Improvements

- **Pure CSS & Vector SVG Headers**: Replaced the old raster PNG banner images (`aboutus600.png`, `services600.png`, `markets600.png`, `contact600.png`, and image-based service buttons) with crisp real HTML typography over an infinite-resolution vector SVG backdrop (`assets/images/header-facets.svg`), eliminating blurriness at every viewport and Retina DPI.
- **True Mobile & Desktop Responsiveness**: Mobile-first CSS Grid/Flexbox layouts, accessible slide-down mobile navigation drawer, tap-to-call phone links (`1-866-56WIRED`), and zero horizontal overflow on phones or tablets.
- **Zero Legacy Bloat**: Removed jQuery 1.7.2 / 2.1.1, Bootstrap 3, `scrollIt`, `backgroundCycle`, FontAwesome 4.5, and IE8 shims in favor of lightweight, semantic HTML5 + Vanilla CSS/JS.
- **Pure Vector SVG Logos & Optimized Media**: Infinite-resolution SVG brand marks (`logo-nav-light.svg` and `logo-full-light.svg`) faithful to the official NetConnect identity, paired with progressive compressed photographs (~1.4 MB total across all 8 pages).

## Previewing Before Replacing Production

### Option 1: GitHub Pages (Shareable Live URL for Desktop & Mobile)
1. Open the repository on GitHub: **Settings → Pages**.
2. Under **Build and deployment → Source**, select **Deploy from a branch**.
3. Choose **Branch: `main`**, folder **`/ (root)`**, and click **Save**.
4. Within ~1–2 minutes, the live preview will be available at:
   `https://jsontm.github.io/netconnecttech/`

All internal links and assets use relative paths so the site works seamlessly both at `/netconnecttech/` (GitHub Pages) and at the root domain (`https://www.netconnecttech.com/`).

### Option 2: Run Locally
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## Production Cutover Notes (`www.netconnecttech.com`)

- **Contact Form (`resources/formProcess.php`)**: Server-side PHP source cannot be downloaded over HTTP, so the existing production `resources/formProcess.php` file on the Apache host should be retained when deploying the refreshed files (or replaced with a hosted form endpoint such as Formspree / Web3Forms if migrating to static hosting like Cloudflare Pages or Netlify). On static previews (`github.io` / `localhost`), the contact form automatically provides a pre-filled `mailto:info@netconnecttech.com` fallback.
- **Legacy URL Redirects**: `.htaccess` automatically 301-redirects old `/resources/*` URLs to the new clean URLs on Apache so existing search rankings and bookmarks stay intact.
