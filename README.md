# CS 412 – Operating Systems · Web-Based Academic Portfolio

**Kervie H. Haja · BSCS 4-1**

A static, responsive portfolio site (HTML + Bootstrap 5 + Bootstrap Icons + vanilla JavaScript). It has no build step and needs no server software. Bootstrap, the icons and the fonts are bundled in `assets/vendor/`, so the site also works offline.

## Features

- Sidebar navigation: fixed on the left on wide screens (≥1200px), slides in from a menu button on smaller screens. The current section is highlighted as you scroll.
- Pages: every sidebar item opens its own page (no long scrolling page). Links like `…/#skills` open that page directly.
- Header (desktop): full-width Bootstrap navbar with the logo at the left end and Facebook / GitHub / Instagram links at the right end, all the same size. On phones and tablets the social links sit in the footer.
- Social links: edit `SOCIAL` in `js/data.js`. Only GitHub is listed; add Facebook or Instagram there with your real profile URL.
- Logo: `assets/images/logo-badge.webp` (transparent background); `logo-badge.png` is the full-size original. Small copies used on the page: `logo-96.webp`, `logo-160.webp`; `logo-512.png` is the link-preview image.
- Portrait: `profile.webp` (desktop) and `profile-360.webp` (phones). Replace both if you change the photo.
- Built with standard Bootstrap 5 components (navbar, nav-pills, offcanvas, cards, list-group, badges, btn-group, accordion, modal), re-coloured through Bootstrap's CSS variables.
- Learning modules: module list on the left (swipeable on phones) with a detail panel for the selected module.
- Background: one interactive network animation behind every page (follows the pointer, adapts its colours to light and dark pages, pauses when the tab is hidden and respects "reduce motion").

## Pages and what each is for

Navigation follows: who I am → what I studied → what I accomplished → what I learned → how I developed.

| Group | Page | Purpose |
|---|---|---|
| Overview | Home | Name, BSCS 4-1, CS 412, one-line introduction, portrait and logo, counts, featured works |
| Overview | About Me | Academic background and how I learn (no course description) |
| Overview | Course Overview | What the course covers: scope in three stages with key concepts |
| Coursework | Learning Modules | Module 1→5 sequence, one card per module (number, title, description, topics, View Module) and a detail panel |
| Coursework | Academic Works | The assignment (preview, View Document, PDF, Download) and the module PDFs as supporting documents |
| Coursework | Progress Assessments | Each of the 16 progress assessments on its own card |
| Growth | Skills Acquired | Six demonstrated skills, each with evidence links |
| Growth | Learning Reflection | What I Learned · Challenges and Experiences · Personal Development |

Every submission opens in one full-screen **submission viewer**: portfolio note (labelled), original text, original file, Previous/Next, and a list of all 17 submissions (a picker on phones).

Terms: *submission* = one progress assessment or the assignment; *original file* = the PDF it came from (one PDF can hold several submissions).

- **Featured submissions:** edit `FEATURED` in `js/data.js`.
- **Course stages:** edit `STAGES` in `js/data.js`.
- **Learning insights** (`insight` in `js/data.js`) and the **reflection** (in `index.html`, marked `EDIT`) were drafted from your submissions; rewrite them in your own words if you like.
- **Original PDFs:** stored in Google Drive and shared as "Anyone with the link". The site shows each file's first page (Drive thumbnail), embeds the PDF in the viewer (Text / Original PDF switch), and links to View and Download. If a file is ever made private again, the previews fall back to the text preview automatically.

## Spacing and layout

All spacing comes from tokens at the top of `css/style.css`: an 8-point scale (`--sp-4` … `--sp-104`) plus layout tokens that change per breakpoint, so each component has one rule:

| Token | Phone | Tablet | Desktop |
|---|---|---|---|
| `--gutter` (all four sides of the main content and the sidebar) | 12px | 16px | 40px |
| `--section-y` (major section spacing) | 56px | 72px | 88px |
| `--desc-gap` (description → content) | 24px | 28px | 32px |
| `--p-gap` (paragraph spacing) | 14px | 16px | 16px |
| `--card-pad` | 20px | 24px | 24px |
| `--card-gap` | 16px | 24px | 24px |
| `--read-w` (long-form text) | | | 720px |
| `--content-max` | | | 1200px |

Card grids use the `.grid-cards` class (gap = `--card-gap`).

## Mobile

Phones get their own layout rather than a shrunken desktop: top bar with logo, name, theme toggle and menu; the portrait beside the course chips with the name as the headline; swipeable featured works and module tabs; compact course, assessment and skill cards; View document / PDF / Download controls; a floating back-to-top button; touch-friendly 44px targets; no hover-only effects; reduced-motion support. Checked at 320, 360, 375, 390, 414, 430, 768, 1024 and 1440px wide, plus phone landscape, in both themes.

## Theme (blue, black, white · light and dark modes)

All colours live at the top of `css/style.css`:

| Token | Colour | Used for |
|---|---|---|
| `--blue` | #2563EB | primary buttons, highlights, active navigation, icons |
| `--blue-deep` | #1D4ED8 | hover states, blue text on light backgrounds |
| `--black` | #111827 | body text (light mode), cards (dark mode) |
| `--navy` | #0B1220 | headings (light mode), page background (dark mode) |
| `--white` | #FFFFFF | page and card backgrounds (light mode) |
| `--gray-50` | #F8FAFC | alternate page background, insets |
| `--gray-500` | #64748B | secondary text, borders |

Below the palette, two sets of **semantic tokens** (`--bg`, `--surface`, `--text`, `--muted`, `--border`, `--accent`, …) define what each colour is for in Light mode and in Dark mode. Every component, and Bootstrap itself (cards, list groups, modal, offcanvas, buttons), reads only these tokens. To restyle the site, change the palette or the tokens; components never need editing.

**Switching themes:** the sun/moon button in the desktop header and the phone top bar, or the Light / Dark switch at the bottom of the sidebar. The choice is saved in the browser (`localStorage`, key `cs412-theme`) and kept across pages and reloads. On a first visit the site follows the device's light/dark setting. The background animation reads its colours from the same tokens.

## Project structure

```
cs412-portfolio/
├── index.html              ← page layout (all sections)
├── css/style.css           ← custom styling (colours, type, components)
├── js/data.js              ← ALL CONTENT: social links, modules, submissions, skills
├── js/script.js            ← renders content + interactions
├── assets/
│   ├── images/             ← put profile.jpg and lab screenshots here
│   ├── documents/          ← optional local copies of the original PDFs
│   ├── icons/
│   └── vendor/             ← Bootstrap 5.3.3, Bootstrap Icons 1.11.3, fonts
└── README.md
```

## Run it locally

- **Simplest:** double-click `index.html`. It opens in any modern browser.
- **With a local server** (recommended while editing):
  - VS Code: install the "Live Server" extension, right-click `index.html`, then choose **Open with Live Server**.
  - Python: run `python -m http.server 8000` in this folder, then open http://localhost:8000

## Deploy online (free options)

**GitHub Pages**
1. Create a repository (for example `cs412-portfolio`) and upload every file in this folder, keeping the folder structure.
2. Open **Settings → Pages**, set *Source* to `Deploy from a branch`, and choose the `main` branch with the `/ (root)` folder.
3. Your site appears at `https://<your-username>.github.io/cs412-portfolio/` within a minute or two.

**Netlify:** go to app.netlify.com/drop and drag this whole folder onto the page.

**Vercel:** run `npx vercel` in this folder, or import the GitHub repository at vercel.com/new. Choose the "Other" framework with no build command.

**Hostinger:** upload the folder's contents into `public_html` with File Manager or FTP.

## Editing content

All text lives in `js/data.js`:

- `MODULES`: the intro, topics, "knowledge gained" text and step strips for each module.
- `OUTPUTS`: every progress assessment plus the assignment. Each has
  - `submission`: **your original answers**. Keep these unchanged.
  - `note`: the Challenge / Approach / Outcome notes written for the site. These are labelled on the page as portfolio notes.
- `SKILLS`: skill cards and the outputs that serve as evidence for each.

Spots in `index.html` you may want to personalise are marked with `<!-- EDIT -->`: the About paragraph, the reflection (drafted from your submissions, so rewrite it in your own voice), the profile photo, and optional contact details in the footer.

## Original PDFs

The "Open original PDF" buttons link to the files in Google Drive (folder **KERVIE HAJA**). Visitors can only open them if the files are shared with them. In Drive, set each file to **"Anyone with the link → Viewer"** or share it with your instructor.

To bundle the PDFs with the site instead:
1. Download them from Drive into `assets/documents/` with these names:
   `Assignment-Haja.pdf`, `Module-1-Haja.pdf`, `Module-2-Haja.pdf`, `Module-3-Haja.pdf`, `Module-4-Haja.pdf`, `Module-5-Haja.pdf`
2. In `js/data.js`, set `const USE_LOCAL_DOCS = true;`

## Content inventory (from Google Drive)

| Source file | Used as |
|---|---|
| Assignment, Haja.pdf | Assignment: "The OS as Invisible Manager" (3 questions) |
| Module 1, Haja.pdf | M1 PA1 Evolution of OS · PA2 Introduction to OS |
| Module 2, Haja.pdf | M2 PA1 Server Roles · PA2 Expansion Slots · PA3 Memory Slot · PA4 eSATA · PA5 HDD |
| Module 3, Haja.pdf | M3 PA1 Hardware Selection · PA2 OS Selection · PA3 Server Installation Process |
| Module 4, Haja.pdf | M4 PA1 TCP · PA2 ACK & Retransmission · PA3 TCP vs UDP · PA4 Three-Way Handshake |
| Module 5, Haja.pdf | M5 PA1 DNS · PA2 DHCP |

**Not included:** laboratory activities (removed from the site at the owner's request).

## Credits
Bootstrap and Bootstrap Icons (MIT License). Space Grotesk and Inter fonts (SIL Open Font License) via @fontsource.
