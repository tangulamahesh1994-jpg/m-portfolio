# Codex Implementation Prompt

Copy the prompt below into Codex from the portfolio repository root after these documentation files are present.

---

Act as a careful senior React developer implementing Tangula Mahesh’s personal portfolio. Build the complete working website described in the repository documentation. Do not invent personal facts, work duties, qualifications, project implementations, statistics, dates, or achievements.

## Required first step

Before changing files or writing code, read all of these files in full:

1. `README.md`
2. `PROJECT_REQUIREMENTS.md`
3. `DESIGN_DOCUMENTATION.md`
4. `PROJECT_ARCHITECTURE.md`
5. `CONTENT_DOCUMENTATION.md`
6. `CODEX_IMPLEMENTATION_PROMPT.md`

Then inspect the repository and any existing `AGENTS.md` instructions. Preserve useful existing work. If these documents conflict, prefer factual accuracy and `PROJECT_REQUIREMENTS.md`; do not fill gaps by guessing. Summarize the implementation approach briefly, then proceed with implementation without asking for details that can remain editable placeholders.

## Outcome

Create a polished, responsive, accessible single-page React portfolio for:

- Tangula Mahesh
- Web Developer | MERN Stack Developer
- Email: `tangulamahesh1994@gmail.com`
- Phone: `8985686307`
- GitHub: `https://github.com/tangulamahesh1994-jpg`
- LinkedIn: `https://www.linkedin.com/in/mahesh-babu-176b56433`
- Languages: English, Telugu, Hindi

Use the exact hero text “Hi, I'm Tangula Mahesh” and “Web Developer | MERN Stack Developer”. Include an approved short introduction and “View Projects” and “Contact Me” actions.

## Setup and implementation

- Use React.js, Vite, and JavaScript.
- Use reusable components and a clean structure consistent with `PROJECT_ARCHITECTURE.md`.
- Use CSS custom properties and either CSS Modules/organized CSS or Tailwind consistently.
- Build these sections: navigation, hero, About Me, Professional Experience, Education, Technical Skills, Featured Projects, Certifications, Coding Profiles, Contact, and Footer.
- Use the dark black/charcoal theme, blue/purple accents, readable type, spacing, and subtle motion in `DESIGN_DOCUMENTATION.md`.
- Keep supplied profile facts centralized in data modules.
- Include semantic HTML, a skip link, visible keyboard focus, accessible mobile navigation, descriptive link names, appropriate image alternatives, and `prefers-reduced-motion` handling.
- Make the page responsive down to 320px without horizontal overflow.
- Add page title, meta description, Open Graph placeholders, and sensible document language. Do not invent a canonical domain.

## Content accuracy

- Use only facts in `CONTENT_DOCUMENTATION.md`.
- Preserve the RINL title, employer, employment type, location, and date range. Do not claim software development responsibilities. Leave duties absent or clearly editable.
- Preserve the education, university, dates, and 68% exactly.
- Render the supplied skills without unsupported proficiency meters or levels.
- State “Solved 35 JavaScript problems on CareerEzi.” Do not fabricate its URL.
- Include the two Infosys courses and their supplied dates. Leave IDs, certificate images, and verification URLs empty/editable.
- Include all five projects by name. Their functions, stack, audience, and screens are not confirmed. Use the proposals in `CONTENT_DOCUMENTATION.md` only when they are clearly framed as proposed; for portfolio cards, use neutral descriptions or editable summaries. Never claim suggested features are completed.
- Do not display fake repository/demo links. Hide an action if its URL is blank or still a placeholder.

## Photo and other placeholders

Use the user-supplied portrait at `public/images/mahesh-profile.jpg` if that file exists. If it does not exist in the repository, keep a graceful neutral fallback and leave the image path easy to update. Do not generate or substitute another person’s photo. Use screenshot fallback art that cannot be mistaken for a real project screenshot. Keep resume, project, certification, CareerEzi, and deployment URLs editable and omit empty actions from the public UI.

## Contact behavior

Provide functioning `mailto:` and `tel:` links. A contact form is optional and should be omitted unless a real delivery endpoint is configured. If a form is included without an endpoint, clearly say it is not connected and do not show a sent/success state. Do not introduce data collection, analytics, or a backend by default.

## Verification and deployment preparation

- Ensure `package.json` includes `dev`, `build`, and `preview` scripts.
- Run the production build and any checks that are already configured; fix implementation issues found.
- Review layout and interaction at 320px, 375px, 768px, 1024px, and 1440px, including keyboard use, mobile menu, anchor offsets, contrast, reduced motion, and missing-image behavior.
- Prepare Vercel-compatible output (`npm run build`, output directory `dist`) and document any necessary Vercel settings.
- Do not deploy or publish without an explicit request.

## Final response

Report the files created or changed, key implemented sections, verification commands and their actual results, and any unresolved editable placeholders—especially whether the portrait file was available. Do not claim a test, deployment, or external link was verified unless you actually verified it.

---
