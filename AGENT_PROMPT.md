# AGENT PROMPT: Printing Press with Instant Quote Calculator

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside the project folder `printing-press/`. Write every file **inside this same folder**. Do not create another project folder.

```
printing-press/
├── AGENT_PROMPT.md     # this file (leave it)
├── README.md           # how to customise this theme (brand, colours, data, WhatsApp)
├── index.html          # landing (hero, products, quote calculator, work, process, footer)
├── product.html        # print product details (reads ?id=...) with spec table
├── quote.html          # full quote builder → price breakdown → WhatsApp + order slip
├── policy.html         # privacy, terms, refund and delivery policy (tabs)
└── assets/
    ├── CREDITS.md      # source + licence of every online image/video used
    ├── css/style.css   # design tokens (CSS variables), motion, animations
    ├── img/            # fallback SVGs, logo, favicon
    └── js/
        ├── config.js   # brand, WhatsApp number, paper rates, wastage, storage keys (EDIT HERE ONLY)
        ├── catalog.js  # products, paper stocks, finishes, quantities, sample jobs (+ asset URLs)
        ├── store.js    # quote basket + saved client (shared store module)
        ├── app.js      # landing UI (calculator preview, filters, drawer)
        ├── product.js  # product page spec + quick quote
        └── quote.js    # full quote builder, price engine, WhatsApp, print slip
```

## Goal
A working **printing press** site: business cards, leaflets, posters, banners, stickers, ID cards, bill books and packaging boxes. The core feature is a **real price calculator** — paper, size, sides, colour, lamination, quantity and finishing combine into a transparent breakdown (material + printing + finishing + wastage + VAT) that updates live. The customer sends the exact spec and a TrxID on WhatsApp; the press confirms artwork and lead time manually. No backend.

## Quality bar: this is a premium, sellable theme
This site is sold as a **commercial website theme**, so it must look and feel like a top template on a premium marketplace, not a quick demo.
- **Own visual identity.** Follow the design direction below exactly. It must not look like a generic Tailwind starter (no default blue, no everything-centred layouts, no same-size card grids everywhere). Use asymmetric layouts, overlapping elements, bold type moments and generous whitespace.
- **Design tokens in one place.** Put colours, fonts, radius and shadows in `tailwind.config` (inline `<script>` before the Tailwind CDN loads its config) **and** as CSS variables in `style.css`, so a buyer can rebrand the whole theme by changing a few values.
- **Typography.** Maximum two font families. Fluid sizes with `clamp()`. Tight letter-spacing on large headings, comfortable line-height (1.6–1.7) on body text, max ~70 characters per line.
- **Spacing and depth.** 8px spacing rhythm, consistent radius, layered soft shadows, subtle borders. Sections breathe (96–128px vertical padding on desktop).
- **States.** Every interactive element has hover, `focus-visible`, active and disabled states. Design empty, error, loading and success states too.
- **Micro-interactions.** Where the site has a bag/basket: "fly to bag" animation + badge bump and an "Added ✓" button state. Everywhere: button press feedback, image fade-in on load, smooth drawer and accordion, animated toasts. Animate only `transform` and `opacity`, 150–600ms, custom easing (`cubic-bezier(.22,1,.36,1)`), parallax through `requestAnimationFrame`.
- **Mobile first.** Full-screen mobile menu with staggered links, sticky bottom action bar on detail pages, 44px minimum tap targets, no horizontal scroll at 360px.
- **Real content.** No lorem ipsum. Write realistic Bangladesh-context copy, names and prices (৳). Prices formatted with Bangladeshi grouping (`৳1,25,000`).
- **Consistency.** Header, footer, drawer, WhatsApp bubble and toasts look and behave identically on every page.
- **SEO and sharing.** Unique `<title>` and meta description per page, Open Graph tags, favicon (SVG), and JSON-LD structured data that fits the business.
- **Accessibility.** WCAG AA contrast, semantic landmarks, `alt` text, `aria-label` on icon buttons, keyboard navigation, focus trap in drawer and modals, `Esc` closes overlays, respect `prefers-reduced-motion`.
- **Performance.** No heavy libraries. Lazy-load images, set `width`/`height` to avoid layout shift, size CDN images through URL parameters.

## Dual theme: light and dark (required)
Every page ships with **both a light and a dark theme** of equal quality. Neither may look like an afterthought.
- The palette in the design direction defines this theme's **default** mood. Design the other theme as a true counterpart with the same identity (same accent hues, tuned for contrast). It must not be a simple colour inversion.
- Tailwind `darkMode: 'class'` on `<html>`. All colours come from CSS variables (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--border`, `--primary`, `--accent`, `--shadow` …) defined for `:root` and `.dark`, and mapped into `tailwind.config` colours, so components never hardcode a theme colour.
- **Theme toggle** in the navbar and mobile menu (sun/moon icon with a smooth rotate/morph animation). First visit follows `prefers-color-scheme`; the choice is saved in `localStorage` (`<prefix>.theme.v1`) and shared by all pages.
- **No flash:** a tiny inline script in `<head>` (before CSS paints) applies the saved/system theme class. Theme changes cross-fade colours in ~250ms (respect reduced motion).
- Check both themes for: AA contrast, glass/blur panels, shadows (softer glows in dark, real shadows in light), borders, 3D glare highlights, image overlays and gradients on photos, form fields, focus rings, SVG charts/maps/icons, toasts, drawer, WhatsApp bubble, footer, empty/success states and the logo (provide light and dark variants).
- Set `<meta name="theme-color">` for both schemes and update it on toggle. Print styles (`@media print`) always use the light theme.

## Tech rules (strict)
- Pure HTML, CSS, vanilla JavaScript. No frameworks, no build tools, no three.js.
- Tailwind CSS via CDN: `https://cdn.tailwindcss.com` (configure theme tokens with `tailwind.config`).
- Lucide icons via CDN, pinned: `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`. Call `lucide.createIcons()` after every dynamic render.
- Google Fonts: "Lora" or "Fraunces" for headings, "Inter" for body, "Hind Siliguri" for Bangla words.
- Opens by double-clicking `index.html`, no server needed (no `fetch` of local JSON; data lives in JS files).
- Fully responsive (test at 360px, 768px, 1024px, 1440px).


## Proven patterns to reuse (reference theme)
A reviewed theme in this kit already solves the shop mechanics well: `shopkhana/` in this repo (branch `main`: https://github.com/SyedAmirAli/templates/tree/main/shopkhana) (read `js/store.js`, `js/checkout.js` and the scripts at the bottom of `index.html` and `product.html`). **Learn the patterns, do not copy its look, copy or brand.**
- **One shared store module** (an IIFE exposing a small API on `window`, e.g. `window.Store = { add, setQty, remove, clear, entries, count, subtotal, toast, onChange }`) used by every page, so the bag, badges and drawer stay in sync.
- **Event delegation with data attributes** (`data-add`, `data-inc`, `data-dec`, `data-remove`, `data-wish`, `data-open-drawer`) on `document`, so dynamically rendered cards work without re-binding.
- **Safe storage:** versioned keys (`brand.cart.v1`), every `localStorage` read/write wrapped in `try/catch`, parsed data validated before use, unknown IDs dropped.
- **Escape every string** inserted with `innerHTML` through an `esc()` helper (names, notes, data fields).
- **Saved details:** a profile that pre-fills the form, plus up to 6 saved addresses/contacts shown as pick-cards ("Use this" / delete), de-duplicated by phone + address; a "save for next time, stays in this browser only" checkbox.
- **Forms:** 16px input text on mobile (prevents iOS zoom), correct `type`, `inputmode` and `autocomplete`, Bangladesh district `<select>`, inline errors in one error box that scrolls into view.
- **Overlays:** drawer/modal/menu share one scrim, lock body scroll only while any overlay is open, return focus to the trigger on close, `Esc` closes the top one.
- **Listing UX:** search with a removable query chip, live result count, filter reset, a designed "nothing found" state, "Show more" pagination, sort select.
- **Detail UX:** hover magnifier on desktop, full-screen image viewer with arrows/swipe, tabs, related items, a "recently viewed" strip from `localStorage`.
- **Engagement:** infinite trust/announcement marquee that pauses on hover, countdown timers, progress bars (e.g. "% claimed" / "% funded"), testimonial slider, reviews with "load more", newsletter/WhatsApp opt-in.


## Images and video assets (important)
- When the design needs photos, product shots, avatars, backgrounds or a hero video, **search the internet and use copyright-free assets loaded straight from their CDN**. Do not download them into the project.
- Allowed sources: **Unsplash** (`images.unsplash.com`), **Pexels** (`images.pexels.com`, `videos.pexels.com`), **Pixabay** (`cdn.pixabay.com`), **Mixkit** (free video). For avatars use Unsplash portraits or `i.pravatar.cc`.
- **Every asset must match its context.** Business cards show stacks on a desk, leaflets show a spread, banners show a street banner, stickers show die-cut vinyl, packaging shows mailer boxes, and the hero shows a press operator checking a printed sheet under a loupe. Keep a print-shop mood: ink blue, paper white, CMYK accent touches, crisp shadows.
- Open every URL once to confirm it loads and shows the right subject. Add size parameters (for example `?w=900&q=80&auto=format&fit=crop`) so pages load fast.
- No assets from Google Images, brand websites, watermarked stock, or anything that needs attribution you cannot give. No real brand logos.
- Every `<img>` needs `alt` text, `loading="lazy"` (except the hero), and an `onerror` fallback to a local SVG in `assets/img/`. Videos need a `poster` and `muted autoplay loop playsinline`.
- List every asset in `assets/CREDITS.md` (URL, source, what it shows, licence).

## Design direction: "Ink & Paper"
- Mood: craft meets precision. Paper white `#FAFAF8`, ink `#101828`, press blue `#1D4ED8` (primary), CMYK accents `#22C1E8 / #E6357A / #FFC61A / #121212` used sparingly as tiny registration marks, warm grey `#E5E7EB`.
- Sharp 10px radius, visible crop-mark decorations in section corners, tabular numerals for every price.
- **Hero signature:** a big quote-estimator card floating over a press photo, with live numbers ticking as the visitor changes quantity; a subtle paper-grain background.
- **Price engine UI:** a two-column builder (spec left, sticky breakdown right) where each row shows label, spec and ৳ amount; changing anything animates the total.
- Product cards show paper, min quantity and "from ৳" price per unit.

## Landing page sections (index.html)
1. Navbar: logo, links (Products, Quote, Work, Paper stocks, Process, Contact), **"Get a quote"**, theme toggle.
2. Hero with the live estimator card + press photo.
3. **Products** grid by category (Cards, Flyers, Posters, Banners, Stickers, ID cards, Bill books, Packaging).
4. **Quick quote** section: pick product, size, quantity → instant price, "Open full quote".
5. Paper stocks strip: Art card 300gsm, Matt 250gsm, Newsprint, Vinyl, Flex, Kraft — with swatch chips.
6. Portfolio: recent jobs with finish tags and a lightbox.
7. **Process**: artwork check → proof approval → print → finishing → QC → delivery (with lead times).
8. Why us: colour accuracy, free proof, same-day rush option, delivery, reprint policy.
9. FAQ accordion (bleed, CMYK vs RGB, file formats, minimums).
10. **Big footer**.

## Data (catalog.js)
```js
papers: [{ id, name, gsm, ratePerSqm, note }]
products: [{ id, name, category, sizes: [{ id, name, w, h, unit }], minQty, qtySteps: [],
             sides: [1, 2], colours: ["4/0", "4/4"], finishes: [{ id, name, ratePerUnit }],
             baseRatePerUnit, setupFee, leadDays, image }]
sampleJobs: [{ id, title, product, finish, image }]
faq: [{ q, a }]
```

## Config (config.js): the owner edits only this
```js
const CONFIG = {
  brand: { name: "YOUR PRESS", tagline: "Sharp print, honest price" },
  refPrefix: "PR",
  whatsappNumber: "8801817807594",
  currency: "৳",
  vatPercent: 7.5,
  wastagePercent: 5,          // added to material cost
  setupFeeDefault: 300,       // plate/setup
  rush: { percent: 25, hours: 24 },
  delivery: { insideDhaka: 120, outsideDhaka: 250, freeAbove: 5000 },
  storageKeys: { quote: "pr.quote.v1", client: "pr.client.v1", theme: "pr.theme.v1" }
};
```
Never hardcode these values anywhere else. Read them everywhere through `CONFIG`.

## Product page (product.html?id=...)
- Cover image, category, min quantity, lead time, paper options with swatch, size table, finish options, spec table.
- Quick quote form that computes a unit price and total using the same price engine as `quote.html`, then links to the full builder with the selection pre-filled.
- Tabs: Specs, Artwork guide (bleed 3mm, CMYK, 300dpi, fonts outlined), Finishing, FAQ.
- Related products and a "Send artwork on WhatsApp" CTA.

## Quote page (quote.html) — the core
- **Price engine** (a single function used by every page):
  `material = area(m²) × qty × paper.ratePerSqm × (1 + wastage%/100)`, `printing = qty × baseRatePerUnit × (sides factor)`,
  `finishing = Σ finish.ratePerUnit × qty`, `setup = product.setupFee || CONFIG.setupFeeDefault`,
  `subtotal = material + printing + finishing + setup`, `rush = subtotal × rush%`, `vat = (subtotal + rush) × vat%`,
  `total = subtotal + rush + vat`. Show every line, round to whole taka, and state the formula in a tooltip/notes block.
- Builder: product → size → paper → sides/colour → finish (multi-select) → quantity (stepper + presets) → rush toggle → artwork upload (optional, preview) → contact details (name, phone, area, address, note).
- Sticky summary on desktop, collapsible on mobile; total animates on change; "Copy quote" and **printable quotation** (`@media print`) with reference ID, full breakdown and validity date.
- WhatsApp message:
  ```
  🖨️ PRINT QUOTE REQUEST — Ref: PR-261114-K7Q2
  👤 Name: ... · 📞 ... · 📍 Mirpur
  📄 Product: Business cards · 3.5×2 in · Art card 300gsm
  🎨 Print: 4/4 · Lamination: Matt + Spot UV
  🔢 Quantity: 1,000 · ⚡ Rush: yes (24h)
  💰 Material: ৳... · Print: ৳... · Finishing: ৳... · Setup: ৳...
  🧾 Subtotal: ৳... · Rush: ৳... · VAT: ৳...
  💵 Total: ৳... · bKash · TrxID: ...
  📎 Artwork: attached
  Time: <date/time>
  ```
- Saved client details auto-fill next time; quote history (last 10) in `localStorage`.
## WhatsApp handoff and bubble
- Every order/booking opens `https://wa.me/<CONFIG.whatsappNumber>?text=<encodeURIComponent(message)>` in a new tab. Nothing is sent until the customer presses send in WhatsApp. The owner confirms and manages everything **manually** on WhatsApp (+8801817807594).
- Build the message with line breaks and emoji exactly in the format shown in this prompt, skip empty optional fields, and include each item's ID so the owner can identify it.
- Every submission gets a **reference ID** (prefix from config + date + 4 random characters, e.g. `GH-261114-K7Q2`) shown on the success screen and written at the top of the message. Keep the encoded message under ~1,800 characters (shorten long lists) so `wa.me` never breaks.
- Success screen: animated check, the reference ID, an **"Open WhatsApp again"** button (same link) and a "Continue" button. Save the last 20 submissions in `localStorage` as a simple local history.
- Next to the send button: a short line saying nothing is charged or published here, and links to the terms and privacy tabs of `policy.html`.
- **Floating WhatsApp bubble** on every page: fixed bottom-right, official WhatsApp green, soft pulse ring, tooltip ("Have a file ready to print?") on hover and once after 4s on first visit. Opens `wa.me/<number>?text=Assalamu%20alaikum%2C%20I%20need%20a%20printing%20quote`. It must never overlap back-to-top, toasts or the mobile sticky bar.

## Big footer
Dark, rich, multi-column footer (it is a selling point of the theme):
- Brand column: logo, short about text, social icons (Facebook, Instagram, YouTube, TikTok, WhatsApp).
- Products column, Press column, Help column (artwork guide, paper stocks, turnaround, reprint policy, FAQ).
- Contact column: WhatsApp +8801817807594 (click to chat), phone, email and address placeholders, opening hours.
- A "Artwork checklist" mini strip and a WhatsApp CTA ("Send your artwork on WhatsApp").
- Bottom bar: copyright with auto year, links to `policy.html` tabs, payment/service badges as styled text chips (no real brand logos), back-to-top button.

## policy.html and README.md
- `policy.html`: same header/footer, tabbed or sticky side-nav sections (Privacy, Terms, Refund/Return, Delivery or Booking policy) written for this business. Tabs are linkable with a hash (`policy.html#refund`).
- `README.md`: for theme buyers. Explain the file structure, how to change brand name, colours (tokens), fonts, WhatsApp number, charges, how to add or edit items in the data file, how to replace images, and how to deploy to any static host.

## Quality checklist (verify every item before finishing)
- [ ] All files are inside `printing-press/`; works by opening `index.html` directly; no console errors.
- [ ] Design follows the direction in this prompt and does not look like a generic template.
- [ ] Every image/video is a related, copyright-free CDN asset that loads; fallbacks work; `assets/CREDITS.md` complete.
- [ ] Lucide icons render everywhere, including dynamic content.
- [ ] 3D effects smooth on desktop; graceful fallback on touch devices and with reduced motion.
- [ ] Light and dark themes both polished; toggle saved across pages; no flash on load; system preference respected.
- [ ] One price engine drives the hero, product page and quote page — no duplicated math, identical results.
- [ ] Every breakdown line is visible with the formula explained; totals round consistently.
- [ ] Changing quantity or finish updates the total live without layout shift.
- [ ] Printable quotation and WhatsApp message carry the identical numbers.
- [ ] WhatsApp messages correctly encoded with every detail; bubble on all pages.
- [ ] Saved customer details persist and auto-fill; "clear saved details" works.
- [ ] Keyboard, focus states, aria-labels, contrast AA; meta, Open Graph, JSON-LD present.
- [ ] Layout checked at 360px, 768px, 1024px, 1440px; no horizontal scroll.
- [ ] README.md and policy.html complete; config and data files clean and commented.

## Output
Build in this order: `index.html` → `product.html` → `quote.html` → `policy.html` → `README.md`. Finish each page completely before starting the next. Write all files in full (no "add code here" placeholders, no TODOs). Finish with a short summary of the files and how to change: WhatsApp number, brand name, colours, paper rates, VAT/wastage/rush percentages, delivery fees and how to add products.
