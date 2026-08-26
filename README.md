# SPLACES Architecture Studio

SPLACES is a portfolio and contact website for an architecture studio. It presents the studio's design philosophy, services, selected projects, and a contact form for starting new enquiries.

## Framework and Tools

This repo uses:

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Motion](https://motion.dev/) for scroll-based reveal animations
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- [Lucide React](https://lucide.dev/) for interface icons

The application is written in JavaScript and uses the `src/` directory structure.

## Local Development

### Prerequisites

Install the following before setting up the project:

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

3. Create a local environment file and set your WhatsApp destination number:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=60123456789
```

Use digits only, including country code.

### WhatsApp Setup (For Devs)

The contact form reads this environment variable:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=<client's contact>
```

Rules:

- Use digits only
- Include country code
- Do not include `+`, spaces, or dashes
- Make sure the number is an active WhatsApp account

After updating `.env.local`, restart the dev server:

```bash
npm run dev
```

4. Start the local development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

The development server automatically reloads when source files change.

## Useful Commands

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Create a production build
npm run start    # Serve the production build locally
```

Run the production server after creating a build:

```bash
npm run build
npm run start
```

## Project Structure

```text
src/
├── app/
│   ├── globals.css        # Global Tailwind and site styles
│   ├── layout.js          # Root layout, metadata, and smooth scrolling
│   └── page.js            # Landing page composition
├── components/
│   ├── layout/             # Navbar and footer
│   ├── sections/           # Hero, about, pillars, portfolio, and contact
│   ├── ParallaxImages.jsx  # Overlapping image animation
│   └── ScrollReveal.jsx    # Reusable scroll reveal wrapper
└── data/
    └── siteData.js         # Site content and project data
```
