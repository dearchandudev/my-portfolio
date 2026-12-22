const { useEffect, useState } = React;

const GITHUB_USERNAME = "dearchandudev";
const EXCLUDED_REPOS = [
  "portfolio",
  "my-portfolio",
  "dearchandudev",
  "practice",
  "tourish-project",
  "tourish"
];

// Featured base projects (automatically matched with GitHub repos if pushed with similar names)
const FEATURED_PROJECTS = [
  {
    name: "Pollution in India",
    matchKeys: ["pollution"],
    summary: "An informative look at pollution across India and its impact on people and the environment.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: "◉",
    theme: "pollution",
    live: "",
    github: ""
  },
  {
    name: "Smart Hospitals",
    matchKeys: ["hospital"],
    summary: "A healthcare concept designed to help people find nearby hospitals and essential care.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: "✚",
    theme: "hospital",
    live: "https://smart-hospital-tsof.netlify.app",
    github: ""
  },
  {
    name: "Aarogya Dhristi",
    matchKeys: ["arogya", "aarogya"],
    summary: "An oral health awareness project exploring early detection of oral cancer.",
    tech: ["Python", "AI / ML"],
    icon: "⌬",
    theme: "aarogya",
    live: "",
    github: ""
  }
];

const CARD_THEMES = [
  { theme: "pollution", icon: "◉" },
  { theme: "hospital", icon: "✚" },
  { theme: "aarogya", icon: "⌬" }
];

const SKILLS = [
  { name: "HTML", icon: "5", detail: "Structure" },
  { name: "CSS", icon: "✳", detail: "Visual design" },
  { name: "JavaScript", icon: "JS", detail: "Interactivity" },
  { name: "Python", icon: "Py", detail: "Programming" },
  { name: "AI / ML", icon: "⌘", detail: "Intelligent ideas" }
];

const NAV_ITEMS = [
  ["Home", "home"],
  ["About Me", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"]
];

function formatRepoTitle(repoName) {
  return repoName
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function ProjectCard({ project, index }) {
  const tiltCard = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${x * 7}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${y * -7}deg`);
  };
  const resetTilt = (event) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article className={`project-card tilt-card reveal ${project.theme}`} style={{ "--delay": `${index * 100}ms` }} onPointerMove={tiltCard} onPointerLeave={resetTilt}>
      <div className="project-art" aria-hidden="true">
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />
        <span className="project-symbol">{project.icon}</span>
        <span className="art-caption">PROJECT / {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="project-content">
        <div className="project-heading">
          <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{project.name}</h3>
        </div>
        <p>{project.summary}</p>
        <div className="tag-list">{project.tech.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        <div className="project-links">
          {project.live
            ? <a className="text-link" href={project.live} target="_blank" rel="noreferrer">Live Demo <span>↗</span></a>
            : <button className="text-link unavailable" type="button" disabled title="Add a Website URL in your GitHub repo settings">Live Demo <span>↗</span></button>}
          {project.github
            ? <a className="text-link secondary-link" href={project.github} target="_blank" rel="noreferrer">GitHub Source Code <span>↗</span></a>
            : <button className="text-link secondary-link unavailable" type="button" disabled title="Push this repo to GitHub to enable link">GitHub Source Code <span>↗</span></button>}
        </div>
      </div>
    </article>
  );
}

function LaptopScene() {
  const updateParallax = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 12}deg`);
    event.currentTarget.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * -10}deg`);
  };
  const resetParallax = (event) => {
    event.currentTarget.style.setProperty("--pointer-x", "0deg");
    event.currentTarget.style.setProperty("--pointer-y", "0deg");
  };

  return (
    <div className="scene-wrap" role="img" aria-label="Floating futuristic laptop illustration" onPointerMove={updateParallax} onPointerLeave={resetParallax}>
      <div className="scene-glow" />
      <div className="planet planet-left"><span /></div>
      <div className="planet planet-right"><span /></div>
      <div className="crystal crystal-one" />
      <div className="crystal crystal-two" />
      <div className="rocket" aria-hidden="true"><span>⌁</span></div>
      <div className="laptop-float">
        <div className="laptop">
          <div className="laptop-screen">
            <div className="screen-top"><span>PC / PORTFOLIO</span><span className="screen-status">● ONLINE</span></div>
            <div className="screen-title">Ideas into <b>interfaces.</b></div>
            <div className="screen-panels">
              <div className="screen-panel panel-violet"><span className="panel-icon">✧</span><b>Builds &<br />creations</b><small>01 — PROJECTS</small></div>
              <div className="screen-panel panel-blue"><span className="panel-icon">⌘</span><b>Knowledge<br />& skills</b><small>02 — TOOLKIT</small></div>
              <div className="screen-panel panel-pink"><span className="panel-icon">◎</span><b>About the<br />developer</b><small>03 — PROFILE</small></div>
            </div>
            <div className="screen-footer"><i /><i /><i /><i /><span>SCROLL TO EXPLORE</span></div>
          </div>
          <div className="laptop-base"><span className="keyboard" /><span className="trackpad" /></div>
        </div>
      </div>
      <div className="scene-label label-left"><span>✦</span> CREATIVITY / 001</div>
      <div className="scene-label label-right">DESIGNING THE FUTURE <span>↗</span></div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedRole, setTypedRole] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [projects, setProjects] = useState(FEATURED_PROJECTS);
  const [syncStatus, setSyncStatus] = useState("Syncing latest projects from GitHub...");

  useEffect(() => {
    const fullText = "Web Developer";
    let typeTimer;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedRole(fullText);
    } else {
      let index = 0;
      typeTimer = window.setInterval(() => {
        index += 1;
        setTypedRole(fullText.slice(0, index));
        if (index >= fullText.length) window.clearInterval(typeTimer);
      }, 105);
    }
    const loadTimer = window.setTimeout(() => setLoaded(true), 500);

    return () => {
      if (typeTimer) window.clearInterval(typeTimer);
      window.clearTimeout(loadTimer);
    };
  }, []);

  // Fetch public GitHub repositories automatically
  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=15`)
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API limit or network issue");
        return res.json();
      })
      .then((repos) => {
        if (!Array.isArray(repos)) return;

        const cleanRepos = repos.filter((repo) => {
          const repoName = repo.name.toLowerCase();
          const isExcluded = EXCLUDED_REPOS.some(
            (blocked) => repoName === blocked || repoName.includes(blocked)
          );
          return !repo.fork && !isExcluded;
        });

        const matchedRepoIds = new Set();

        // 1. Enrich featured projects if a matching GitHub repo exists
        const updatedFeatured = FEATURED_PROJECTS.map((item) => {
          const match = cleanRepos.find((repo) =>
            item.matchKeys.some((key) => repo.name.toLowerCase().includes(key))
          );
          if (match) {
            matchedRepoIds.add(match.id);
            return {
              ...item,
              summary: match.description || item.summary,
              github: match.html_url,
              live: match.homepage || item.live
            };
          }
          return item;
        });

        // 2. Append any new GitHub repos pushed to the account
        const dynamicRepos = cleanRepos
          .filter((repo) => !matchedRepoIds.has(repo.id))
          .map((repo, idx) => {
            const style = CARD_THEMES[(updatedFeatured.length + idx) % CARD_THEMES.length];
            const techTags = [];
            if (repo.language) techTags.push(repo.language);
            if (Array.isArray(repo.topics)) {
              repo.topics.slice(0, 3).forEach((topic) => {
                if (!techTags.includes(topic)) techTags.push(topic);
              });
            }
            if (techTags.length === 0) techTags.push("GitHub Project");

            return {
              name: formatRepoTitle(repo.name),
              summary:
                repo.description ||
                "Built and pushed to GitHub — click below to explore the source code and implementation.",
              tech: techTags,
              icon: style.icon,
              theme: style.theme,
              live: repo.homepage || "",
              github: repo.html_url
            };
          });

        setProjects([...updatedFeatured, ...dynamicRepos]);
        setSyncStatus(`Live synced with GitHub (@${GITHUB_USERNAME}) — new pushes appear automatically.`);
      })
      .catch(() => {
        setSyncStatus("Project links sync automatically from GitHub.");
      });
  }, []);

  // Re-run reveal observer whenever projects update
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => revealObserver.observe(element));

    return () => revealObserver.disconnect();
  }, [projects]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site-shell ${loaded ? "site-loaded" : ""}`}>
      <div className="loader" aria-hidden="true"><span className="loader-mark">PC<span>.</span></span><span className="loader-line" /></div>
      <div className="space-background" aria-hidden="true">
        <div className="star-field stars-a" /><div className="star-field stars-b" /><div className="nebula nebula-one" /><div className="nebula nebula-two" />
        {Array.from({ length: 16 }, (_, i) => <span className={`particle particle-${i + 1}`} key={i} />)}
      </div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Purna Chandrudu home">PC<span>.</span></a>
        <button className={`menu-toggle ${menuOpen ? "menu-open" : ""}`} type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
          {NAV_ITEMS.map(([label, id], index) => <a className={index === 0 ? "nav-active" : ""} href={`#${id}`} onClick={closeMenu} key={id}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> WEB DEVELOPER &amp; CREATIVE BUILDER <span className="eyebrow-line" /></div>
            <p className="hero-intro">HELLO, I’M</p>
            <h1>Pothuru Purna<br /><span>Chandrudu</span><i className="title-star">✳</i></h1>
            <div className="role-line"><span className="role-prefix">I’m a</span><span className="typed-role">{typedRole}</span><span className="typing-cursor">|</span></div>
            <p className="hero-description">I build thoughtful digital experiences that bring ideas to life — blending clean code, curious thinking, and a little cosmic imagination.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="resume.docx" download="Pothuru-Purna-Chandrudu-Resume.docx"><span>Download resume</span><span className="button-icon">↓</span></a>
              <a className="button button-quiet" href="#projects"><span className="play-icon">↘</span> View projects</a>
              <a className="button button-quiet" href="#contact"><span className="play-icon">↗</span> Contact me</a>
            </div>
            <div className="hero-social"><span>FIND ME IN THE UNIVERSE</span><a href="https://github.com/dearchandudev" target="_blank" rel="noreferrer" aria-label="GitHub profile">GH ↗</a><a href="https://www.linkedin.com/in/pothuru-purnachandrudu-077732429/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">in ↗</a></div>
          </div>
          <LaptopScene />
          <a className="scroll-cue" href="#about"><span className="scroll-line" /> SCROLL TO DISCOVER</a>
          <span className="hero-coordinate">PERSONAL PORTFOLIO &nbsp;·&nbsp; 001</span>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-kicker reveal"><span>01 / A LITTLE ABOUT ME</span><span className="kicker-rule" /></div>
          <div className="about-layout">
            <div className="section-heading reveal"><p className="mini-label">THE PERSON BEHIND THE PIXELS</p><h2>Curious by nature.<br /><span>Developer by choice.</span></h2></div>
            <div className="about-copy reveal"><p>I’m <strong>Pothuru Purna Chandrudu</strong>, a web developer and Computer Science graduate who enjoys turning complex ideas into approachable digital experiences.</p><p>From crafting responsive interfaces to exploring what AI and machine learning can make possible, I’m always learning, experimenting, and looking for a better way to build.</p><a className="inline-link" href="#contact">A little more about me <span>↗</span></a></div>
          </div>
          <div className="about-facts reveal"><div><span className="fact-number">05</span><span className="fact-label">CORE SKILLS</span></div><div><span className="fact-number">01</span><span className="fact-label">CURIOUS MIND</span></div><div><span className="fact-number">∞</span><span className="fact-label">THINGS TO LEARN</span></div><div className="fact-note"><span className="status-dot" /> BUILT WITH CURIOSITY &amp; CODE</div></div>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="section-kicker reveal"><span>02 / MY TOOLKIT</span><span className="kicker-rule" /></div>
          <div className="section-heading reveal"><p className="mini-label">TOOLS OF THE TRADE</p><h2>Built on curiosity.<br /><span>Powered by code.</span></h2><p className="heading-copy">A growing toolkit for bringing useful, good-looking ideas to the web.</p></div>
          <div className="skills-grid">{SKILLS.map((skill, index) => <article className="skill-card reveal" style={{ "--delay": `${index * 80}ms` }} key={skill.name}><div className={`skill-icon skill-icon-${index}`}>{skill.icon}</div><div><h3>{skill.name}</h3><p>{skill.detail}</p></div><span className="skill-arrow">↗</span></article>)}</div>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-kicker reveal"><span>03 / SELECTED WORK</span><span className="kicker-rule" /></div>
          <div className="projects-heading reveal"><div className="section-heading"><p className="mini-label">A FEW THINGS I’VE BEEN BUILDING</p><h2>Ideas, meet <span>execution.</span></h2></div><span className="project-count">{String(projects.length).padStart(2, "0")} <i>— PROJECTS</i></span></div>
          <div className="projects-grid">{projects.map((project, index) => <ProjectCard project={project} index={index} key={`${project.name}-${index}`} />)}</div>
          <p className="projects-note reveal"><span>✳</span> {syncStatus}</p>
        </section>

        <section className="experience section-wrap" id="experience">
          <div className="section-kicker reveal"><span>04 / THE JOURNEY</span><span className="kicker-rule" /></div>
          <div className="experience-layout">
            <div className="section-heading reveal"><p className="mini-label">WHERE I’VE GROWN</p><h2>Learning by<br /><span>doing the work.</span></h2></div>
            <article className="timeline-card reveal"><div className="timeline-marker"><span /></div><div className="timeline-top"><span className="timeline-type">PROFESSIONAL EXPERIENCE</span><span className="timeline-date">APR 2024 — MAR 2026</span></div><h3>Senior Associate</h3><p className="timeline-company">WNS</p><p className="timeline-description">Worked as a Senior Associate in data entry, building professional, communication, and problem-solving experience.</p><span className="timeline-current"><i /> EXPERIENCE</span></article>
          </div>
        </section>

        <section className="education section-wrap" id="education">
          <div className="section-kicker reveal"><span>05 / THE FOUNDATION</span><span className="kicker-rule" /></div>
          <div className="education-layout">
            <div className="section-heading reveal"><p className="mini-label">A FOUNDATION IN COMPUTING</p><h2>Good things start<br /><span>with the basics.</span></h2></div>
            <div className="education-list">
              <article className="education-card reveal"><div className="education-emblem">AU<span>✳</span></div><div><span className="timeline-type">BACHELOR’S DEGREE · 2023</span><h3>B.Sc. Computer Science</h3><p>Andhra University</p></div><span className="education-arrow">↗</span></article>
              <article className="education-card reveal"><div className="education-emblem">JC<span>✳</span></div><div><span className="timeline-type">INTERMEDIATE · 2020</span><h3>Intermediate</h3><p>AP SW E Junior College</p></div><span className="education-arrow">↗</span></article>
              <article className="education-card reveal"><div className="education-emblem">SS<span>✳</span></div><div><span className="timeline-type">SSC · 2018</span><h3>Secondary School Certificate</h3><p>St. Ann’s School</p></div><span className="education-arrow">↗</span></article>
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-orbit orbit-contact-one" /><div className="contact-orbit orbit-contact-two" />
          <div className="section-kicker reveal"><span>06 / YOUR TURN</span><span className="kicker-rule" /></div>
          <div className="contact-content reveal"><p className="mini-label">HAVE A GOOD ONE IN MIND?</p><h2>Let’s make<br /><span>something matter.</span></h2><p className="contact-intro">Have a project, opportunity, or idea to explore? I’d be glad to hear from you.</p><a className="button button-primary contact-button" href="mailto:purnachandrudupothuru@gmail.com"><span>Start a conversation</span><span className="button-icon">↗</span></a></div>
          <div className="contact-links reveal"><a href="mailto:purnachandrudupothuru@gmail.com"><span>EMAIL</span><b>purnachandrudupothuru@gmail.com</b><i>↗</i></a><a href="https://github.com/dearchandudev" target="_blank" rel="noreferrer"><span>GITHUB</span><b>github.com/dearchandudev</b><i>↗</i></a><a href="https://www.linkedin.com/in/pothuru-purnachandrudu-077732429/" target="_blank" rel="noreferrer"><span>LINKEDIN</span><b>Connect professionally</b><i>↗</i></a></div>
        </section>
      </main>

      <footer className="site-footer"><a className="brand" href="#home">PC<span>.</span></a><span>MADE WITH CURIOSITY <i>✳</i> © {new Date().getFullYear()} PURNA CHANDRUDU</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);