# datasourced website

https://datasourced.github.io: a static site with no build step, backend, cookies or outside requests (fonts are in `fonts/`).
It reads `gallery.json` and `datasets.json`, both public metadata.

- **Hosting:** GitHub Pages from the public repo `datasourced/datasourced.github.io`, which holds only this folder.
  The workflow in `.github/workflows/pages.yml` deploys every push to `main`.
- **Privacy page:** `privacy.html`. Google's login screen links to it. Update it when the publishing app gets a new
  permission, or the site gets analytics or a form.
- **Security:** a strict Content-Security-Policy (own files only, no inline scripts or styles); data is inserted with
  `textContent` only.
