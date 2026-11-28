# Frontend aesthetics

Ocean-calm, friendly and clean. One confident blue on white, generous whitespace,
outlined cards. The site tells a personal story ("Born in the mountains, living at
the ocean"), so imagery (portraits, waves, hand-drawn project icons) carries the
mood and the UI stays quiet around it.

## Stack
- Static site: plain HTML5, CSS3 and vanilla JavaScript. No build step, no framework.
- Bootstrap 5.3.3 from jsDelivr (CSS + bundle JS) for grid, navbar, collapse and spacing utilities.
- All custom styles live in `style.css`. Page-specific extras (e.g. `copyright.html`) may use a small `<style>` block but must reuse the same CSS variables.
- Hosted on GitHub Pages (`CNAME`, `.nojekyll`). Keep paths relative.

## Typography
- One family only: **Poppins** (Google Fonts, weights 300–700). Fallback: `sans-serif`.
- Do not introduce a second typeface.
- Headings (`h1`–`h3`): weight 700, always in `--primary-color`.
- `h4` (card titles): weight 600, `--primary-color`.
- Body, nav links and buttons: weight 500 for UI, 400 for running text.
- Type scale (rem): `h1` 3.375 · `h2` 2.688 · `h3` 2.25 · `h4` 1.75 · `p` / nav / buttons 1.25 · lead 1.1.
- Hero `h1` uses `line-height: 1.2` and a manual `<br>` to break the tagline into two lines.
- Dates are italic and prefixed with a bullet: `• October 2024` (class `.date`).

## Color & theme
- One dominant color, used for everything that matters: headings, borders, icons, buttons.
- All colors live as CSS variables in `:root` in `style.css`:

| Token | Value | Use |
|---|---|---|
| `--primary-color` | `#2167CE` | Headings, borders, buttons, active nav, all SVG icons |
| `--secondary-color` | `#D9F0FF` | Soft hover fill (contact buttons) |
| `--text-color` | `#000000` | Body text |
| `--bg-color` | `#ffffff` | Page and card backgrounds |
| (illustration) | `#A3BEF5` | Light blue in project illustrations only |

- Shadows are tinted with the primary blue, never grey: `0 4px 15px rgba(33, 103, 206, 0.15)`.
- Icons (Instagram, LinkedIn, Mail, GitHub, Education, logo) are SVGs filled with `#2167CE`. New icons must match.
- Light theme only. No gradients, no dark mode, no extra accent hues.

## Shape & borders
- `--border-radius: 12px` for cards, buttons, navbar frame and images (`.rounded-custom`).
- Pill radius (`2rem` / `1.5rem`) is reserved for the language dropdown.
- Larger photos may use `20px` radius plus `shadow-lg`.
- Outlines over fills: `1px solid var(--primary-color)` on cards and navbar, `2px` on buttons.

## Backgrounds & imagery
- Backgrounds stay plain white. Atmosphere comes from faded photos layered behind content:
  - Hero: `laptop.webp` at `opacity: 0.25`, offset `translate(20%, -20%)`, behind the portrait (`z-index: -1`).
  - Footer: `waves.webp` full-bleed, `object-fit: cover`, `opacity: 0.2`.
- Images are `.webp` (photos) or `.svg` (icons, logos, project illustrations). Always set `alt`.
- Ocean is the theme: waves, surf, beach. New visuals should fit that world.

## Layout
- Bootstrap `.container` and 12-column grid. Mobile first: center-aligned on small screens, left-aligned from `md`/`lg` up.
- Sections: `<section id="…" class="py-5">` with a centered `h2` + intro `p` (max-width 700px) and `mb-5`.
- Project cards stack vertically with `gap-60` (3.75rem) and alternate image side using `flex-row-reverse` on every second card (image `col-md-4`, text `col-md-8`).
- Card content uses `.content-gap-30` (1.875rem vertical gap; centered on mobile, left from `md`).
- Navbar: sticky, framed inside a white rounded box with a blue 1px border; logo left, links centered, CTA + language switch right.

## Components
- **`.btn`** – outlined: white fill, 2px blue border, black text. Hover: solid blue, white text.
- **`.btn-link`** – solid: blue fill, white text, trailing `link.svg` icon via `::after`. Hover inverts to white with blue text. Use for all external "Discover …" links.
- **`.btn-outline-primary.btn-custom`** – full-width contact rows with a 24px icon. Hover: `--secondary-color` fill.
- **`.project-card`** – white, 1px blue border, blue-tinted shadow, `padding: 3.75rem`, 12px radius. Used for projects and volunteering.
- **`.lang-dropdown`** – blue pill toggle with rotating chevron; menu slides down (`translateY(-10px)` → `0`) with white pill options. Languages: EN, FR, DE.
- Reuse these classes. Do not create new button or card variants without a reason.

## Motion
- CSS transitions only: `all 0.3s ease` on buttons, links and the dropdown; `0.2s` for small background changes.
- Motion is limited to hover color swaps, the chevron rotating 180° and the dropdown fade/slide.
- No page-load animations, parallax or scroll effects. Keep it calm.

## Content & i18n
- Every visible string has a `data-i18n="key"` attribute; translations for `en`, `fr`, `de` live in the `translations` object in `script.js`. Add new keys in all three languages.
- Tone: personal, first person, short and warm ("Discover …", "Chat with me on Instagram").

## Code rules
- Use CSS variables, never hard-coded hex values in new CSS.
- Prefer Bootstrap utilities for spacing and alignment; custom classes for brand styling.
- Avoid new inline `style="…"` attributes; move existing ones (hero laptop, footer waves, contact portrait, logo sizes) into `style.css` when touching them.
- Keep semantic HTML (`nav`, `main`, `section`, `footer`) and accessible labels on icon-only links.
