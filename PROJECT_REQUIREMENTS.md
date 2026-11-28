# Project Requirements — Tangula Mahesh Portfolio

## 1. Purpose and objectives

Build a polished, accessible, mobile-friendly digital portfolio in React that introduces Tangula Mahesh, summarizes the supplied career and education details, presents technical skills and five named projects, and offers clear ways to make contact.

The site must:

1. Communicate the supplied professional identity and summary accurately.
2. Present the RINL role without implying software development duties.
3. Present five projects without asserting unverified functionality or technology choices.
4. Make repository, demo, image, resume, certificate, and credential details editable.
5. Use a dark charcoal/black visual theme with blue and purple accents.
6. Work across common mobile, tablet, and desktop sizes, with keyboard and assistive-technology support.
7. Be straightforward to install, build, and deploy to Vercel.

## 2. Audience

- Recruiters and hiring teams
- Potential collaborators
- Visitors evaluating web-development interests and sample projects

Use direct, professional language. Do not imply a seniority level or work history beyond the supplied information.

## 3. Scope

### Included

- One-page portfolio experience with anchor navigation
- Navigation, hero, about, experience, education, skills, featured projects, certifications, coding profiles, contact, and footer
- Portrait image slot, resume link slot, project screenshot slots, and project link slots
- Responsive layout, subtle motion, basic SEO metadata, and accessible interaction
- Documentation and implementation guidance

### Excluded unless separately configured

- Backend, database, authentication, analytics, or a content management system
- Claims that named projects are deployed or have specific functionality
- A working contact-form delivery service without a selected and configured provider
- Certificate verification claims without supplied credential IDs or URLs
- Resume document or project screenshots, as none were supplied in the workspace

## 4. User requirements

- A visitor can identify Mahesh and his professional title immediately.
- A visitor can jump to each major section from navigation.
- A visitor can review the supplied experience, education, skills, certifications, and project titles.
- A visitor can open GitHub and LinkedIn links.
- A visitor can email or call using the displayed contact details.
- A visitor can distinguish confirmed information from proposed project details.
- A visitor can use the page on a narrow screen, with keyboard navigation, and with reduced motion enabled.

## 5. Functional requirements

### Navigation

- Provide links to About, Experience, Education, Skills, Projects, Certifications, and Contact.
- On narrow screens, provide an accessible menu button with an accurate expanded/collapsed state and close behavior after selection.
- Anchor targets must account for a sticky header so headings are not obscured.

### Hero

- Show the exact headline: **“Hi, I'm Tangula Mahesh”**.
- Show the title: **“Web Developer | MERN Stack Developer”**.
- Include a concise professional introduction based on approved content.
- Include “View Projects” and “Contact Me” actions linking to the relevant sections.
- Use the supplied portrait if its image file is made available; otherwise retain an editable image path and graceful fallback.

### Profile and career

- Include the approved summary, languages, and contact/social links.
- Render experience as Graduate Apprentice Trainee at Rashtriya Ispat Nigam Limited (RINL), full-time, Visakhapatnam, Andhra Pradesh, India, January 2018–January 2019.
- Preserve “1 year and 1 month” only as supplied profile wording if displayed; the date range and supplied duration differ slightly by calendar convention, so avoid recalculating or presenting a new duration.
- Do not add responsibilities. Optional responsibility copy must remain visibly marked `[EDITABLE: add verified responsibilities]` until confirmed.
- Render Civil Engineering, Helapuri Institute of Technology & Science, Eluru, JNTUK, June 2012–May 2016, 68% exactly as supplied.

### Skills and coding profile

- Group HTML, CSS, JavaScript; React.js; Node.js, Express.js; MongoDB; Visual Studio Code, Git, and GitHub.
- Avoid unsupported proficiency ratings, percentages, experience years, or “expert” claims.
- State “Solved 35 JavaScript problems on CareerEzi.” Do not invent a profile URL.
- Link GitHub and LinkedIn using the supplied URLs. CareerEzi profile URL is an editable placeholder.

### Projects

- Show all five supplied titles: Pomodoro Productivity App, Home Delivery Application, Amazon Forest Website, Aarogya Drishti, Lost and Found Portal.
- For each, provide title, neutral description, problem, objectives, intended users, use cases, proposed feature set, technology stack, UI, pages, functional and non-functional requirements, future enhancements, and editable repository/demo/screenshot fields. The full briefs are in `CONTENT_DOCUMENTATION.md`.
- Mark all unconfirmed project functions and implementation choices as proposed. Do not imply any project is finished, deployed, or built using a particular stack unless confirmed.
- In the rendered portfolio, keep cards concise and link to a detail view/modal only if it is keyboard-accessible. A detailed project page is optional; do not add a route solely for unconfirmed information.

### Certifications

- Infosys — Node.js — 2026.
- Infosys — MongoDB — November 2026.
- Keep certificate image, exact issue date (where missing), credential ID, and verification URL as editable placeholders. Do not create verification links.

### Contact

- Display `tangulamahesh1994@gmail.com` and `8985686307` as supplied.
- Provide working `mailto:` and `tel:` actions. For international telephone URI formatting, use `+91` as a display/formatting convention without changing the underlying digits.
- A form may validate name, email, and message locally, but must disclose if it is not connected to a delivery service. Prefer a simple email link until a real service is configured. Never show a success state for an unsent message.

## 6. Non-functional requirements

- **Responsive:** no horizontal overflow at 320 CSS pixels; fluid layout through desktop widths.
- **Accessibility:** semantic landmarks, keyboard access, visible focus, adequate text contrast, alt text, form labels, and reduced-motion support. Target WCAG 2.2 AA practices.
- **Performance:** optimize portrait and project imagery; lazy-load below-the-fold images; avoid large animation libraries for simple effects.
- **Reliability:** external links use valid URLs and safe `rel` values when opening new tabs; no broken placeholder links that appear functional.
- **Maintainability:** reusable components, centralized content data, consistent CSS tokens, and clear setup scripts.
- **SEO:** meaningful document title and description, canonical URL placeholder, social preview metadata placeholders, and heading hierarchy.
- **Privacy:** no analytics, tracking, or form data collection by default.

## 7. Design requirements

- Dark background in black/charcoal shades, readable white headings and gray body copy.
- Blue/purple gradient used sparingly for emphasis and calls to action.
- Modern, readable typography; comfortable line lengths and spacing.
- Professional portrait with crop that keeps the face visible.
- Consistent project cards and section hierarchy.
- Subtle transitions only; honor `prefers-reduced-motion`.
- See `DESIGN_DOCUMENTATION.md` for tokens, responsive behavior, and component direction.

## 8. Content accuracy and placeholders

Use `CONTENT_DOCUMENTATION.md` as the source of approved copy. Use a consistent visible placeholder format for values awaiting confirmation, for example `[EDITABLE: repository URL]`. In code, keep placeholders in a central data file and render a link only when it is a valid, non-placeholder URL. Do not expose raw bracket placeholders in polished UI; hide missing optional elements or label a detail as “Details to be added” when an explicit placeholder is necessary.

## 9. Acceptance criteria

- All required sections appear in a coherent single-page portfolio.
- Supplied identity, contact, employment, education, certification, skills, and project titles are accurate.
- No fabricated project implementation details, RINL duties, statistics, or qualifications appear.
- The supplied photo slot and resume/project/certificate placeholders are editable.
- Navigation, anchor actions, email, phone, GitHub, and LinkedIn work.
- Layout is usable at narrow mobile, tablet, and desktop widths; keyboard focus is visible.
- No broken or misleading contact form behavior exists.
- `npm run build` completes after implementation, and the generated site can be previewed and prepared for Vercel.
