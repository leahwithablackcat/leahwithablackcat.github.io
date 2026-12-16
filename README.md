# leahduff.net

Leah Wilson-Duff's portfolio site. Plain HTML, CSS and a little JavaScript, served by GitHub Pages from `main`. There's no build step, and **pushing to `main` publishes the site**.

- `index.html`, `style.css`, `script.js`: the whole site.
- `images/`: the portrait photo and the pixel-art portrait (WebP).
- `resume.pdf`: the designed resume, built in the private `job-search` repo (`resume/build.py`) and copied here.
- `CNAME`: tells GitHub Pages the site lives at leahduff.net.

## Domain

DNS is at Squarespace Domains. The apex has four A records (`@` to 185.199.108.153, .109, .110 and .111) and `www` is a CNAME to `leahwithablackcat.github.io`. The MX and SPF records belong to Mailgun; leave them alone.

Order matters when changing the domain: get DNS right first, then set the `CNAME` file, then turn on Enforce HTTPS once GitHub has issued the certificate.
