# Eldhose P Byju — Personal Portfolio

A clean, responsive, light editorial portfolio website showcasing **Web Development (VHSE)** and **EV Scooter Repair & Diagnostics (NSQF)**. Built with vanilla HTML, CSS, and JavaScript — no build tools or frameworks required.

## Files

- `index.html` — Page structure, content, SEO meta tags, and sections
- `styles.css` — Warm light editorial design system, responsive layouts, and typography
- `script.js` — Bilingual English / Malayalam switcher, work category filter, project detail modal, copy buttons, scroll animations, and static email form
- `assets/` — Editorial imagery used across the hero and work cards

## How to Customize

1. **Add your school name, city, or social links**: Search for `<!--` comments in `index.html`.
2. **Add real projects**: Edit the cards inside `<div class="work-grid">` in `index.html` and their matching entries inside `projectDetails` in `script.js`.
3. **Update Malayalam text**: Edit the `ml` object inside `script.js`.
4. **Add your own photo**: Replace `assets/hero-workspace.jpg` (or add a portrait section) and keep the same filename.

## How to Publish Online for Free (So Anyone Can Visit)

### Option 1: Netlify Drop (Fastest — 1 minute)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the `portfolio` folder into the browser window.
3. Netlify instantly gives you a live public HTTPS link (you can customize the name or connect a domain later).

### Option 2: GitHub Pages (Great for Developers)
1. Create a free repository on GitHub (for example: `eldhose-portfolio`).
2. Upload `index.html`, `styles.css`, `script.js`, and the `assets/` folder.
3. Open **Settings → Pages → Build and deployment**, select the `main` branch and `/ (root)` folder, and click **Save**.
4. Your portfolio goes live at `https://<your-username>.github.io/<repo-name>/`.

### Option 3: Vercel
1. Push this folder to a GitHub repository.
2. Sign in at [vercel.com](https://vercel.com), import the repo, and click **Deploy**.
