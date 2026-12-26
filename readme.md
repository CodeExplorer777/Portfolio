# Kirtan Rathod · Full Stack Developer

I build web applications in Ahmedabad, India. My portfolio follows my path from studying Computer Engineering at Government Engineering College, Modasa, to working on vessel tracking at Infosys Springboard and backend systems at Alpha E Barcode Solutions.

[Résumé](portfolio/public/Resume-May%282026%29.pdf) · [LinkedIn](https://www.linkedin.com/in/kirtan-rathod-5ab728274) · [GitHub](https://github.com/CodeExplorer777) · [Email](mailto:kirtanrathod1123@gmail.com)

## Selected projects

| Project | What it does | Built with |
| --- | --- | --- |
| [SkillsForgeAI](https://github.com/CodeExplorer777/SkillsForgeAI) | Identifies skill gaps, suggests learning paths and helps users prepare for interviews. | React, Node.js, Express, PostgreSQL |
| [Maritime Vessel Tracking System](https://github.com/CodeExplorer777/MVTPS) | Displays live vessel data through an authenticated monitoring interface. | React, Django, JWT |
| [Weather App](https://github.com/CodeExplorer777/Weathr) | Shows current weather conditions using data from OpenWeather. | React, JavaScript |

## About the site

I built the portfolio with React and Vite. A chronological timeline connects my coursework, internships and academic award. The skills section groups technologies by discipline, with logos from Simple Icons and symbols from Lucide.

The responsive layout uses Manrope, a monochrome portrait and orange accents. Scroll reveals, button feedback and expandable skill lists respect the device’s reduced-motion preference.

## Run locally

Use Node.js 24 and npm. The React app lives in the `portfolio/` subdirectory.

```sh
git clone https://github.com/CodeExplorer777/Portfolio.git
cd Portfolio/portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. The portfolio requires no API keys or environment variables.

## Deploy on Vercel

Import the GitHub repository and set **Root Directory** to **`portfolio`**. The repository root has a separate package file without the app’s build scripts.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

See the [app guide](portfolio/README.md) for content updates and local production checks.

## License

MIT
