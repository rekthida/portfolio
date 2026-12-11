# Rek Thida — Developer Portfolio

A responsive Vue 3 portfolio built with Vue Router, Tailwind CSS, Lucide icons, and Vite. Each navigation route opens the complete portfolio and scrolls to its matching section.

## Getting started

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or preview one with `npm run preview`.

## Project structure

- `src/components/` — shared navigation, footer, project, skill, and section components
- `src/data/` — project, skill, education, and experience content
- `src/router/` — section routes and scrolling behavior
- `src/composables/useTheme.js` — shared light/dark theme state and toggle
- `public/theme-init.js` — applies saved or system theme before the page paints
- `src/views/` — portfolio hero and section views
- `src/assets/styles/main.css` — Tailwind entry point, design tokens, and responsive styles

The theme toggle follows the system preference on first visit, then saves a manual choice in
`localStorage` under `rek-thida-theme`.

## Personalize before publishing

- Replace the portrait placeholder with Rek's approved profile photo.
- Add verified GitHub and LinkedIn profile URLs, a contact email, project repository/live URLs, and any confirmed CV details.
- Add only real internship, course, workshop, or certificate details to the experience and education data.
- The contact form opens the visitor's email app with a prepared message; it does not submit to a server.

