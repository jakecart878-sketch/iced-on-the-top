# Sitemap — Iced on The Top

Single-page landing layout. Each section maps to an anchor ID for in-page navigation.

See also: [CONTENT.md](CONTENT.md) for section copy | [PRODUCTS.md](PRODUCTS.md) for product details | [FAQ.md](FAQ.md) for FAQ content

---

## Page Structure

```mermaid
flowchart TD
    nav[Navigation Bar]
    hero[Hero]
    products[Featured Products]
    custom[Custom Orders]
    about[About]
    gallery[Gallery]
    testimonials[Testimonials]
    faq[FAQ]
    contact[Contact / Order Form]
    footer[Footer]

    nav --> hero
    hero --> products
    products --> custom
    custom --> about
    about --> gallery
    gallery --> testimonials
    testimonials --> faq
    faq --> contact
    contact --> footer
```

---

## Sections

### 1. Navigation Bar

| Element | Details |
|---------|---------|
| **Anchor ID** | *(fixed/sticky — no anchor)* |
| **Content** | Logo/wordmark, nav links, "Order Now" CTA button |
| **Nav links** | `#products` · `#custom-orders` · `#about` · `#gallery` · `#faq` · `#contact` |
| **Copy source** | [CONTENT.md — Navigation](CONTENT.md#navigation) |

---

### 2. Hero

| Element | Details |
|---------|---------|
| **Anchor ID** | `#hero` |
| **Content** | Headline, subheadline, primary CTA, secondary CTA, hero image |
| **Copy source** | [CONTENT.md — Hero](CONTENT.md#hero) |
| **Visual notes** | Full-width background or side-by-side layout; hero image of decorated cookies or gift box |

---

### 3. Featured Products

| Element | Details |
|---------|---------|
| **Anchor ID** | `#products` |
| **Content** | Section heading, intro copy, 3–4 product cards with image, name, short description, and link |
| **Suggested cards** | Classic Cookies · Decorated Sugar Cookies · Fudgy Brownies · Gift Boxes |
| **Copy source** | [CONTENT.md — Products Teaser](CONTENT.md#products-teaser) + [PRODUCTS.md](PRODUCTS.md) |
| **Visual notes** | Grid or carousel layout; each card links to full product details or scrolls to contact |

---

### 4. Custom Orders

| Element | Details |
|---------|---------|
| **Anchor ID** | `#custom-orders` |
| **Content** | Section heading, intro copy, 3-step process (Choose → Customize → Pick Up/Deliver), CTA |
| **Copy source** | [CONTENT.md — Custom Orders](CONTENT.md#custom-orders) |
| **Visual notes** | Horizontal step cards or vertical timeline; icons for each step |

---

### 5. About

| Element | Details |
|---------|---------|
| **Anchor ID** | `#about` |
| **Content** | Section heading, baker story, quality promise, optional baker photo, CTA |
| **Copy source** | [CONTENT.md — About](CONTENT.md#about) |
| **Visual notes** | Two-column layout — text left, photo right (or stacked on mobile) |

---

### 6. Gallery

| Element | Details |
|---------|---------|
| **Anchor ID** | `#gallery` |
| **Content** | Section heading, intro copy, photo grid (6–12 images) |
| **Copy source** | [CONTENT.md — Gallery](CONTENT.md#gallery) |
| **Visual notes** | Masonry or uniform grid; lightbox on click. Replace placeholders with real product photos before launch |

---

### 7. Testimonials

| Element | Details |
|---------|---------|
| **Anchor ID** | `#testimonials` |
| **Content** | Section heading, 3 customer quotes with names and context |
| **Copy source** | [CONTENT.md — Testimonials](CONTENT.md#testimonials) |
| **Visual notes** | Card layout or simple quote blocks; optional star rating icons |

---

### 8. FAQ

| Element | Details |
|---------|---------|
| **Anchor ID** | `#faq` |
| **Content** | Section heading, accordion or expandable list of 10–12 Q&A pairs |
| **Copy source** | [FAQ.md](FAQ.md) |
| **Visual notes** | Accordion UI recommended for scannability |

---

### 9. Contact / Order Form

| Element | Details |
|---------|---------|
| **Anchor ID** | `#contact` |
| **Content** | Section heading, intro copy, inquiry form, direct contact info |
| **Copy source** | [CONTENT.md — Contact](CONTENT.md#contact--order-form) |
| **Form fields** | Name, email, phone, event date, order description, dietary notes, referral source |
| **Visual notes** | Form left, contact details right; or stacked on mobile |

---

### 10. Footer

| Element | Details |
|---------|---------|
| **Anchor ID** | *(none — bottom of page)* |
| **Content** | Tagline, nav links, social icons, copyright |
| **Copy source** | [CONTENT.md — Footer](CONTENT.md#footer) |

---

## Anchor ID Reference

| ID | Section |
|----|---------|
| `#hero` | Hero |
| `#products` | Featured Products |
| `#custom-orders` | Custom Orders |
| `#about` | About |
| `#gallery` | Gallery |
| `#testimonials` | Testimonials |
| `#faq` | FAQ |
| `#contact` | Contact / Order Form |

Use these IDs in navigation links, CTA buttons, and cross-references within the page.

---

## Mobile Considerations

- Sticky nav with hamburger menu on small screens
- Single-column layout for all sections below tablet breakpoint
- Hero image stacks below headline on mobile
- Product cards stack vertically
- Form fields full-width
- Gallery grid reduces to 2 columns on mobile

---

## Future Pages (Optional)

If the site grows beyond a single landing page, consider adding:

- `/menu` — full product catalog (from PRODUCTS.md)
- `/order` — dedicated order form with pricing calculator
- `/blog` — seasonal recipes, behind-the-scenes, customer spotlights

For launch, the single-page layout above covers all essential content.
