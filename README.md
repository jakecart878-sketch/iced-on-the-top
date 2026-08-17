# Iced on The Top

**Custom treats, iced to perfection.**

Iced on The Top is a custom bakery specializing in handmade cookies, brownies, blondies, and assorted treats — all made to order for gifts, celebrations, events, and everyday indulgence. Every treat is baked fresh, fully customizable, and finished with care.

This repository contains the landing page website project and all supporting documentation for the bakery.

---

## Documentation

| File | Description |
|------|-------------|
| [docs/BRAND.md](docs/BRAND.md) | Brand identity, tone of voice, and messaging guidelines |
| [docs/CONTENT.md](docs/CONTENT.md) | Website copy — single source of truth for all page text |
| [docs/PRODUCTS.md](docs/PRODUCTS.md) | Product catalog with descriptions, options, and pricing placeholders |
| [docs/SITEMAP.md](docs/SITEMAP.md) | Landing page structure, sections, and anchor IDs |
| [docs/FAQ.md](docs/FAQ.md) | Customer-facing frequently asked questions |

---

## Planned Site Sections

The landing page follows a single-page layout. See [docs/SITEMAP.md](docs/SITEMAP.md) for the full structure:

1. Hero
2. Featured products
3. Custom order process
4. About the baker
5. Gallery
6. Testimonials
7. FAQ
8. Contact / order form

---

## Getting Started

This is a static HTML/CSS/JS site — no build step required.

### View locally

From the project folder, start a local server:

```bash
# Option 1 — Python (built in on macOS)
python3 -m http.server 8080

# Option 2 — npx (if Node.js is installed)
npx serve . -p 8080
```

Then open **http://localhost:8080** in your browser.

### Project structure

```
├── index.html          # Landing page
├── css/styles.css      # Styles (brand colors & layout)
├── js/main.js          # Mobile nav, form handling
├── docs/               # Brand, content, products, FAQ, sitemap
└── README.md
```

### Making changes

- **Copy & content:** Edit [docs/CONTENT.md](docs/CONTENT.md), then update `index.html` to match
- **Products & pricing:** [docs/PRODUCTS.md](docs/PRODUCTS.md)
- **Styling:** [css/styles.css](css/styles.css) — colors defined in `:root` at the top
- **Placeholders:** Search for `[EMAIL]`, `[PHONE]`, `[CITY]`, `[PRICE]`, `[SOCIAL]` across all files

---

## Customization Checklist

Before launching the website, replace the following placeholders across all docs and the live site:

- [ ] `[EMAIL]` — business email address
- [ ] `[PHONE]` — contact phone number
- [ ] `[CITY]` — city or service area
- [ ] `[PRICE]` — final product pricing
- [ ] `[SOCIAL]` — Instagram, Facebook, or other social links
- [ ] Product photos and gallery images
- [ ] Baker photo and about story details
- [ ] Real customer testimonials (replace placeholders)

---

## License

All content, branding, and recipes are proprietary to Iced on The Top. © 2026 Iced on The Top. All rights reserved.
