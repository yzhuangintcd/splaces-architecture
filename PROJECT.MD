# SPLACES Profilo Wesbite 

## Tech Decision made before development

Since we are building an architecture-focused site, visual quality needs to be high.

Next.js and Astro both offer better and more advanced image handling. We're leaning toward Next.js for this project because it has better documentation and makes it easier to work with a component‑structured design for our approach.

The core idea is simple: we piece individual components together to create a page. For example, the header and footer live in their own files, and we export these components into a page. This lets developers build the website chunk by chunk, rather than writing one large file for everything.


## For devs

- Framework: Next.js
- Styling: Tailwind CSS 
- Form Submission (Contact Us page): WhatsApp deep link from the contact form
- Icons & UI: React Icons / Customer's own design
- Scrolling Animation: Framer Motion or Lenis 
- Font: 
    - Primary Heading Font: Outfit or Urbanist (Google Fonts)
    - Alternative Headings: Plus Jakarta Sans or Inter
    - Body Text Font: Inter or DM Sans


### Rough Project Structure

```plaintext
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx        # Logo, navigation links (Home, Contact Us)
│   │   └── Footer.jsx        # Copyright text, social icons (FB, IG, TikTok)
│   ├── sections/
│   │   ├── Hero.jsx          # Tagline, Eleanor Roosevelt quote, full-width photo
│   │   ├── About.jsx         # "Personalized Interior...", overlapping image grid, CTA
│   │   ├── Pillars.jsx       # Mission, Goals, What We Do grid
│   │   ├── Portfolio.jsx     # "Our Recent Works" grid (Commercial, Institutional, etc.)
│   │   └── ContactForm.jsx   # Form fields, reCAPTCHA notice, submit button
│   └── ui/
│       ├── Button.jsx        # Reusable styled buttons ("Get in Touch", "Send")
│       └── Card.jsx          # Portfolio item card wrapper
├── data/
│   └── portfolioData.js      # JSON array for project titles, categories, and image paths
└── pages/ or app/
    ├── page.jsx              # Main landing page combining all hero/about/portfolio components
    └── contact/page.jsx      # Contact page view
```

## Diff between package.json and package-lock.json
- Version Locking: Prevents "it works on my machine" bugs. If a third-party library updates a deep sub-dependency overnight, the lockfile forces Node/npm to install the exact same version tree across every developer's machine and your deployment server (like Vercel).
- Dependency Tree: Tracks nested dependencies (the packages that your installed packages rely on) to guarantee deterministic builds.
- Speed: Speeds up npm install because npm skips calculating dependency resolution trees and installs directly from the cached lockfile layout.