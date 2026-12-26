# Portfolio development guide

This directory contains the React app for [Kirtan Rathod’s portfolio](../readme.md). Run all commands here, inside `portfolio/`.

## Development

Use Node.js 24 and npm. Run `npm ci` to install the locked dependencies, then `npm run dev` to start Vite.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint. |
| `npm run build` | Build the production site in `dist/`. |
| `npm run preview` | Serve the most recent production build locally. |

## Update the site

| Content | File |
| --- | --- |
| Contact links and location | [src/data/profile.js](src/data/profile.js) |
| Project descriptions, technologies and repository links | [src/data/projects.js](src/data/projects.js) |
| Skill categories and display names | [src/data/skills.js](src/data/skills.js) |
| Skill logos and symbols | [src/components/SkillGroup.jsx](src/components/SkillGroup.jsx) |
| Introduction, journey chapters, navigation and résumé link | [src/pages/Home.jsx](src/pages/Home.jsx) |
| Layout, responsive styling and animations | [src/index.css](src/index.css) |
| Portrait, résumé and favicon | [public/](public/) |

When adding a skill, match its display name to a key in the `brands` or `symbols` map in `SkillGroup.jsx`. If you replace the portrait, check the custom crop in the `Portrait` component. If you rename the résumé, update both the download link in `Home.jsx` and the link in the repository README.

## Before deployment

Run lint and build, then open the preview URL. Check mobile navigation, project links, skill groups and the résumé download. Test with reduced motion enabled as well.

The [Vercel settings](../readme.md#deploy-on-vercel) use this directory as the project root.
