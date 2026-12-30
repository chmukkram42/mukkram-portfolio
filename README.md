# Mukkram Javed — Portfolio

A responsive React and TypeScript portfolio for Android development and mobile marketing. The site is static and does not require a backend.

## Run locally

Install Node.js (a current supported version), then run these commands in this folder:

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. To make a production build, run `npm run build`; the deployable output is in `dist`. To check the production build locally, run `npm run preview`.

## Update content

- Edit projects, descriptions, technologies, app links, and icon URLs in `src/data.ts`.
- Edit the biography, skills, experience, contact details and layout in `src/main.tsx`.
- Edit visual styles and responsive behavior in `src/style.css`.
- Replace `public/Mukkram-Javed-CV.pdf` with the CV you want visitors to download.
- `public/hero-art.png` is an original AI-generated decorative illustration, not a screenshot of an app.

The six linked project cards use screenshots retrieved from their Google Play listings. Review app links and screenshots before publishing because listings may change. The PDF contains contact details; review it before publishing.

## Publishing

The build can be deployed to a static hosting provider. Before publishing, set the final domain, check your contact details and CV, and add a canonical URL and social preview image for that domain.

## GitHub Pages

The repository includes a GitHub Actions workflow that installs dependencies, builds the portfolio, and deploys it to GitHub Pages after changes are pushed to `main`. In repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The workflow uses relative asset paths, so project sites work at `https://USERNAME.github.io/REPOSITORY/` as well as on a root domain.

The public site and repository include the portfolio's email, WhatsApp number, CV, portrait, certificate, and app artwork.
