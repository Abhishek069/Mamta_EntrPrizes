# Mamata Enterprises + Nakshhtra

Premium, responsive single-page React site for civil construction and interior design. Frontend only; the enquiry form validates in the browser and displays a success state, but does not transmit or store enquiries.

## Project structure

```text
mamata-enterprises-site/
├── index.html
├── package.json
└── src/
    ├── App.jsx       # Page sections and reusable UI
    ├── config.js     # Business details, copy, project data and WhatsApp number
    ├── main.jsx      # React entry point
    └── style.css     # Responsive visual system
```

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To make a production build, run `npm run build`; preview it locally with `npm run preview`.

## Editing content and deploying

- Edit `src/config.js` to change contact details, services, project/interior photos, testimonials or the WhatsApp number. The floating, hero and contact WhatsApp links all use the shared `whatsappNumber` setting.
- Replace the Unsplash IDs in `src/config.js` and the hero image with the client's own project photography when available. For the hero, set `business.heroImage` to the new image URL.
- Replace the wordmarks in the `Logo` component in `src/App.jsx` with approved SVG artwork if supplied.
- Deploy the repository to Vercel or Netlify using the defaults: build command `npm run build`, publish directory `dist`.
