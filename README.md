# DreamScape — React

React version of the DreamScape HTML pages (Vite, React Router, GSAP).

```
npm install
npm run dev      # development server
npm run build    # production files in dist/
npm run preview  # serve dist/ locally
```

| Original file | Route |
| --- | --- |
| index.html | `/` |
| destinations.html | `/destinations` |
| universities.html | `/universities` |
| journey.html | `/journey` |
| community.html | `/community` |
| portal.html | `/portal` |
| crm.html | `/crm` |
| public.html | `/public-site` |
| public-guide.html | `/public-site/guide?country=germany` |

The old file names redirect to these routes.

- `src/data`: all content (countries, courses, events, contact details, sample leads)
- `src/pages`, `src/components`, `src/layouts`: the UI
- `src/styles`: the original stylesheets. The two designs reuse the same class names, so each layout loads only its own.

There is no backend: enquiries, CRM changes and portal progress are saved in the browser's localStorage.
When hosting, send unknown paths to `index.html` so that direct links work.
