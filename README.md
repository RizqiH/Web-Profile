# Rizqi Amanan Portfolio

Personal developer portfolio for Muhammad Rizqi Amanan Habibullah, built with Astro, Tailwind CSS, and static image optimization.

## Stack

- **Framework:** Astro 5 (`output: static`)
- **Styling:** Tailwind CSS 3 (`Inter`, `Montserrat`, `JetBrains Mono`)
- **SEO:** `@astrojs/sitemap`, Open Graph metadata, JSON-LD structured data (`Person`, `WebSite`, `WebPage`, `ItemList`)

## Structure

- `src/data/`: profile copy, experience, skills, education, certifications, and project catalog
- `src/layouts/Layout.astro`: shared document shell, SEO head tags, skip link, navigation, and footer
- `src/pages/`: `/`, `/aboutme/`, `/project/`, `/contact/`, and `/404`
- `src/assets/images/`: project previews, logos, and portrait processed by Astro `<Image />`
- `public/`: `CV_RizqiAmanan.pdf`, favicons, `apple-touch-icon.png`, `og-image.png`, and `robots.txt`

## Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start local development server at `localhost:4321` |
| `npm run build` | Run `astro check` and build static site into `./dist/` |
| `npm run preview` | Preview the built `./dist/` bundle locally |
| `npm run format` | Format codebase with Prettier |
