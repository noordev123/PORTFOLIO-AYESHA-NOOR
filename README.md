# Ayesha Noor — Portfolio

Personal portfolio site built with React + Vite. Single-page layout (Home, About, Skills,
Services, Projects, Experience, Contact) with light/dark mode and a self-service Projects
section backed by `localStorage`.

## Getting started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

## Editing content

All personal content lives in `src/data/` — no need to touch component code to update text:

| File | What it controls |
|---|---|
| `src/data/siteConfig.js` | Name, title, hero/about copy, email, GitHub & LinkedIn URLs |
| `src/data/navLinks.js` | Navbar links |
| `src/data/skills.js` | Skill categories & icons |
| `src/data/services.js` | Service cards |
| `src/data/experience.js` | Experience timeline |
| `src/data/initialProjects.js` | Seed project(s) loaded on first run |
| `src/data/projectCategories.js` | Project filter categories |

## Managing projects

Projects can be added, edited, and deleted directly from the live site (no code changes
needed) via the **Add Project** button in the Projects section. Data is persisted to the
browser's `localStorage` under the key `ayesha_portfolio_projects`. To reset back to the
seed data, clear that key from your browser's dev tools (Application → Local Storage).

## Adding a backend later

The project layer is isolated behind `src/hooks/useProjects.js`, which itself wraps
`src/hooks/useLocalStorage.js`. Swapping `localStorage` for API calls later only requires
changing those two files — no UI component needs to change.

