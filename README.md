# Abdullah Alwesabi — Bilingual Portfolio

A Next.js App Router portfolio in English and Arabic, recreated around the visual direction of the [Dizme reference](https://shtheme.com/demosd/dizme/), with Abdullah's CV content, reusable TypeScript components, Tailwind CSS 4, and shadcn/ui primitives.

## Run

Node.js 20.9 or later is required. Node.js 22 or 24 LTS is recommended.

```powershell
npm install
npm run dev
```

Open http://localhost:3000/en or http://localhost:3000/ar. `/` redirects to English. If port 3000 is occupied, Next.js prints its selected port.

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

`start-portfolio.cmd` also starts the development server on Windows. It installs dependencies automatically when necessary.

## Project structure

```text
src/
  app/
    [locale]/        Localized pages, HTML language/direction, SEO
    globals.css      Design tokens, Tailwind, responsive styling
    route.ts         English redirect
  components/
    layout/          Responsive header, language switch, footer
    sections/        Hero, about, work, skills, services, CV, contact
    shared/          Section headings and reduced-motion-aware reveals
    ui/              shadcn/ui Button, Input, Textarea, Radix Dialog
  data/portfolio.ts  Typed English/Arabic content and project data
  lib/              Locale guards and class utilities
public/
  documents/         Original downloadable CV
  images/            Local portrait, background, illustrative project art
scripts/             Reproducible SVG preview generation
```

## Light and dark themes

The sun/moon button in the top header switches themes on desktop and mobile, in both English and Arabic. Before a manual selection, the site follows the device color preference. A selection is saved in `localStorage` under `abdullah-theme`, survives reloads and language changes, and synchronizes across open tabs. If storage is unavailable, switching still works for the current page.

Palette files are separate: `src/app/themes/light.css` and `src/app/themes/dark.css`. Shared layouts stay in `globals.css`. The dark palette and local dark hero background follow the [Dizme dark reference](https://shtheme.com/demosd/dizme/?page_id=53). The inline script in the root layout applies the saved theme before the first paint. `src/lib/theme.ts` owns preference handling, and `src/components/theme/theme-toggle.tsx` is the reusable, translated toggle.

## Editing content

- Both language dictionaries are in `src/data/portfolio.ts`. All five experience entries, two UI/UX projects, education, languages, tools, summary, and contact information are included from the CV. Additional descriptive copy presents those skills without adding client testimonials or invented project metrics.
- The CV is `public/documents/abdullah-alwesabi-cv.pdf`. Both language versions download the original English PDF supplied by the user.
- Replace `public/images/profile.png` with the real portrait. The current temporary portrait and hero background come from the reference demo, as requested for the initial recreation.
- Project previews are original **illustrative compositions**, not the client's original work. The website labels them accordingly. Replace the six SVG paths in the project dictionaries with real project images when available. Run `node scripts/generate-previews.mjs` to regenerate the previews.
- Actual project responsibilities, dates, and company names come from the supplied CV; Arabic is a translated version of that content.

## Contact behavior

The form uses native browser validation and prepares a URL-encoded email draft addressed to the CV email. The visitor reviews the draft and chooses **Open Email Draft** to send it from their own email application. No email service, database, API key, or server delivery is configured. Direct email and phone links are available alongside it.

## Design and accessibility

Orange accent, Jost headings, Open Sans body, pale brush background, floating Adobe/Figma tools, organic icon shapes, masonry-style project cards, soft service cards, and a lavender call-to-action follow the reference's design. Sections are adapted to real CV content: experience and education take the place of unsupported testimonials and blog posts.

Arabic has server-rendered `lang="ar"`, `dir="rtl"`, a locally hosted Noto Sans Arabic font, logical spacing, and translated navigation, content, dialogs, and form labels. Fonts and artwork are served locally. The navigation has a mobile menu, active-section tracking, a keyboard skip link, visible focus states, and Escape dismissal. Dialogs use Radix focus trapping and keyboard behavior. Motion respects the visitor's reduced-motion preference.

## Asset sources

- Reference design: https://shtheme.com/demosd/dizme/
- Temporary portrait: https://shtheme.net/demosd/dizme/wp-content/uploads/2022/05/avatar.png
- Hero background: https://shtheme.net/demosd/dizme/wp-content/uploads/2022/05/1.jpg
- Font packages include their upstream open-source license files under `node_modules/@fontsource/`.

The Next.js implementation and illustrative SVG compositions are authored for this project. The temporary demo assets retain their original ownership; replace them with personal assets for the final portfolio.
