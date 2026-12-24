import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Layers3,
  Workflow,
  Database,
  Mail,
  Menu,
  X,
  CheckCircle2,
  Sparkles,
  BrainCircuit,
  Cloud,
  Bot,
  BriefcaseBusiness
} from 'lucide-react';

const currentProjects = [
  {
    name: 'AI-powered E-commerce Assistant',
    url: '#contact',
    type: 'AI Application Engineering',
    status: 'IN DEVELOPMENT',
    description:
      'Building an AI assistant for commerce stores using the OpenAI API and Python to support conversational e-commerce workflows. Claude API integration is planned for a later phase.',
  },
  {
    name: 'Mobile Must Have',
    url: 'https://mobilemusthave.com/',
    type: 'Shopify Plus · E-commerce',
    description:
      'Ongoing Shopify Plus engineering across custom themes, applications, backend functionality, Shopify Functions, discount logic, checkout extensions, integrations and analytics.',
  },
  {
    name: 'RoamLink',
    url: 'https://roamlink.com/',
    type: 'E-commerce · Connectivity',
    description:
      'Custom storefront and backend development, product experiences, integrations and ongoing technical improvements.',
  },
  {
    name: 'RV Mobile Internet',
    url: 'https://www.rvmobileinternet.com/',
    type: 'E-commerce · Content',
    description:
      'Ongoing development and technical support, including storefront functionality, integrations and e-commerce enhancements.',
  },
];

const pastProjects = [
  {
    name: 'Captain Soup',
    url: 'https://captainsoup.com/',
    description:
      'Built a custom bundle application for flexible bundle creation, multiple pricing options and ingredient-based product filters.',
  },
  {
    name: 'Scentco Inc.',
    url: 'https://scentcoinc.com/',
    description:
      'Integrated website and mobile app systems through APIs, including order data exchange and synchronisation.',
  },
  {
    name: 'ZQuiet',
    url: 'https://zquiet.com/',
    description:
      'Developed advanced custom features and integrated third-party services to extend e-commerce functionality.',
  },
  {
    name: 'Walls Need Love',
    url: 'https://wallsneedlove.com/',
    description:
      'Took over an existing project, resolved inherited technical issues and delivered core custom features.',
  },
  {
    name: 'Drake General Store',
    url: 'https://www.drakegeneralstore.ca/',
    description:
      'Developed a custom application and storefront features, including a voting feature for drafted products.',
  },
];

const skills = [
  {
    title: 'AI & Application Engineering',
    icon: <BrainCircuit />,
    items: [
      'Python (1 year)',
      'OpenAI API',
      'Claude API (planned)',
      'LLM integration',
      'Prompt design',
      'AI application development',
      'Viktor & Mimir AI agents',
      'Claude AI-assisted development',
    ],
  },
  {
    title: 'Frontend Engineering',
    icon: <Code2 />,
    items: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Shopify Liquid', 'Responsive UI'],
  },
  {
    title: 'Backend, APIs & Data',
    icon: <Database />,
    items: [
      'Node.js',
      'PHP',
      'GraphQL',
      'REST APIs',
      'Webhooks',
      'MySQL',
      'MongoDB',
      'Laravel (basic)',
    ],
  },
  {
    title: 'E-commerce Platforms',
    icon: <Layers3 />,
    items: [
      'Shopify Plus',
      'Custom Shopify apps',
      'Shopify Functions',
      'Checkout extensions',
      'Shopify Flow',
      'Recharge / subscriptions',
      'WordPress',
      'Magento',
    ],
  },
  {
    title: 'Cloud, DevOps & Quality',
    icon: <Cloud />,
    items: [
      'AWS',
      'Cloud hosting',
      'CI/CD workflows',
      'Deployment support',
      'Git / GitHub',
      'Playwright',
      'UI & API automation',
    ],
  },
  {
    title: 'Analytics & Optimisation',
    icon: <Workflow />,
    items: ['GA4', 'Google Tag Manager', 'PostHog', 'SEO', 'Performance optimisation', 'Production troubleshooting'],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return <>
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}>
        <span className="brand-mark">LK</span>
        <span>LAKSHMI KAUR<span className="brand-sub">FULL STACK · AI APPLICATION ENGINEER</span></span>
      </a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {[['About', '#about'], ['Expertise', '#expertise'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']].map(([label, href]) =>
          <a key={label} href={href} onClick={closeMenu}>{label}</a>
        )}
      </nav>
      <a className="top-cta" href="mailto:Laxmltgauri@gmail.com">Let's talk <ArrowUpRight size={15} /></a>
    </header>

    <main id="home">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> OPEN TO FULL STACK & AI APPLICATION ENGINEERING OPPORTUNITIES</div>
          <p className="hello">Hello, I'm Lakshmi Kaur.</p>
          <h1>I build intelligent<br /><span>digital applications</span><br />for real-world needs.</h1>
          <p className="hero-text">
            Senior Full Stack Developer with 10+ years of experience building web applications,
            e-commerce platforms, backend services and API integrations. Currently expanding into
            AI Application Engineering with Python and LLM-powered commerce solutions.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button secondary" href="mailto:Laxmltgauri@gmail.com">Get in touch <ArrowUpRight size={17} /></a>
          </div>
          <div className="hero-meta">
            <span><b>10+</b> years experience</span><i />
            <span><b>AI + Full Stack</b> engineering</span><i />
            <span><b>AWS</b> · DevOps exposure</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract AI and application engineering illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="code-window">
            <div className="window-head"><span /><span /><span /><small>ai-commerce.ts</small></div>
            <div className="code-lines">
              <p><em>01</em> <b>const</b> application = {'{'}</p>
              <p><em>02</em> &nbsp; focus: <i>'AI + Commerce'</i>,</p>
              <p><em>03</em> &nbsp; stack: [</p>
              <p><em>04</em> &nbsp;&nbsp; <i>'Python'</i>,</p>
              <p><em>05</em> &nbsp;&nbsp; <i>'OpenAI API'</i>,</p>
              <p><em>06</em> &nbsp;&nbsp; <i>'React + Node.js'</i></p>
              <p><em>07</em> &nbsp; ],</p>
              <p><em>08</em> &nbsp; mindset: <strong>'Build with purpose'</strong></p>
              <p><em>09</em> {'}'}</p>
            </div>
            <div className="window-foot"><span className="terminal-dot" /> Building useful applications<span className="cursor">_</span></div>
          </div>
          <div className="float-card card-shopify"><span className="float-icon"><Bot size={18} /></span><span><b>AI applications</b><small>LLM-powered workflows</small></span></div>
          <div className="float-card card-api"><Code2 size={18} /><span><b>Full stack + APIs</b><small>Connected systems</small></span></div>
          <div className="hero-glow" />
        </div>
        <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16} /></a>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="section-grid">
          <div><h2>Engineering with<br /><span>purpose & curiosity.</span></h2></div>
          <div className="about-copy">
            <p className="lead">I build practical digital products by combining full-stack engineering, e-commerce knowledge and emerging AI capabilities.</p>
            <p>
              I'm a Senior Full Stack Developer with 10+ years of experience across web development
              and e-commerce application engineering. My experience spans frontend interfaces,
              backend services, custom applications, APIs, integrations and production support.
            </p>
            <p>
              I have worked extensively with Shopify Plus and multi-store client environments,
              including client-side Shopify Admin access, technical implementation, troubleshooting
              and platform improvements. I also work directly with clients and guide junior developers.
            </p>
            <p>
              My current learning and project focus is AI Application Engineering: building an
              AI-powered e-commerce assistant with Python and the OpenAI API. Claude API integration
              is planned as a later phase.
            </p>
            <div className="about-tags">
              <span><CheckCircle2 /> Client collaboration</span>
              <span><CheckCircle2 /> Technical ownership</span>
              <span><CheckCircle2 /> AI-assisted engineering</span>
              <span><CheckCircle2 /> Junior developer mentoring</span>
            </div>
          </div>
        </div>
      </section>

      <section className="expertise section-wrap" id="expertise">
        <div className="section-kicker">02 / EXPERTISE</div>
        <div className="section-heading">
          <h2>Tools for the <span>work ahead.</span></h2>
          <p>AI application development, full-stack engineering, commerce platforms and reliable delivery.</p>
        </div>
        <div className="skill-grid">
          {skills.map((group) =>
            <article className="skill-card" key={group.title}>
              <div className="skill-icon">{group.icon}</div>
              <h3>{group.title}</h3>
              <div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          )}
        </div>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div>
        <div className="section-heading">
          <h2>Applications and projects<br /><span>built to solve problems.</span></h2>
          <p>Featured AI application work, current client projects and selected projects from my development career.</p>
        </div>
        <div className="project-label"><span className="label-line" /> FEATURED AI PROJECT <span className="label-note">In development</span></div>
        <div className="current-project-grid">
          {currentProjects.slice(0, 1).map((p, i) =>
            <article className="project-card current-card" key={p.name}>
              <div className="project-top"><span>AI</span><a href={p.url} aria-label="Contact about AI assistant"><ArrowUpRight /></a></div>
              <div className="project-symbol"><Sparkles size={28} /></div>
              <p className="project-type">{p.type} · {p.status}</p>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <a className="text-link" href="#contact">Discuss this project <ArrowUpRight size={14} /></a>
            </article>
          )}
        </div>
        <div className="project-label past-label"><span className="label-line" /> CURRENT CLIENT PROJECTS <span className="label-note">Ongoing work</span></div>
        <div className="current-project-grid">
          {currentProjects.slice(1).map((p, i) =>
            <article className="project-card current-card" key={p.name}>
              <div className="project-top"><span>0{i + 1}</span><a href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.name}`}><ArrowUpRight /></a></div>
              <div className="project-symbol">{['MMH', 'RL', 'RV'][i]}</div>
              <p className="project-type">{p.type}</p>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <a className="text-link" href={p.url} target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={14} /></a>
            </article>
          )}
        </div>
        <div className="project-label past-label"><span className="label-line" /> PAST PROJECTS <span className="label-note">Selected experience</span></div>
        <div className="past-project-grid">
          {pastProjects.map((p, i) =>
            <article className="past-project" key={p.name}>
              <div className="past-index">0{i + 1}</div>
              <div><h3>{p.name}</h3><p>{p.description}</p><a href={p.url} target="_blank" rel="noreferrer">View project <ArrowUpRight size={13} /></a></div>
            </article>
          )}
        </div>
      </section>

      <section className="experience section-wrap" id="experience">
        <div className="section-kicker">04 / EXPERIENCE</div>
        <div className="section-heading">
          <h2>Experience that <span>keeps evolving.</span></h2>
          <p>Professional experience across web development, e-commerce, application engineering and AI-assisted workflows.</p>
        </div>
        <div className="timeline">
          <article>
            <div className="timeline-date">JAN 2022 — PRESENT</div>
            <div className="timeline-main">
              <h3>Senior Software Engineer</h3><p className="company">Resourcifi Inc.</p>
              <p>
                Develop and maintain Shopify Plus themes, custom applications, checkout extensions
                and advanced e-commerce functionality. Build Shopify Functions and complex discount
                logic, backend application services, GraphQL and REST API integrations, webhooks and
                third-party connections. Contribute to customer account and subscription functionality,
                Shopify Flow automation, GA4, Google Tag Manager and PostHog tracking, and Playwright
                UI/API automation. Work directly with clients, manage client-side Shopify Admin and
                store configurations, investigate production issues, support AWS/cloud and CI/CD
                workflows, and guide junior developers through technical implementation and debugging.
              </p>
              <div className="timeline-tags"><span>Full-stack</span><span>Shopify Plus</span><span>Client ownership</span><span>Junior mentoring</span><span>AWS / CI/CD</span></div>
            </div>
          </article>
          <article>
            <div className="timeline-date">JUN 2021 — NOV 2021</div>
            <div className="timeline-main"><h3>Web Developer</h3><p className="company">Thor Solutions</p><p>Shopify website and theme development, custom e-commerce functionality, and frontend/backend implementation.</p></div>
          </article>
          <article>
            <div className="timeline-date">JAN 2019 — MAR 2020</div>
            <div className="timeline-main"><h3>Web Developer</h3><p className="company">AmelCS — Ameliorate Corporate Solutions Pvt. Ltd.</p><p>WordPress and Magento development, e-commerce customisation and full-stack website implementation.</p></div>
          </article>
          <article>
            <div className="timeline-date">DEC 2017 — JAN 2019</div>
            <div className="timeline-main"><h3>Web Developer</h3><p className="company">Webroot Technologies</p><p>WordPress and Magento development, e-commerce customisation, maintenance and troubleshooting.</p></div>
          </article>
          <article>
            <div className="timeline-date">2014 — 2017</div>
            <div className="timeline-main"><h3>Technical Support & Web Development</h3><p className="company">Self-employed</p><p>Website development and technical support for client requirements.</p></div>
          </article>
        </div>
      </section>

      <section className="ai-section section-wrap">
        <div className="ai-panel">
          <div className="ai-icon"><Sparkles /></div>
          <div>
            <div className="section-kicker">AI TOOLS & AGENT-ASSISTED ENGINEERING</div>
            <h2>Human judgement.<br /><span>AI-accelerated workflows.</span></h2>
            <p>
              Hands-on experience working with Viktor and Mimir AI employees/agents in technical
              and client project workflows. I also use Claude-based AI tools for codebase
              understanding, technical investigations, issue analysis, implementation planning,
              debugging and documentation. I apply engineering judgement to validate outputs,
              test changes and maintain production quality.
            </p>
          </div>
          <div className="ai-stamp">BUILD<br />SMARTER<span>✦</span></div>
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-kicker">05 / CONTACT</div>
        <div className="contact-inner">
          <div><h2>Have a good project<br />in <span>mind?</span></h2><p>Open to discussing Senior Full Stack Developer, Software Engineer, AI Application Engineer and e-commerce application engineering opportunities, including international roles.</p></div>
          <div className="contact-links">
            <a href="mailto:Laxmltgauri@gmail.com"><Mail /> Laxmltgauri@gmail.com <ArrowUpRight /></a>
<a href="https://www.linkedin.com/in/lakshmi-kaur-55a767181" target="_blank" rel="noreferrer">
  <BriefcaseBusiness /> Connect on LinkedIn <ArrowUpRight />
</a>

<a href="https://github.com/Gauri892" target="_blank" rel="noreferrer">
  <Code2 /> GitHub profile <ArrowUpRight />
</a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <a className="brand" href="#home"><span className="brand-mark">LK</span><span>LAKSHMI KAUR<span className="brand-sub">SENIOR FULL STACK · AI APPLICATION ENGINEER</span></span></a>
      <p>Designed & built with care. © {new Date().getFullYear()} Lakshmi Kaur.</p>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
    </footer>
  </>;
}

export default App;
