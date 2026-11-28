# Design Documentation

## 1. Design direction

Create a premium, restrained portfolio with a dark charcoal foundation and blue-to-violet accents. Keep the interface professional and content-led. Use generous spacing, clear typography, a strong hero, one prominent portrait, and consistent project cards. Avoid excessive glow, busy gradients, decorative motion, and oversized skill meters.

The supplied reference image is the portrait in the user request. Preserve the original photo; crop with `object-fit: cover` and an adjustable `object-position` so the face is centered. The file is not currently in the repository; intended path: `public/images/mahesh-profile.jpg`.

## 2. Design tokens

Suggested starting tokens (tune after visual review):

```css
:root {
  color-scheme: dark;
  --color-bg: #080a10;
  --color-surface: #10131c;
  --color-surface-raised: #171b27;
  --color-border: #262c3b;
  --color-text: #f5f7fb;
  --color-text-muted: #a8b0c0;
  --color-text-subtle: #7f899d;
  --color-blue: #5c8dff;
  --color-purple: #a477ff;
  --gradient-accent: linear-gradient(110deg, #5c8dff 0%, #a477ff 100%);
  --color-focus: #b9caff;
  --radius-card: 1rem;
  --radius-pill: 999px;
  --content-width: 72rem;
  --section-space: clamp(4rem, 8vw, 7rem);
}
```

Check text contrast against actual rendered surfaces; muted colors must still remain readable. Use the gradient for small highlights, borders, or primary action emphasis, not body text.

## 3. Typography

- Use a modern sans-serif such as Inter or a system stack (`Inter, ui-sans-serif, system-ui, sans-serif`). External font loading is optional; provide system fallbacks.
- Body: 1rem base with 1.6–1.75 line height.
- Hero name: responsive `clamp(2.5rem, 6vw, 4.8rem)`, compact line height.
- Section headings: `clamp(1.8rem, 4vw, 2.6rem)`.
- Body copy maximum line length: about 65–75 characters.
- Do not use all caps for long content or low-contrast thin fonts.

## 4. Layout and responsive breakpoints

Use a centered content container capped near 72rem, with fluid side padding. Suggested breakpoints:

| Range | Layout behavior |
|---|---|
| 320–639px | Single column; compact header/menu; stack hero; cards full width |
| 640–899px | Two-column card grids where content permits; hero may remain stacked |
| 900–1199px | Wider two-column hero and experience/project layouts |
| 1200px+ | Full desktop spacing; content remains constrained to readable width |

Breakpoints are starting values, not rigid device assumptions. Use CSS grid/flex and content-driven wrapping. Ensure no horizontal scrolling at 320px.

## 5. Page layout

### Navigation

Sticky or fixed top navigation with a subtle translucent charcoal surface and border. Brand label: “Mahesh” or “Tangula Mahesh”. Desktop shows section links and a contact action. Mobile uses a real button with `aria-expanded`, `aria-controls`, and a labeled menu. Provide a skip link before navigation.

### Hero

Two-column on desktop: text and CTAs on one side, portrait on the other. On smaller screens, stack with text first. Show a small eyebrow such as “Portfolio” only if it improves clarity; do not add unsupported location or availability claims. Use the exact requested title and greeting. The portrait can sit in a rounded rectangle or softly framed shape; avoid aggressive distortion or filters.

### Content sections

- Alternate simple text blocks and surface cards to create rhythm without changing the dark theme.
- About: concise summary plus languages.
- Experience and Education: readable timeline or compact cards, preserving dates verbatim.
- Skills: grouped labels/chips, not proficiency bars.
- Projects: responsive card grid with title, neutral proposed description, technology label only when configured, and links only where valid.
- Certifications: two compact cards, with optional certificate image/verification details hidden until supplied.
- Coding profiles: GitHub and LinkedIn links plus the CareerEzi problem-solving statement. Show CareerEzi URL only after it is supplied.
- Contact: email and phone actions with a simple invitation.
- Footer: name, social links, copyright year generated at runtime, and a “Back to top” link.

## 6. Components and visual behavior

- **Button/LinkButton:** clear primary and secondary variants; visible hover, active, and focus states.
- **SectionHeading:** consistent eyebrow (optional), heading, and short intro.
- **SkillGroup:** category heading and simple list of technologies.
- **ProjectCard:** image region with fixed aspect ratio and graceful no-image state; title, approved summary, and available actions.
- **TimelineItem:** role/degree, organization, location or university, date text, optional verified detail.
- **CertificationCard:** organization, course, date, and optional credential action.
- **SocialLink:** descriptive accessible name; use text labels if icon-only labels are not reliable.

Use small opacity/transform transitions (roughly 150–250ms) for hover and entrance states. Avoid scroll-jacking and animation that blocks content. Under `prefers-reduced-motion: reduce`, remove nonessential motion and smooth scrolling.

## 7. Imagery and icons

- Use the supplied profile photo at `public/images/mahesh-profile.jpg` once available.
- Use project images only when actual screenshots are supplied. Until then, use neutral, attractive fallback art (CSS shapes or labeled placeholder) without implying it is an actual screenshot.
- Compress images and specify width/height or aspect ratio to prevent layout shifts.
- Use inline SVGs or a small icon package if needed; every icon-only control needs an accessible name.

## 8. Accessibility and interaction

- Use `header`, `nav`, `main`, `section`, and `footer` landmarks with one `h1` and ordered headings.
- Add a “Skip to content” link.
- Ensure menu and any dialog can be operated with a keyboard and have managed focus.
- Use `:focus-visible` styles with sufficient contrast.
- Give portrait alt text: “Portrait of Tangula Mahesh” (adjust only if a different asset is used).
- Decorative background elements must be hidden from assistive technology.
- Do not encode meaning with color alone.
- Maintain comfortable tap targets, ideally around 44px for primary controls.

## 9. Responsive and visual QA guidance

Review at 320px, 375px, 768px, 1024px, and 1440px widths. Verify menu wrapping, portrait crop, card stacking, footer, focus ring, readable contrast, browser zoom, and reduced motion. These are implementation review steps, not claims that verification has already occurred.
