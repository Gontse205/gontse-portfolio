# Gontse Mokondo — Portfolio (HTML / CSS / JS)

No build tools, no npm, no terminal commands required.

## How to view and edit it

1. Open the `portfolio-html` folder in **VS Code** (File → Open Folder).
2. Install the **Live Server** extension (search "Live Server" by
   Ritwick Dey in the Extensions panel — one click to install).
3. Right-click `index.html` in the file list → **"Open with Live
   Server"**.
4. Your browser opens the site automatically. Every time you save a
   file (`index.html`, `styles.css`, or `script.js`), the page
   refreshes on its own — that's your live preview.

You can also just double-click `index.html` to open it straight in
your browser — everything works, you just won't get the
auto-refresh-on-save part.

## What's in each file

- **index.html** — all the page structure and content (your bio,
  skills, experience, etc.)
- **styles.css** — the small set of custom styles (fonts, scroll
  animations). Most of the visual design uses Tailwind utility
  classes written directly in `index.html`.
- **script.js** — renders the icons, the skills tabs, the tools
  grid, and the project cards, plus the mobile menu and scroll
  animations.

## Editing your content

Search `index.html` for square brackets like `[Job Title]` or
`[your.email@example.com]` — those mark every spot that still needs
your real details. The Download CV buttons currently link to `#` —
replace with a link to your CV file once you have one hosted (or a
Google Drive / Dropbox share link).

## Publishing it live

Once it looks right, you can put it online for free with:
- **Netlify Drop** (netlify.com/drop) — drag the folder in, get a link instantly.
- **GitHub Pages** — push the folder to a GitHub repo and enable Pages in settings.
- **Vercel** — similar drag-and-drop/import flow.
