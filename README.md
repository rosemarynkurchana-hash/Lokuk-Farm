# Lokuk Farm — Website

Responsive **Tailwind CSS** front end (mobile-first, works on phones, tablets and desktops)
with a small **PHP** handler for the order/contact form. Runs on ordinary shared hosting —
the compiled CSS is already included, so Node is only needed if you want to change styles.

## Structure

```
lokuk-farm/
├── index.html               Single-page site (Tailwind utility classes)
├── src/input.css            Tailwind entry + small component classes (.btn, .field …)
├── tailwind.config.js       Brand colours (leaf, yolk, comb), fonts, animation
├── css/style.css            COMPILED CSS — this is what the site loads
├── js/script.js             Nav, product filter, FAQ, slider, form + WhatsApp fallback
├── php/contact-handler.php  Emails enquiries to athulon5@gmail.com
├── images/logo.svg          LK logo (egg badge, red comb, gold L, white K)
├── images/favicon.svg       Same mark, used as the browser-tab icon
└── package.json
```

## Run it

- **Just view it:** open `index.html` in a browser (form email needs PHP; see below).
- **With PHP locally:** `php -S localhost:8000` in this folder, then open http://localhost:8000
- **Edit styles:** `npm install`, then `npm run dev` (watch) or `npm run build` (minified).
  Change colours in `tailwind.config.js`; change classes directly in `index.html`.

## Deploy to shared hosting

1. Upload everything except `node_modules/` to `public_html/` (FTP or cPanel File Manager).
2. Keep the folder layout — the form posts to `php/contact-handler.php`.
3. If form emails don't arrive, set the `From:` address in `php/contact-handler.php`
   to one on your own domain (currently `no-reply@lokukfarm.com`), or switch to
   PHPMailer with your host's SMTP details. If the server can't send, the page
   automatically opens a pre-filled WhatsApp chat so no order is lost.
4. Phone/WhatsApp number (`254762273840`) appears in `index.html` and `js/script.js`.

## Still to swap before going live

- **Photos:** all images are `placehold.co` placeholders in `index.html` — replace the `src` values with files in `images/`.
- **Map:** replace the iframe `src` in `#map` with the farm's exact Google Maps embed link.
- **Prices, social links, Privacy/Terms pages:** placeholders for now.
