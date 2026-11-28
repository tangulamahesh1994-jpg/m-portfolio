import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap, Github, Linkedin, Mail, Menu, Phone, X, Sparkles, ExternalLink } from 'lucide-react';

const projects = [
  { number: '01', title: 'Amazon Forest Website', repo: 'https://github.com/tangulamahesh1994-jpg/amazon-forest', type: 'Informational Website', text: 'An educational website concept exploring the Amazon rainforest and its ecosystems.', tone: 'green', icon: 'âœ³' },
  { number: '02', title: 'Aarogya Drishti', repo: 'https://github.com/tangulamahesh1994-jpg/aarogya-drishti', type: 'Digital Project', text: 'A health-related project. More details about its purpose and functionality can be added here.', tone: 'pink', icon: 'âœš' },
  { number: '03', title: 'Lost and Found Portal', repo: 'https://github.com/tangulamahesh1994-jpg/Lost-and-Found', type: 'Web Application', text: 'A portal concept for organizing lost-item and found-item reports in one place.', tone: 'orange', icon: 'âŒ•' },
  { number: '04', title: 'Araku Tourism Web Application', repo: 'https://github.com/tangulamahesh1994-jpg/Araku-tourism-', type: 'Tourism Web Application', text: 'A tourism website concept showcasing Araku Valley attractions and travel information.', tone: 'blue', icon: 'A' },
  { number: '05', title: 'Space Technology Web Application', repo: 'https://github.com/tangulamahesh1994-jpg/space-technology-', type: 'Space Technology', text: 'A web application concept exploring space technology, missions, and related information.', tone: 'violet', icon: 'S' },
];

const skillGroups = [
  { title: 'Languages', skills: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Frameworks & Libraries', skills: ['React.js'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js'] },
  { title: 'Database', skills: ['MongoDB'] },
  { title: 'Tools & Platforms', skills: ['Visual Studio Code', 'Git', 'GitHub'] },
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Experience', '#experience'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#home" aria-label="Tangula Mahesh home"><span className="brand-mark">M</span><span>mahesh<span className="brand-dot">.</span></span></a>
        <nav id="mobile-navigation" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Letâ€™s talk <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  </>;
}

function SectionTitle({ eyebrow, title, description }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

function App() {
  return <>
    <Header />
    <main id="main">
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="availability-dot" /> PORTFOLIO Â· 2026</div>
          <p className="hero-greeting">Hello, I'm</p>
          <h1>Tangula<br /><span>Mahesh.</span></h1>
          <p className="hero-role">Web Developer <i /> MERN Stack Developer</p>
          <p className="hero-intro">I build responsive, user-friendly digital experiences and enjoy turning ideas into practical web applications.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">View my work <ArrowRight size={17} /></a><a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} /></a></div>
          <div className="hero-socials"><a href="https://github.com/tangulamahesh1994-jpg" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a><span className="social-separator" /><a href="https://www.linkedin.com/in/mahesh-babu-176b56433" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="hero-visual" aria-label="Portrait of Tangula Mahesh">
          <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
          <div className="portrait-frame"><img src="/images/mahesh-profile.jpg" alt="Portrait of Tangula Mahesh" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.hidden = false; }} /><div className="portrait-fallback" hidden><span className="fallback-initials">TM</span><span>Portrait photo</span></div></div>
          <div className="visual-caption">VISAKHAPATNAM, INDIA <span>âœ³</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        <div className="hero-index">01 <span /> 05</div>
      </section>

      <section className="about section-shell section-block" id="about">
        <SectionTitle eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span>Developer by choice.</span></>} />
        <div className="about-grid"><div className="about-copy"><p className="large-copy">Iâ€™m a web developer who enjoys creating thoughtful, easy-to-use websites and applications.</p><p>My current toolkit spans the frontend and backend â€” from shaping interfaces with HTML, CSS and React to working with Node.js, Express.js and MongoDB. I enjoy learning, solving practical problems, and making digital experiences that feel clear and useful.</p><div className="language-line"><span>LANGUAGES</span><div><b>English</b><i /> <b>Telugu</b><i /> <b>Hindi</b></div></div></div>
          <div className="about-note"><div className="note-icon"><Sparkles size={20} /></div><span className="eyebrow">WHAT DRIVES ME</span><p>Staying curious, learning continuously, and building things that make everyday tasks a little easier.</p><a href="#contact">Letâ€™s connect <ArrowUpRight size={15} /></a></div></div>
      </section>

      <section className="experience section-shell section-block" id="experience">
        <SectionTitle eyebrow="THE JOURNEY SO FAR" title={<>Experience &<br /><span>Education.</span></>} description="A foundation built through study and professional experience." />
        <div className="journey-list">
          <article className="journey-item"><div className="journey-icon"><BriefcaseBusiness size={19} /></div><div className="journey-main"><span className="eyebrow">PROFESSIONAL EXPERIENCE</span><h3>Graduate Apprentice Trainee</h3><p className="journey-org">Rashtriya Ispat Nigam Limited <span>(RINL)</span></p><p className="journey-meta">Full-time <i /> Visakhapatnam, Andhra Pradesh, India</p></div><div className="journey-date">Jan 2018 â€” Jan 2019</div></article>
          <article className="journey-item"><div className="journey-icon"><GraduationCap size={20} /></div><div className="journey-main"><span className="eyebrow">EDUCATION</span><h3>Civil Engineering</h3><p className="journey-org">Helapuri Institute of Technology & Science, Eluru</p><p className="journey-meta">JNTUK <i /> June 2012 â€” May 2016</p></div><div className="journey-date">68%</div></article>
        </div>
      </section>

      <section className="skills section-shell section-block" id="skills">
        <SectionTitle eyebrow="TOOLS OF THE TRADE" title={<>My technical<br /><span>toolkit.</span></>} description="Technologies Iâ€™ve studied and worked with." />
        <div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-number">0{index + 1}</span><Code2 size={17} /></div><h3>{group.title}</h3><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
        <div className="coding-note"><div className="coding-icon">&lt;/&gt;</div><div><span className="eyebrow">KEEPING THE LOGIC SHARP</span><p>Solved <strong>35 JavaScript problems</strong> on <a href="https://www.careerezi.com/u/mahesh" target="_blank" rel="noopener noreferrer">CareerEzi</a>.</p></div><a href="https://github.com/tangulamahesh1994-jpg" target="_blank" rel="noreferrer" aria-label="Visit GitHub"><ArrowUpRight size={18} /></a></div>
      </section>

      <section className="projects section-shell section-block" id="projects">
        <div className="projects-heading"><SectionTitle eyebrow="SELECTED WORK" title={<>Ideas taking<br /><span>shape.</span></>} description="A few projects from my learning and building journey." /><span className="project-count">05 <i>PROJECTS</i></span></div>
        <div className="project-grid">
          {projects.map((project) => (
            <a className={`project-card tone-${project.tone}`} key={project.number} href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} on GitHub`}>
              <div className="project-art"><div className="art-grid" /><div className="project-art-icon">{project.icon}</div><span className="project-art-number">{project.number}</span><span className="art-orb" /></div>
              <div className="project-card-content">
                <div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.text}</p>
                <div className="project-card-bottom"><span>PROJECT CONCEPT</span><span className="project-card-action"><span>Visit GitHub</span><span className="project-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span></span></div>
              </div>
            </a>
          ))}
        </div>
        <p className="project-footnote"><span>âœ³</span> Project descriptions and functionality can be updated as details are confirmed.</p>
      </section>

      <section className="certifications section-shell section-block" id="certifications">
        <SectionTitle eyebrow="LEARNING IN PROGRESS" title={<>Keep learning.<br /><span>Keep growing.</span></>} description="Courses completed with Infosys." />
        <div className="cert-grid">
          <article className="cert-card">
            <div className="cert-logo">in<span>fosys</span></div>
            <div className="cert-details"><span className="eyebrow">CERTIFICATION</span><h3>Node.js Server</h3><p>Infosys Springboard <i /> 2026</p></div>
            <a className="cert-arrow" href="/certificates/nodejs-server-certificate.pdf" target="_blank" rel="noopener noreferrer" aria-label="View Node.js Server certificate PDF"><ExternalLink size={16} /></a>
          </article>
          <article className="cert-card">
            <div className="cert-logo">in<span>fosys</span></div>
            <div className="cert-details"><span className="eyebrow">CERTIFICATION</span><h3>MongoDB</h3><p>Infosys Springboard <i /> November 2026</p></div>
            <a className="cert-arrow" href="/certificates/mongodb-certificate.pdf" target="_blank" rel="noopener noreferrer" aria-label="View MongoDB certificate PDF"><ExternalLink size={16} /></a>
          </article>
        </div>
      </section>

      <section className="contact section-shell section-block" id="contact"><div className="contact-panel"><div className="contact-decoration" /><div className="contact-copy"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Letâ€™s make<br /><span>something useful.</span></h2><p>Iâ€™m always interested in learning about new ideas and opportunities. Feel free to reach out.</p><a className="button button-primary" href="mailto:tangulamahesh1994@gmail.com">Say hello <ArrowUpRight size={17} /></a></div><div className="contact-details"><a href="mailto:tangulamahesh1994@gmail.com"><span className="contact-icon"><Mail size={17} /></span><span><small>EMAIL ME</small>tangulamahesh1994@gmail.com</span><ArrowUpRight size={15} /></a><a href="tel:+918985686307"><span className="contact-icon"><Phone size={17} /></span><span><small>CALL ME</small>8985686307</span><ArrowUpRight size={15} /></a><div className="contact-social"><a href="https://github.com/tangulamahesh1994-jpg" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/in/mahesh-babu-176b56433" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a></div></div></div></section>
    </main>
    <footer className="site-footer"><div className="footer-inner"><a className="brand" href="#home"><span className="brand-mark">M</span><span>mahesh<span className="brand-dot">.</span></span></a><span className="footer-note">Designed & built with curiosity.</span><span className="footer-copy">Â© {new Date().getFullYear()} Tangula Mahesh</span><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a></div></footer>
  </>;
}

export default App;
