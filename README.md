# Tangula Mahesh — Developer Portfolio

## Project overview

A responsive personal portfolio for Tangula Mahesh, presented as a Web Developer | MERN Stack Developer. This repository is currently a **documentation-first implementation brief**. The React website has not yet been generated.

The portfolio should present the supplied profile accurately, with a dark visual system, blue and purple accents, clear project cards, and a professional portrait. Unconfirmed project information must remain labeled as proposed or editable. Do not turn suggested features into claims about completed work.

## Personal profile

- **Name:** Tangula Mahesh
- **Title:** Web Developer | MERN Stack Developer
- **Email:** [tangulamahesh1994@gmail.com](mailto:tangulamahesh1994@gmail.com)
- **Phone:** [+91 8985686307](tel:+918985686307) (formatting only; number supplied as 8985686307)
- **GitHub:** https://github.com/tangulamahesh1994-jpg
- **LinkedIn:** https://www.linkedin.com/in/mahesh-babu-176b56433
- **Languages:** English, Telugu, Hindi

## Recommended technology stack

- React.js with Vite and JavaScript
- CSS Modules or organized plain CSS; Tailwind CSS is an acceptable alternative if configured consistently
- React Router is optional; a single-page portfolio with section anchors is preferred unless implementation needs justify routes
- Git and GitHub for version control and repository hosting
- Vercel for deployment

## Planned features

- Responsive navigation and hero with project and contact calls to action
- About, experience, education, skills, projects, certifications, coding profiles, contact, and footer sections
- Project cards with explicit placeholders for repositories, demos, screenshots, and unverified details
- Accessible navigation, semantic page structure, descriptive links, and reduced-motion support
- Contact links using email and telephone protocols; a form is optional and must not pretend to send messages without a configured service

## Documentation map

- [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md) — objectives, requirements, scope, and acceptance criteria
- [DESIGN_DOCUMENTATION.md](DESIGN_DOCUMENTATION.md) — design system, layouts, responsiveness, and components
- [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md) — React structure, data model, and implementation approach
- [CONTENT_DOCUMENTATION.md](CONTENT_DOCUMENTATION.md) — approved copy and project content boundaries
- [CODEX_IMPLEMENTATION_PROMPT.md](CODEX_IMPLEMENTATION_PROMPT.md) — copy-ready implementation instructions

## Installation and development

These commands apply after the website has been implemented and a `package.json` exists. Use a current Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Vite will print the local development URL. The exact scripts are to be confirmed in `package.json`; expected scripts are `dev`, `build`, and `preview`.

## Build and preview

```bash
npm run build
npm run preview
```

The production output should be generated in `dist/`. Confirm the preview locally before deployment.

## Deployment to Vercel

1. Push the completed project to a GitHub repository.
2. Import that repository into Vercel.
3. Select Vite or configure the build command as `npm run build` and output directory as `dist`.
4. Deploy and check the live page at desktop and mobile widths.
5. Add a custom domain only if one is available; otherwise use the Vercel project URL.

No live URL, repository URL for this portfolio, or deployment credentials have been supplied. Treat them as editable placeholders until configured.

## Portrait asset

The supplied portrait is shown in the request, but no image file was found in this workspace. When implementing, place the supplied original image at `public/images/mahesh-profile.jpg` (or update the single configured image path to match the provided file). Do not create or substitute a different person’s portrait. If the asset is not available to the implementation environment, use a neutral initials/avatar fallback and keep the intended portrait path documented.
