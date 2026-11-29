const services = [
  {
    num: "PILLAR 01",
    title: "Web Engineering",
    subtitle: "Shopify & Custom Dev",
    items: [
      "Custom Shopify Theme Development (Liquid/JSON)",
      "High-Performance Web Apps (Next.js/Vercel)",
      "Store Speed Optimization & Core Web Vitals",
    ],
  },
  {
    num: "PILLAR 02",
    title: "System Architecture",
    subtitle: "Automation",
    items: [
      "Custom Workflow Automation (n8n/Make)",
      "Inventory & Accounting Sync (3PL/ERP Integration)",
      "Automated Content Planning & Asset Management",
    ],
  },
  {
    num: "PILLAR 03",
    title: "Digital Presence",
    subtitle: "SMM & Branding",
    items: [
      "Brand Identity Creation & Rebranding",
      "AI-Assisted Content Strategy & Calendar",
      "Short-Form Video Production (Reels/TikTok)",
    ],
  },
];

const projects = [
  {
    title: "Base",
    tag: "Shopify + Automation",
    role: "SMM, Brand Identity Refinement, Website Overhaul & AI Automation",
    challenge:
      "An existing brand needed a modernized web presence, a cohesive social identity, and a solution for complex 3PL inventory data.",
    solution: [
      "Web: Complete Shopify website overhaul for better UX and speed.",
      "SMM: Refined brand identity across social platforms to match the new web aesthetic.",
      "Automation: Built an n8n workflow to sync their 3PL inventory system directly with Shopify, eliminating manual stock updates.",
    ],
    result: "A unified brand experience and a fully automated, error-free inventory management system.",
    shot: "Insert Screenshot of Base Homepage & Social Grid",
  },
  {
    title: "Letters by Paul",
    tag: "SMM + Brand Identity",
    role: "SMM & Brand Identity Rebuild. Niche: Custom Photo & Wall Frame Design (Multi-Frame Layouts)",
    challenge:
      "An existing brand with a disconnected visual identity. They needed to showcase complex multi-frame wall layouts in a way that was easy for customers to visualize on social media.",
    solution: [
      'SMM: Rebuilt the brand identity to focus on "Home Aesthetics" and "Visual Storytelling."',
      'Content: Created content specifically demonstrating how multiple frames look together on a wall, solving the customer\'s "imagination gap."',
    ],
    result: "A revitalized social media presence with increased engagement from homeowners and interior design enthusiasts.",
    shot: "Insert Screenshot of Letters by Paul Multi-Frame Layouts",
  },
  {
    title: "Jaja's Fruit Shop",
    tag: "Next.js + Vercel",
    role: "Full-Stack Digital Launch (Custom Web, SMM, & AI Automation). Tech Stack: Next.js hosted on Vercel (Not Shopify)",
    challenge: "A local business with no existing digital identity, website, or automated systems.",
    solution: [
      "Web: Built a custom, high-speed web application using Next.js and deployed on Vercel for maximum performance.",
      "SMM: Created a brand identity from scratch and launched social media channels to build local awareness.",
      "Automation: Developed n8n workflows to automate inventory tracking and basic accounting tasks, saving hours of manual entry.",
    ],
    result: "A complete digital transformation from zero to a fully operational, automated business with a custom-built web presence.",
    shot: "Insert Screenshot of Jaja's Vercel Web App & Social Media",
  },
  {
    title: "Pixel-Patch",
    tag: "Personal Project",
    role: "Founder & Lead Developer. Building a fully automated AI Marketing Agency from the ground up.",
    challenge: null,
    solution: [
      "Web: Creating this very portfolio on Vercel using Next.js.",
      'Automation: Developing the internal "ContentArchitect" system that handles everything from lead generation via forms to automated Google Drive folder creation, brand kit organization, and AI-driven content planning.',
      "SMM: Using these same tools to build the Pixel-Patch Facebook page and agency brand.",
    ],
    result: "To prove that a one-person agency can deliver enterprise-level results through smart automation.",
    resultLabel: "Goal",
    shot: "Insert Screenshot of your n8n Workflow or Facebook Page",
  },
];

const process = [
  { title: "Discovery", text: "Client fills out my automated Vercel Questionnaire." },
  { title: "Setup", text: "Systems automatically create their Google Drive structure & Brand Kit." },
  { title: "Strategy", text: "Automation generates a 30-day content calendar & detailed shooting guides." },
  { title: "Execution", text: "I capture raw footage, automated editing assistance, then scheduled posting." },
  { title: "Optimization", text: "Monthly analytics review, then the system plans next month's strategic pivot." },
];

const stack = ["Shopify", "Next.js", "Vercel", "Liquid", "JavaScript", "n8n", "Python", "Meta Ads"];

export default function Home() {
  return (
    <>
      <nav className="nav">
        <div className="container nav-inner">
          <img className="nav-logo" src="/logo-charcoal.svg" alt="Pixel-Patch" />
          <ul className="nav-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <header className="hero container">
        <img className="hero-logo" src="/logo-charcoal.svg" alt="Pixel-Patch logo" />
        <h1>I Build High-Performance Web Apps &amp; Automate Business Growth.</h1>
        <p className="sub">
          From custom Vercel deployments and Shopify development to AI-driven social media systems. I bridge the gap
          between technical engineering and brand visibility.
        </p>
        <div className="hero-divider" />
        <a className="btn btn-primary" href="#work">View Case Studies</a>
        <a className="btn btn-secondary" href="#contact">Start Your Onboarding</a>
      </header>

      <section id="services" className="section-alt">
        <div className="container">
          <div className="eyebrow">Services</div>
          <h2>The Growth Stack</h2>
          <div className="pillars">
            {services.map((s) => (
              <div className="pillar" key={s.title}>
                <div className="pillar-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p className="lead" style={{ textAlign: "left", fontSize: 14, marginBottom: 12 }}>{s.subtitle}</p>
                <ul>
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="container">
          <div className="eyebrow">Featured Projects</div>
          <h2>Case Studies</h2>
          <div className="cases">
            {projects.map((p) => (
              <article className="case" key={p.title}>
                <div className="case-head">
                  <h3>{p.title}</h3>
                  <span className="case-tag">{p.tag}</span>
                </div>
                <p className="role">{p.role}</p>
                <div className="case-grid">
                  <div className="shot">[{p.shot}]</div>
                  <div>
                    {p.challenge && (
                      <p><strong>Challenge:</strong> {p.challenge}</p>
                    )}
                    <p><strong>Solution:</strong></p>
                    <ul>
                      {p.solution.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                    <div className="case-result">
                      <strong>{p.resultLabel || "Result"}:</strong> {p.result}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section-alt">
        <div className="container">
          <div className="eyebrow">The Secret Sauce</div>
          <h2>My Automation Process</h2>
          <div className="steps">
            {process.map((step, i) => (
              <div className="step" key={step.title}>
                <div className="step-num">{i + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about">
        <div className="container about">
          <div className="about-card">
            <img src="/logo-charcoal.svg" alt="" />
            <div className="about-name">Patricia Ann E. Bagarra</div>
            <div className="about-role">Web Developer &amp; Automation Specialist</div>
          </div>
          <div>
            <h2>About Me</h2>
            <p className="bio">
              &ldquo;I&rsquo;m a developer who understands that code is only half the battle. I specialize in building
              e-commerce systems and custom web apps that not only look great but are powered by intelligent automation
              to drive real sales. Based in the Philippines, I work with global brands to streamline their digital
              presence.&rdquo;
            </p>
            <ul className="pills">
              {stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="section-alt contact">
        <div className="container">
          <div className="eyebrow">Contact / Onboarding</div>
          <h2>Ready to automate your growth?</h2>
          <p className="lead">
            Fill out the brief below. It will instantly trigger my system to prepare a custom onboarding folder for your
            brand.
          </p>
          <div className="form-embed">[Embed Your Vercel Form Here]</div>
        </div>
      </section>

      <footer>
        <img src="/logo-lavender-mist.svg" alt="Pixel-Patch" />
        <div>© {new Date().getFullYear()} Pixel-Patch · Patricia Ann E. Bagarra</div>
      </footer>
    </>
  );
}
