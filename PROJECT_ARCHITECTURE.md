# Project Architecture

## 1. Application approach

Build a single-page React portfolio using Vite and JavaScript. Use section anchors for navigation; add React Router only if the finished information architecture genuinely needs separate pages. Keep personal and project content in data modules rather than scattering copy through component markup. Avoid a backend for this static portfolio.

## 2. Recommended folder structure

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── mahesh-profile.jpg       # supplied portrait, when available
│   │   └── projects/                # actual project screenshots, when supplied
│   ├── resume.pdf                   # optional supplied resume
│   ├── favicon.svg
│   └── site.webmanifest             # optional
├── src/
│   ├── assets/                      # local decorative assets only
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Container.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── SkillGroup.jsx
│   │   ├── TimelineItem.jsx
│   │   └── CertificationCard.jsx
│   ├── data/
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── credentials.js
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── CodingProfilesSection.jsx
│   │   └── ContactSection.jsx
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   └── components.css             # or colocated CSS modules
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── documentation files
```

Adjust filenames as implementation needs dictate, while retaining separation of content, reusable components, and styling.

## 3. Component architecture

- **`App.jsx`:** assembles page landmarks, sections, and shared header/footer.
- **`Header`:** desktop links, accessible mobile menu, skip link, and active states if implemented.
- **`Hero`:** exact greeting and professional title, summary, CTA links, and portrait.
- **`SectionHeading`:** consistent heading treatment for content sections.
- **`TimelineItem`:** shared presentation for work and education records.
- **`SkillGroup`:** renders category labels and skills without unsupported ratings.
- **`ProjectCard`:** accepts project content from data; omits unavailable image or URL actions cleanly.
- **`CertificationCard`:** renders supplied course facts and optional verified credential metadata.
- **`ContactSection`:** clickable email and telephone links; no false form success state.
- **`Footer`:** social links and top-of-page navigation.

Keep components presentational where possible. Add state only for interactions such as the mobile navigation menu. Use semantic HTML and avoid over-componentizing single-use decorative elements.

## 4. Data structure

Example shape (content is illustrative structure; project details remain proposed until confirmed):

```js
export const profile = {
  name: "Tangula Mahesh",
  title: "Web Developer | MERN Stack Developer",
  email: "tangulamahesh1994@gmail.com",
  phoneDisplay: "8985686307",
  phoneUri: "+918985686307",
  github: "https://github.com/tangulamahesh1994-jpg",
  linkedIn: "https://www.linkedin.com/in/mahesh-babu-176b56433",
  photo: "/images/mahesh-profile.jpg",
};

export const projects = [
  {
    id: "pomodoro-productivity-app",
    title: "Pomodoro Productivity App",
    status: "proposed-content",
    summary: "[Editable: add a verified project description]",
    stack: [], // only confirmed technologies
    image: "", // supplied screenshot path, if any
    repositoryUrl: "",
    demoUrl: "",
  },
];
```

Empty strings are intentional data placeholders, not public URLs. Use a helper or conditional rendering to suppress absent links. Keep a `status`/editorial note in source data if useful, but avoid showing internal labels in the polished interface. Do not derive proficiency or project completion from the presence of a skill in the profile.

## 5. Routing and page behavior

- Default to one page with IDs such as `about`, `experience`, `education`, `skills`, `projects`, `certifications`, `coding-profiles`, and `contact`.
- Provide native anchor links for reliable navigation and shareable hashes.
- Add `scroll-margin-top` to section headings for sticky header offset.
- If a project detail view is later required, prefer a simple accessible dialog or dedicated route only after content is confirmed.

## 6. Styling implementation

- Define colors, radii, widths, and spacing in CSS custom properties.
- Use Grid/Flexbox and fluid functions (`clamp`, `minmax`) for responsive layout.
- Avoid fixed widths that cause overflow; constrain content with a shared container.
- Include global focus and reduced-motion styles.
- Choose either CSS Modules/plain CSS or Tailwind for the implementation and use it consistently.

## 7. Contact behavior

The simplest reliable contact interface is an email link plus telephone link. A contact form is not required. If included, connect it to a real endpoint/provider only when configuration is supplied; otherwise label it as a draft or remove it. Client-side validation does not send email. Never store user messages in local storage or claim successful delivery without a server response.

## 8. SEO and metadata

- Use a meaningful title such as `Tangula Mahesh | Web Developer` and a concise meta description based on approved profile content.
- Add Open Graph and social card metadata with an editable site URL and preview image.
- Add a canonical URL only after the deployment domain is known.
- Keep `index.html` language set to English; use normal semantic text for language names.
- Do not add structured data with unverified job titles, employers, dates, or credentials.

## 9. Installation, commands, and Vercel

After scaffold creation, expected commands:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Configure `package.json` scripts for Vite. The static output directory is `dist`. For Vercel, import the GitHub repository, use `npm run build`, and set output to `dist` (Vercel usually detects Vite automatically). Add no environment variables unless a real external service requires them. No deployment has been performed as part of this documentation task.

## 10. Implementation sequence

1. Read all six documentation files before coding.
2. Inspect the repository and preserve any user work.
3. Scaffold React + Vite + JavaScript if no app exists.
4. Add global tokens, responsive container, and semantic page structure.
5. Add approved content data and reusable section components.
6. Add navigation state, links, fallbacks, and accessibility details.
7. Add available supplied portrait/assets; preserve placeholders for missing assets.
8. Review responsive states, metadata, and content accuracy.
9. Run build and any configured checks; report outcomes and unresolved placeholders.
