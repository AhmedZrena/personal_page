# Personal Website & Digital Garden

Hi! This is the source code for my personal website. I built it as a clean, simple hub to share my background in **RF & microwave transmission**, document my transition toward becoming a **Telecom Cloud Engineer**, and keep a space for future projects and hobbies.

No frameworks or build tools here—just plain HTML, CSS, and JavaScript.

## What's Inside

- `index.html` — The main page layout, hero intro, skills (Languages, Systems & Infra, Telecom & RF, Currently Learning), and footer.
- `style.css` — All the styling, responsive layout, and dark/light mode theme colors (dark mode is default and saved in `localStorage`).
- `script.js` — Holds the data for the **Projects** and **Sandbox & Beyond Tech** sections, plus the theme toggle, category filters, and mobile menu.

## How I Update It

As I keep learning and building toward becoming a Telecom Cloud Engineer, I update this site in two easy ways:

- **New skills & learning:** I edit the tags directly in `index.html` to add tools, telecom cloud topics, or anything new I'm studying.
- **Future projects & hobbies:** I add a new item to the `PROJECTS` or `SANDBOX_ITEMS` list in `script.js`—no need to touch the HTML or layout.

## Running & Deploying

- **Locally:** Just double-click `index.html` to open it in any browser.
- **GitHub Pages:** Push these files to a repo, go to **Settings → Pages**, and deploy from the `main` branch (`/root`).
- **Netlify / Cloudflare Pages:** Drag and drop the folder into Netlify Drop, or connect the GitHub repo to Cloudflare Pages with no build command and output directory set to `/`.