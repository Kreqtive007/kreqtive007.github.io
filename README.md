# Kreqtive portfolio

Static portfolio site: plain HTML, CSS and JavaScript. No build step, no server code, no database, no forms.

```
index.html        page content (text, prices, links)
css/styles.css    all styling (colors are at the top)
js/main.js        animations, gallery filters, counters
images/           artwork (WebP) + og-image.jpg for social sharing
favicon.svg  404.html  robots.txt  sitemap.xml  .htaccess  .nojekyll
```

## Preview locally
Open the folder in VS Code, install "Live Server", right-click `index.html` > Open with Live Server.

## Before you launch (checklist)
1. `index.html`: replace every `YOUR-DOMAIN.com` (canonical and og:image). Also in `robots.txt` and `sitemap.xml`.
2. Prices: search for `$XX` and `Starting at`.
3. Contact links: check the email, Discord and social links in the contact section.
4. Re-read the FAQ, revisions, turnaround and usage notes.
5. Counters: edit the `vals` line marked EDIT in `js/main.js` (fixed numbers, they do not grow on their own).
6. Gallery: replace images in `images/` and the tiles in the Selected work section.

## Ship to GitHub
```
git init
git add .
git commit -m "Kreqtive portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## Host on your server
Upload the **contents** of this folder (not the folder itself) to the web root (often `public_html`) so `index.html` sits at the top. Then point your domain at the server in your registrar's DNS settings and enable HTTPS in your host panel.

## Privacy
No forms, accounts, checkout, cookies or analytics. If you add analytics later, make them anonymous and update the privacy note in the footer.
