# G&S Construction website

Static site for **gandsconstructionwi.com**, hosted on GitHub Pages.

## Files
| File | What it is |
|---|---|
| `index.html` | The page |
| `styles.css` | All styling (colors are at the top under `:root`) |
| `script.js` | Gallery filter + estimate form. **Set `FORM_ENDPOINT` here.** |
| `assets/` | Photos and favicon |
| `CNAME` | Tells GitHub Pages the custom domain. Don't delete. |
| `.nojekyll` | Tells GitHub to serve files as-is |
| `form-backend/apps-script.gs` | Optional Google Apps Script for the form (Sheet + email) |

## Publish
1. Upload everything in this folder to the root of the repo (`main` branch).
2. Repo **Settings → Pages** → Source: **Deploy from a branch** → `main` / `/ (root)` → Save.
3. Under **Custom domain**, enter `gandsconstructionwi.com` → Save.
4. At your domain registrar, add DNS records:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `<your-github-username>.github.io`
   - Remove any registrar "parking" A record for `@`.
5. Wait for DNS (can take up to 24 hours), then tick **Enforce HTTPS** in Settings → Pages.
6. Recommended: verify the domain under your GitHub account **Settings → Pages** (adds a TXT record) to prevent takeovers.

## Hook up the form
Deploy `form-backend/apps-script.gs` (instructions at the top of that file) or any webhook, then paste the URL into `FORM_ENDPOINT` in `script.js`. Until then, the form asks visitors to call.

## Still to fill in
Search `index.html` for `[` to find: towns/counties served, license #, Gerry's quote, customer reviews, project names. Replace the stock photos in `assets/` with Gerry's own work (keep the same file names, or update the `src` paths).
