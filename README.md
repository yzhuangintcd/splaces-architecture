# SPLACES Architecture Studio

SPLACES is a portfolio and contact website for an architecture studio founded by Elton R.E Subin and Janani Sudhakar. It presents the studio's design philosophy, its founders, selected projects, and a contact form for starting new enquiries over WhatsApp or email.

## Framework and Tools

This repo uses:

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Motion](https://motion.dev/) for the logo intro, custom cursor and scroll reveals
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- [Lucide React](https://lucide.dev/) for interface icons

The application is written in JavaScript and uses the `src/` directory structure.

## Local Development

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

### Setup

1. Clone the repository and move into the project directory:

```bash
git clone <repository-url>
cd splaces-architecture
```

2. Install the project dependencies:

```bash
npm install
```

3. (Optional) Create a local environment file:

```bash
cp .env.example .env.local
```

The studio's email and WhatsApp numbers already live in `src/data/siteData.js` (`contact`), and the contact form uses them by default. Set these only to override them, for example to test with your own number:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=918925284046
NEXT_PUBLIC_CONTACT_EMAIL=splacesstudio@gmail.com
```

WhatsApp rules: digits only, include the country code, no `+`, spaces or dashes, and it must be an active WhatsApp account. Restart the dev server after editing `.env.local`.

4. Start the local development server and open [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

## Useful Commands

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Create a production build
npm run start    # Serve the production build locally
npm audit        # Check dependencies for known vulnerabilities (0 as of 29 Nov 2026)
```

## Project Structure

```text
public/
├── founders/               # Founder portraits (elton.jpg, janani.jpg)
├── services/               # One image per service
├── studio/                 # Office photo shown in the About section
└── projects/               # Project images, resized for the web
src/
├── app/
│   ├── globals.css         # Global Tailwind styles + custom cursor rules
│   ├── layout.js           # Root layout, metadata, smooth scrolling, cursor
│   └── page.js             # Landing page composition
├── components/
│   ├── layout/             # Navbar (incl. logo intro) and footer
│   ├── sections/           # Hero, About, Pillars, Services, Founders, Portfolio, Contact
│   ├── AnimatedLogo.jsx    # Logo rebuilt as SVG: build + typing animation, hover swap
│   ├── AnimatedCursor.jsx  # Solid circle cursor that inverts the colours beneath it
│   ├── ParallaxImages.jsx  # About image (static)
│   └── ScrollReveal.jsx    # Reusable scroll reveal wrapper
└── data/
    └── siteData.js         # All site content: contact, hero, founders, projects
```

### Editing content

Almost all text and images are in `src/data/siteData.js`:

- `contact`: studio email, WhatsApp numbers (the first is the primary) and social links
- `introImage`: background behind the logo in the opening animation
- `aboutImages`: photo in the About section
- `heroSlides`: hero slideshow images and headlines
- `services`: the Services list: title, one-line summary and image (in `public/services/`)
- `founders`: name, credentials, focus areas, portrait path (`bio` is optional and shows when set)
- `recentWorks`: projects. Set `fit: "contain"` for drawings and plans so they show in full instead of being cropped, and `status: "In progress"` to tag unfinished work.

Add new images to `public/` (around 2000px wide JPEGs at most) and reference them as `/projects/<name>.jpg`.

## Changelog

### 30 Dec 2026

- **About section:** the founders' own heading and text replace the placeholder copy. One grammar fix ("when they enhance the lifestyle of their users") and the clock emoji left out.

### 29 Dec 2026 (founder feedback)

- **Opening animation:** the founders' house picture now sits behind the logo, under a navy tint (`bg-stone-900/60` in `Navbar.jsx`; file: `home-hero.jpg`, now the sharper 1672px version).
- **Services:** blank margins trimmed off the temple sketch (`concept-visualization.jpg`), so it fills the drawing sheet.
- **Phones, hero:** the photo sits in a landscape 4:3 frame with the text below it on off-white. Before, a wide photo filled a tall screen and only about a quarter of it showed. Tablet and desktop are unchanged.
- **Phones, founders:** the two portraits are side by side instead of stacked.
- **Phones, Recent works:** wider frames, so less of each photo is cropped.
- **Services:** the title block under the drawing sheet (service name and sheet number) was removed at the founders' request.
- **Founders:** new portraits from the office opening, cropped to 4:5 so both faces are the same size and at the same height.
- **First hero photo:** now the Melodius render (`public/projects/melodius.jpg`). The house picture stays as the opening background (`introImage` in `siteData.js`), so the two are no longer the same.
- **About:** the studio's own office (`public/studio/office.jpg`) replaces the Solace corridor. The whole photo is shown, slightly brightened, and the scroll drift was removed because it cropped the image.
- **Opening on reload:** the opening picture used to flash up without the logo when the page was reloaded, because the animation only played once per tab. It now plays on every load, starting from the top of the page. The logo builds in CSS from the first paint, so it also plays on slow connections; the deadline (`INTRO_DEADLINE_MS`) is now 3.5s.
- **Menu:** covers the whole screen at any width (it stopped at 1600px), the page behind it no longer scrolls, and Escape closes it.

### 26 Dec 2026 (mobile fixes)

- **Recent works on phones:** the first card was sitting flush against the screen edge. It now keeps the same side margin as the heading (`scroll-px-6` on the slider track).
- **Blank dark screen on slow connections:** the intro panel appeared at once but waited for all the page's JavaScript, so on slow mobile data (or Chrome DevTools phone mode with network throttling) visitors saw a blank screen for 10–48s. Now:
  - If the JavaScript hasn't started within 2.5s, the intro is skipped and the panel fades out by itself. This is pure CSS (`.intro-failsafe`), so it works even with JavaScript off. The deadline is `INTRO_DEADLINE_MS` in `Navbar.jsx` and must match the delay in `globals.css`.
  - The navbar logo is in the page from the start, so the site is complete without the intro.
  - Images below the fold (About, Services, Founders) load lazily, so they don't compete with the JavaScript. This alone cut the Slow 4G wait from 10.6s to under 3s.
  - Result: the site is visible within about 6s on every connection tested, and the intro still plays on normal and 4G connections.

### 14 Dec 2026 (founders' content update)

- **Opening image:** the founders' house render is now the first hero slide, with "Spaces with character." The Ludic, The Interlace and The Solace follow it in the slideshow.
- **Services:** each service now has its own image supplied by the founders, so Services no longer repeats the Recent works images. "Heritage architecture" was renamed "Architectural concept and visualization", and the order follows their "What we do" list. The drawing-sheet title block shows the service name and summary.
- **Our foundation:** the founders' own Mission, Goals and "What we do" text replaces the placeholder copy. Two small grammar fixes were made: "create" instead of "creates" in Mission, and the comma after "design" removed in Goals.

### 9 Dec 2026

- **New Services section** (after "Our foundation"), inspired by the founders' reference site: a list of services beside an architectural "drawing sheet". Hovering, tabbing to or tapping a service swaps the sheet's image to an example project and updates the title block (project, service, sheet number). On mobile the sheet sits between the heading and the list.
- **Menu:** "Services" link added.
- **Section numbering:** About 01, Pillars 02, Services 03, Founders 04, Work 05, Contact 06.

### 8 Dec 2026 (founder feedback)

- **Colour:** every section now has the same creamy off-white background (`--off-white` in `globals.css`). Dark blue, brown and green are used for text and details only.
- **Recent works:** now a horizontal slide-through with arrow buttons, trackpad or swipe scrolling, and a green progress line. Project images enlarge slightly on hover.
- **About:** a single image (The Solace corridor) with a gentle scroll drift, instead of two overlapping images.
- **Cursor:** a solid circle at the founders' request. It inverts the colours beneath it so it shows on both light and dark areas, and grows over links and images.
- **The Anukriti:** "In progress" tag removed at the founders' request (`status` is still supported if needed later).
- **Footer:** Instagram and LinkedIn links added.
- **Contact section:** shows only the primary WhatsApp number (+91 89252 84046).

### 29 Nov 2026

- **Real content:** five projects (The Interlace, The Anukriti, The Ludic, The Solace, The Interlude) with taglines, typologies and descriptions. Stock photos were replaced with the studio's renders in the hero, About and Recent works sections.
- **Founders:** portraits (in full colour), names, degrees and focus areas for Elton and Janani.
- **Copy updates:** "Spaces with character." and "The partner to bring your dreams to life." (hero and page metadata).
- **Contact:** studio email and both WhatsApp numbers are shown on the page, and the form defaults to them.
- **Footer:** placeholder social icons removed and replaced with the studio email.
- **Logo intro:** the page opens on a full-screen panel where the logo builds and "SPLACES" types out, then the logo glides into the navbar. It is skipped for reduced-motion users.
- **Cursor:** redesigned as a square taken from the logo (solid square plus frame). It inverts the colours beneath it, so it's visible on every section (it used to disappear on the cream sections). The frame grows over links and project images, and text fields keep the normal text cursor.
- **Recent works:** a uniform grid with 4:3 images.

### 27 Nov 2026

- Added the Founders section and the "Founders" menu link. Section numbering is now About 01, Pillars 02, Founders 03, Work 04, Contact 05.
- Made the Recent works spacing uniform (it used to be staggered).
- Rebuilt the logo as an animated SVG (built from the original PNG).
- Added "Send via email" to the contact form alongside WhatsApp.
- Replaced the `animated-cursor` package with a custom cursor that enlarges on hover.
- **Security:** upgraded Next.js 16.3.2 → 16.4.6 (critical advisory) and regenerated `package-lock.json`. `npm audit` went from 13 vulnerabilities to 0.

## To Confirm With the Founders

### Waiting on

1. **Project locations and years:** to be added to each project in `recentWorks`.
2. **Founder bios:** two or three sentences each. Add as `bio` in `founders`.
3. **Service summaries:** the one-line summaries under each service are draft copy for the founders to confirm.
4. **Hero image size:** the opening and first hero images are 1672px wide. Versions around 2400px wide would be sharper on large monitors.
5. **Office photo:** retake once the chairs are unwrapped and the decorations are down, then replace `public/studio/office.jpg` (3:2 landscape).

### Resolved

- **About section copy:** founders' wording added (30 Dec 2026).
- **Melodius:** hero photo only, not in Recent works (29 Dec 2026).
- **Founder photo:** the founders are happy to keep the current picture (29 Dec 2026).
- **Founder photos:** new portraits added (29 Dec 2026).
- **Mission, Goals and What we do:** founders' wording added (14 Dec 2026).
- **Services vs Recent works overlap:** resolved with dedicated service images (14 Dec 2026).

- **Typologies confirmed:** The Interlace is "Residential Architecture" and The Solace is "Healthcare / Architecture & Interior Design".
- **Images confirmed:** The Interlude uses its standalone plan and The Anukriti uses its sketch. No renders exist for either.
- **The Anukriti** is a work in progress (gopuram design under way). The founders asked for no "In progress" tag to be shown.
- **Primary WhatsApp:** +91 89252 84046 is the number shown on the site and used by the contact form. The second number is kept in `siteData.js` but not displayed.
- **Social links:** Instagram and LinkedIn were added to the footer (`contact.social`).
