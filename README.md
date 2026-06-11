# Akshay Patil — Portfolio

A modern React portfolio for Akshay Pradip Patil — Machine Learning Engineer, Data Analyst, and Agentic AI Developer.

**Stack:** Vite + React 18 + Tailwind CSS + Framer Motion + react-icons

## Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually <http://localhost:5173>).

## Build for production

```bash
npm run build
npm run preview   # serve the built site locally
```

The static site lands in `dist/`. Deploy that folder to Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

## Customizing content

All copy lives in `src/data/`:

- `profile.js` — name, email, phone, bio, social links, stats.
- `projects.js` — featured project cards (title, description, tags, icon, GitHub/demo URLs).
- `skills.js` — skill categories and the "top skills" badge list shown on the About card.
- `education.js` — education timeline + experience entries.

Update those files and the UI updates everywhere it's referenced.

## Adding your photo

Drop your portrait at `public/profile.jpg` (square crop, ~800x800px works well). The Hero will pick it up automatically; if missing, it falls back to "AP" initials.

## Project structure

```
src/
  App.jsx              # composes the full page
  main.jsx             # React entry
  index.css            # Tailwind layers + design tokens
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Projects.jsx       # includes tag-based filtering
    Skills.jsx
    Education.jsx
    Contact.jsx        # form opens mailto: with prefilled body
    Footer.jsx
    BackgroundFX.jsx   # ambient blurred orbs + grid
  data/                # all editable content
  assets/              # imported assets (optional)
public/
  favicon.svg
  profile.jpg          # add this
```

## Notes

- All external links (GitHub, LinkedIn, project repos) are placeholder `#` URLs. Update them in `src/data/profile.js` and `src/data/projects.js`.
- The contact form currently builds a `mailto:` link — no backend required. To wire up real email delivery, integrate Formspree, EmailJS, or a serverless function in `Contact.jsx`.
