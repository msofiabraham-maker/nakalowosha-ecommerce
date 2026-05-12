# NAKALOWOSHA

A premium African digital commerce experience built with HTML, CSS, and vanilla JavaScript.

## Project Structure

- `index.html` — Home page with cinematic hero, smart catalog, search, filters, banners, testimonials, and WhatsApp CTA.
- `product.html` — Product details page with dynamic item preview, quantity controls, and related recommendations.
- `cart.html` — Cart page with quantity updates, remove items, and summary.
- `checkout.html` — Modern multi-step checkout wizard with payment selection and WhatsApp automation.
- `about.html` — Brand story page with premium positioning.
- `contact.html` — Contact page with messaging options and form.
- `admin.html` — Hidden admin dashboard that requires CTRL+SHIFT+A to open and password `Nakalowosha@2026` to unlock.

- `css/style.css` — Global luxury styling, glassmorphism, gradients, responsive layouts.
- `js/app.js` — Common site interactions, sticky navigation, loader, admin shortcut, and WhatsApp buttons.
- `js/products.js` — Product data store, search helpers, category classification, and cart persistence.
- `js/filters.js` — Homepage filtering and product rendering.
- `js/search.js` — Live search suggestions and query updates.
- `js/cart.js` — Cart page behavior and quantity management.
- `js/checkout.js` — Checkout wizard flow and WhatsApp order automation.
- `js/admin.js` — Admin login, product upload form, image preview, and localStorage storage.
- `js/whatsapp.js` — WhatsApp deep-link helper.

- `data/products.json` — Product sample dataset for the catalog.

## Admin / Product Upload

1. Open any page and press `CTRL + SHIFT + A`.
2. Enter password: `Nakalowosha@2026`.
3. Upload product image, add details, and publish.
4. Uploaded products appear instantly on the homepage catalog.

## Notes

- Cart and uploaded products are saved in `localStorage`.
- Promotion percentages are visual-only and do not affect product price calculations.
- The site is designed for deployment on static hosts like Cloudflare Pages.

## WhatsApp Number

- `+265999291362`

## Browser Setup

For best local development, run a simple static server such as VS Code Live Server or Python's built-in HTTP server.
