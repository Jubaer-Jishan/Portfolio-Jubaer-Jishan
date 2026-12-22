import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  siTypescript,
  siJavascript,
  siPython,
  siCplusplus,
  siPhp,
  siOpenjdk,
  siDotnet,
  siNestjs,
  siLaravel,
  siOpenapiinitiative,
  siReact,
  siNextdotjs,
  siHtml5,
  siCss,
  siMysql,
  siPostgresql,
  siRedis,
  siGit,
  siGithubactions,
  siDocker,
  siLinux,
  siVercel,
  siDigitalocean,
  siOllama,
  siOpenrouter,
  siGooglegemini,
  siClaude,
  siN8n,
  siChartdotjs,
  siTypeorm,
  siGithub,
} from "simple-icons";
import "./style.css";
import { useFx } from "./fx";
const MAIL = "connect.jubaerjishan@gmail.com",
  GH = "https://github.com/Jubaer-Jishan",
  IN = "https://www.linkedin.com/in/jubaer-jishan/";
const P = [
  {
    n: "RestroTrack",
    s: "Multi-branch restaurant management and POS",
    t: ["C#", ".NET Framework", "SQL Server", "PHP", "REST APIs"],
    b: [
      "Offline-first, two-way local-to-cloud sync",
      "Concurrent POS billing and multi-kitchen KOT printing",
      "Multi-branch operations with local database support",
    ],
    f: [
      "POS terminals with local DB",
      "Two-way sync engine",
      "Cloud API and SQL Server",
      "Kitchen KOT printers",
    ],
  },
  {
    n: "JARVIS AI",
    s: "Multi-agent orchestration and local PC HUD",
    t: [
      "Next.js",
      "Python",
      "Hermes Agent",
      "Ollama",
      "OpenRouter",
      "Gemini API",
    ],
    b: [
      "Specialist agents for research, lead generation, content auditing and automation",
      "Uses both local and cloud LLMs",
      "Telegram integration and a Windows PC bridge",
    ],
    f: [
      "Next.js HUD or Telegram",
      "Hermes orchestrator",
      "Local or cloud LLMs",
      "Agents and PC bridge",
    ],
  },
  {
    n: "PharmaTrack",
    s: "Pharmacy POS SaaS, in progress",
    t: ["Offline-first", "Cloud sync", "REST APIs", "Multi-tenant"],
    b: [
      "Local-first billing with box, strip and piece conversion",
      "Catalogue lookup and one-click generic alternatives",
      "Expiry return alerts and customer credit tracking",
    ],
    f: [
      "Offline billing terminal",
      "Local store and unit converter",
      "Background cloud sync",
      "Multi-tenant database",
    ],
  },
  {
    n: "Training Center",
    s: "Back-office management system",
    t: ["Next.js", "PHP", "MySQL", "Chart.js"],
    b: [
      "2,300+ student records and 15+ employee profiles",
      "Admission, certificates, job sheets and ZKTeco biometric attendance",
      "Finance tracking and analytics",
    ],
    f: [
      "Admin dashboard",
      "Auth and workflow API",
      "Students, batches, records",
    ],
  },
  {
    n: "ReSync",
    s: "Research collaboration platform",
    t: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "Redis", "AWS S3"],
    b: [
      "Role-based access and JWT authentication",
      "Project workspaces and file storage",
      "Email notifications with Resend",
    ],
    f: ["Next.js client", "NestJS REST API", "PostgreSQL, Redis, S3"],
    code: GH + "/ReSync-Smart-Research-Collaboration-Platform",
  },
  {
    n: "SoulSync",
    s: "Mental health consultation portal",
    t: ["C#", ".NET 8", "SQL Server"],
    b: [
      "Appointment scheduling and secure journal sharing",
      "Doctor verification and role-based access",
      "Mood tracking and progress monitoring",
    ],
    f: ["Patient, doctor, admin", "Role-based .NET app", "SQL Server"],
    code: GH + "/SoulSync-Mental-Health-Consultation-Portal",
  },
];
const FEATURED_PROJECTS = [0, 1, 2, 4];
const PROJECT_KINDS = [
  "OFFLINE OPERATIONS",
  "AI ORCHESTRATION",
  "PHARMACY SAAS",
  "RESEARCH COLLABORATION",
];
const SIGNATURE_STROKES = [
  { x: 0, d: "M8 16H52M48 16V58C48 74 40 84 27 84C18 84 11 80 7 73" },
  { x: 56, d: "M8 38V58C8 68 14 74 23 74C32 74 39 67 43 56V38M43 56V74" },
  {
    x: 112,
    d: "M10 15V74M10 53C14 43 23 38 33 39C44 40 50 49 49 59C48 69 40 74 30 74C20 74 13 68 10 60",
  },
  {
    x: 168,
    d: "M42 51C42 42 35 37 25 37C14 37 7 45 7 56C7 67 14 74 25 74C33 74 39 70 42 65V74",
  },
  {
    x: 224,
    d: "M8 56H43C43 45 37 38 27 38C16 38 8 45 8 56C8 67 16 74 27 74C34 74 39 71 43 67",
  },
  { x: 280, d: "M9 74V39M9 55C15 44 23 39 32 40C37 40 41 42 44 46" },
  { x: 342, d: "M8 16H52M48 16V58C48 74 40 84 27 84C18 84 11 80 7 73" },
  { x: 398, d: "M14 39V74M14 19V20" },
  {
    x: 432,
    d: "M39 42C31 37 18 38 11 44C4 50 11 56 24 60C37 64 39 69 32 73C24 78 11 75 5 70",
  },
  { x: 477, d: "M11 15V74M11 53C16 44 24 39 32 40C41 41 42 49 41 57V74" },
  {
    x: 535,
    d: "M42 51C42 42 35 37 25 37C14 37 7 45 7 56C7 67 14 74 25 74C33 74 39 70 42 65V74",
  },
  { x: 591, d: "M9 74V39M9 54C14 44 22 39 31 40C40 41 42 48 42 57V74" },
];
const ARCH = [
  {
    nodes: [
      ["POS terminals", "CLIENT", 17, 27],
      ["Local database", "LOCAL DATA", 50, 27],
      ["Sync engine", "SYNC", 83, 27],
      ["Cloud API", "SERVICE", 83, 73],
      ["SQL Server", "DATABASE", 50, 73],
      ["Kitchen / KOT", "OUTPUT", 17, 73],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3, "bi"],
      [3, 4],
      [4, 2],
      [0, 5],
    ],
  },
  {
    nodes: [
      ["Next.js HUD", "CLIENT", 17, 27],
      ["Windows bridge", "PC ACCESS", 50, 27],
      ["Hermes Agent", "ORCHESTRATOR", 50, 73],
      ["Telegram", "CLIENT", 17, 73],
      ["Local LLM · Ollama", "LOCAL MODEL", 83, 13],
      ["Specialist agents", "AGENTS", 83, 37],
      ["Cloud LLM APIs", "CLOUD MODEL", 83, 63],
      ["Offline PC access", "LOCAL DEVICE", 83, 87],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 2],
      [2, 4, "bi"],
      [2, 5],
      [2, 6, "bi"],
      [1, 7, "bi"],
    ],
  },
  {
    nodes: [
      ["Billing terminal", "CLIENT", 17, 27],
      ["Local catalogue", "LOCAL DATA", 50, 27],
      ["Unit converter", "LOGIC", 17, 73],
      ["Background sync", "SYNC", 50, 73],
      ["Tenant API", "SERVICE", 83, 27],
      ["Cloud database", "TENANT DATA", 83, 73],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 4],
      [4, 5],
      [2, 3],
      [3, 5, "bi"],
    ],
  },
  {
    nodes: [
      ["Admin dashboard", "CLIENT", 17, 27],
      ["Workflow API", "SERVICE", 50, 27],
      ["MySQL", "DATABASE", 83, 27],
      ["Student records", "DATA", 83, 73],
      ["ZKTeco attendance", "DEVICE", 17, 73],
      ["Finance & analytics", "REPORTING", 50, 73],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [4, 1],
      [1, 5],
      [3, 5],
    ],
  },
  {
    nodes: [
      ["Next.js client", "CLIENT", 17, 27],
      ["NestJS API", "SERVICE", 50, 27],
      ["PostgreSQL", "DATABASE", 83, 27],
      ["Redis", "CACHE", 83, 73],
      ["AWS S3", "OBJECT STORE", 50, 73],
      ["Resend email", "NOTIFICATIONS", 17, 73],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
      [1, 5],
    ],
  },
  {
    nodes: [
      ["Patient portal", "CLIENT", 17, 27],
      ["Doctor portal", "CLIENT", 17, 73],
      [".NET 8 app", "SERVICE", 50, 50],
      ["Access control", "AUTH", 83, 27],
      ["Care workflows", "FEATURES", 83, 73],
      ["SQL Server", "DATABASE", 50, 83],
    ],
    edges: [
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
      [2, 5],
      [5, 2, "bi"],
    ],
  },
];
const SK = {
  Languages: [
    "C#",
    "TypeScript",
    "JavaScript",
    "Python",
    "C++",
    "SQL",
    "PHP",
    "Java",
  ],
  Backend: [".NET 8", "NestJS", "Laravel", "REST APIs"],
  Frontend: ["React", "Next.js", "HTML/CSS"],
  Data: ["MySQL", "PostgreSQL", "SQL Server", "Redis"],
  DevOps: [
    "Git",
    "GitHub Actions",
    "Docker",
    "Linux",
    "Vercel",
    "DigitalOcean",
  ],
  AI: [
    "Ollama",
    "Hermes Agent",
    "OpenRouter",
    "Gemini API",
    "Claude",
    "OpenAI",
    "n8n",
  ],
};
const ICONS = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  "C++": siCplusplus,
  PHP: siPhp,
  Java: siOpenjdk,
  ".NET 8": siDotnet,
  ".NET Framework": siDotnet,
  NestJS: siNestjs,
  Laravel: siLaravel,
  "REST APIs": siOpenapiinitiative,
  React: siReact,
  "Next.js": siNextdotjs,
  "HTML/CSS": [siHtml5, siCss],
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  Git: siGit,
  "GitHub Actions": siGithubactions,
  Docker: siDocker,
  Linux: siLinux,
  Vercel: siVercel,
  DigitalOcean: siDigitalocean,
  Ollama: siOllama,
  OpenRouter: siOpenrouter,
  "Gemini API": siGooglegemini,
  Claude: siClaude,
  n8n: siN8n,
  "Chart.js": siChartdotjs,
  TypeORM: siTypeorm,
};

function FallbackIcon({ name }) {
  if (name === "C#") return <span className="custom-logo">C#</span>;
  if (name === "OpenAI")
    return (
      <svg className="custom-outline" viewBox="0 0 24 24">
        <path d="M12 2.8v5.7m0 7v5.7M4.05 7.4l4.95 2.85m6 3.5 4.95 2.85m0-9.2L15 10.25m-6 3.5-4.95 2.85" />
        <circle cx="12" cy="12" r="3.3" />
        <circle cx="12" cy="4" r="1.2" />
        <circle cx="19" cy="8" r="1.2" />
        <circle cx="19" cy="16" r="1.2" />
        <circle cx="12" cy="20" r="1.2" />
        <circle cx="5" cy="16" r="1.2" />
        <circle cx="5" cy="8" r="1.2" />
      </svg>
    );
  if (name === "SQL" || name === "SQL Server")
    return (
      <svg className="custom-outline" viewBox="0 0 24 24">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3M4 18c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </svg>
    );
  if (name === "Hermes Agent")
    return (
      <svg className="custom-outline" viewBox="0 0 24 24">
        <path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3m0-14-3 3m-8 8-3 3" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    );
  if (name === "AWS S3")
    return (
      <svg className="custom-outline" viewBox="0 0 24 24">
        <path d="m4 5 8-3 8 3v14l-8 3-8-3zM4 5l8 3 8-3M12 8v14M8 4l8 3" />
      </svg>
    );
  if (name === "Cloud sync")
    return (
      <svg className="custom-outline" viewBox="0 0 24 24">
        <path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9zM8 21l-2-2 2-2m8-2 2 2-2 2" />
      </svg>
    );
  if (name === "Multi-tenant")
    return (
      <svg className="custom-outline" viewBox="0 0 24 24">
        <path d="M3 21V5l9-3v19M12 9h9v12M7 7h1m-1 4h1m-1 4h1m-1 4h1m8-6h1m-1 4h1m-1 4h1" />
      </svg>
    );
  if (name === "Offline-first")
    return (
      <svg className="custom-outline" viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="6" rx="1" />
        <rect x="3" y="14" width="18" height="6" rx="1" />
        <path d="M7 7h.01M7 17h.01M16 7h2m-2 10h2" />
      </svg>
    );
  return null;
}

function TechIcon({ name, active = false, onClick }) {
  const icons = Array.isArray(ICONS[name]) ? ICONS[name] : [ICONS[name]];
  const colorFor = (icon) =>
    icon && /^(000000|181717|010101|111111|ffffff)$/i.test(icon.hex)
      ? "var(--ink)"
      : icon
        ? `#${icon.hex}`
        : "var(--acc)";
  const content = icons[0] ? (
    <span className={icons.length > 1 ? "logo-pair" : ""}>
      {icons.map((icon, k) => (
        <svg key={k} viewBox="0 0 24 24" style={{ color: colorFor(icon) }}>
          <path d={icon.path} />
        </svg>
      ))}
    </span>
  ) : (
    <FallbackIcon name={name} />
  );
  const className = `skill-icon${active ? " selected" : ""}`;
  const common = {
    className,
    "data-tooltip": name,
    title: name,
    "aria-label": name,
  };
  return onClick ? (
    <button type="button" {...common} aria-pressed={active} onClick={onClick}>
      {content}
    </button>
  ) : (
    <span role="img" {...common}>
      {content}
    </span>
  );
}

function SocialIcon({ href, label, icon }) {
  const path =
    icon?.path ||
    "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.43v6.31zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0h.01z";
  return (
    <a className="social-icon" href={href} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={path} />
      </svg>
    </a>
  );
}

function HeroPortrait() {
  return (
    <figure className="hero-portrait">
      <div className="portrait-frame">
        <img
          className="portrait-image"
          src="/photo.jpg"
          alt="Md. Jubaer Amin Jishan"
          fetchpriority="high"
        />
        <span className="portrait-corner top-left" />
        <span className="portrait-corner bottom-right" />
        <span className="portrait-index">PROFILE / 01</span>
      </div>
      <figcaption>
        <span className="pulse-dot" />
        OPEN TO WORK <span>SOFTWARE ENGINEER</span>
      </figcaption>
    </figure>
  );
}

function Architecture({ project, index }) {
  const { nodes, edges } = ARCH[index];
  const center = (node) => ({ x: node[2] * 6, y: node[3] * 2.6 });
  const line = (from, to) => {
    const a = center(nodes[from]),
      b = center(nodes[to]),
      dx = b.x - a.x,
      dy = b.y - a.y;
    const start = Math.max(
      78 / Math.abs(dx || Infinity),
      26 / Math.abs(dy || Infinity),
    );
    const end = Math.max(
      78 / Math.abs(dx || Infinity),
      26 / Math.abs(dy || Infinity),
    );
    return `M ${a.x + dx * start} ${a.y + dy * start} L ${b.x - dx * end} ${b.y - dy * end}`;
  };
  return (
    <div className="architecture">
      <div className="architecture-head">
        <span>ARCHITECTURE / SYSTEM FLOW</span>
        <span>
          {nodes.length} NODES · {edges.length} LINKS
        </span>
      </div>
      <div
        className="graph"
        role="img"
        aria-label={`${project} system architecture diagram`}
      >
        <svg
          viewBox="0 0 600 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {edges.map(([from, to, both], k) => {
            const d = line(from, to);
            return (
              <g key={k}>
                <path className="edge" d={d} />
                <circle className="edge-dot" r="3.5">
                  <animateMotion
                    dur={`${2.6 + k * 0.18}s`}
                    begin={`${k * 0.12}s`}
                    path={d}
                    repeatCount="indefinite"
                  />
                </circle>
                {both && (
                  <circle className="edge-dot reverse" r="3.5">
                    <animateMotion
                      dur={`${2.6 + k * 0.18}s`}
                      begin={`${k * 0.12 + 0.7}s`}
                      path={line(to, from)}
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>
        {nodes.map(([label, type, x, y], k) => (
          <div
            className={`graph-node ${type.toLowerCase().replace(/\s+/g, "-")}`}
            key={label}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span className="node-index">0{k + 1}</span>
            <b>{label}</b>
            <small>{type}</small>
            <i />
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [skill, setSkill] = useState(null),
    [light, setLight] = useState(false),
    [copied, setCopied] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    let frame = 0,
      x = 0,
      y = 0;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame)
        frame = requestAnimationFrame(() => {
          document.documentElement.style.setProperty("--cursor-x", x + "px");
          document.documentElement.style.setProperty("--cursor-y", y + "px");
          frame = 0;
        });
    };
    const leave = () => {
      document.documentElement.style.setProperty("--cursor-x", "-1000px");
      document.documentElement.style.setProperty("--cursor-y", "-1000px");
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  useFx(0);
  const pick = (s) => setSkill((current) => (current === s ? null : s));
  return (
    <>
      <div className="progress" />
      <div className="holo-dots" aria-hidden="true">
        <span className="edge-shape edge-shape-left" />
        <span className="edge-shape edge-shape-right" />
        <span className="edge-shape edge-shape-top" />
        <span className="edge-shape edge-shape-bottom" />
      </div>
      <nav className="w">
        <a className="brand" href="#top">
          <span className="brand-mark">JJ</span>
          <b>
            jubaer<span>.dev</span>
          </b>
        </a>
        <div className="nav-links">
          <a href="#work">Projects</a>
          <a href="#skills">Stack</a>
          <a href="#activities">Activities</a>
          <a href="#contact">Contact</a>
        </div>
        <button
          className="theme-toggle"
          onClick={() => setLight(!light)}
          aria-label={`Switch to ${light ? "dark" : "light"} theme`}
        >
          <span aria-hidden="true">{light ? "◐" : "☼"}</span>
          {light ? "Dark mode" : "Light mode"}
        </button>
      </nav>
      <header className="w hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse-dot" />
            OPEN TO FULL-TIME ROLES <span className="eyebrow-divider" />
            DHAKA, BD
          </div>
          <div className="who">
            <b>Md. Jubaer Amin Jishan</b>
            <span>Backend &amp; Full-stack Engineer · AIUB, CSE</span>
          </div>
          <h1 aria-label="I build software that solves real business problems.">
            {"I build software that solves real business problems."
              .split(" ")
              .map((w, k) => (
                <span className="split-word" aria-hidden="true" key={k}>
                  <span className="wd">
                    {[...w].map((c, j) => (
                      <span className="ch" key={j}>
                        {c}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
          </h1>
          <p className="hero-intro">
            I design and ship dependable software—from offline-first business
            systems to full-stack platforms.{" "}
            <span>5+ client projects delivered.</span>
          </p>
          <div className="row">
            <a className="btn main" href="/Jubaer-Jishan-CV.pdf" download>
              Download CV
            </a>
            <a className="btn" href="#contact">
              Contact me
            </a>
            <SocialIcon href={GH} icon={siGithub} label="GitHub" />
            <SocialIcon href={IN} label="LinkedIn" />
          </div>
        </div>
        <HeroPortrait />
      </header>
      <div className="stats w">
        {[
          ["5+", "client projects delivered"],
          ["500+", "problems solved"],
          ["80+", "contest participations"],
        ].map(([a, b], k) => (
          <div key={b}>
            <span className="stat-index">0{k + 1}</span>
            <b data-count={a.replace(/\D/g, "")}>{a}</b>
            <span>{b}</span>
          </div>
        ))}
      </div>
      <section id="work" className="w">
        <div className="section-head">
          <div className="eyebrow">01 / SELECTED WORK</div>
          <h2>
            Systems I’ve built<span className="accent-dot">.</span>
          </h2>
          <p>
            Selected systems, real engineering decisions, and the architecture
            behind them.
          </p>
        </div>
        {skill && (
          <div className="filter-notice" aria-live="polite">
            <span>
              HIGHLIGHTING PROJECTS USING <b>{skill}</b>
            </span>
            <button onClick={() => setSkill(null)}>
              Clear filter <span>×</span>
            </button>
          </div>
        )}
        <div className="project-grid">
          {FEATURED_PROJECTS.map((index, k) => {
            const p = P[index];
            return (
              <article
                id={`project-${index}`}
                className={`project-card project-card-${k + 1}${skill && !p.t.includes(skill) ? " is-dim" : ""}`}
                key={p.n}
              >
                <div className="project-card-top">
                  <span>
                    <i />
                    {PROJECT_KINDS[k]}
                  </span>
                  <span className="project-status">
                    <i />
                    {p.s.includes("progress") ? "IN DEVELOPMENT" : "SHIPPED"}
                  </span>
                </div>
                <div className="project-card-title">
                  <span>0{k + 1} / FEATURED SYSTEM</span>
                  <h3>{p.n}</h3>
                  <p>{p.s}</p>
                </div>
                <div className="project-card-architecture">
                  <Architecture project={p.n} index={index} />
                </div>
                <div className="project-card-bottom">
                  <ul>
                    {p.b.slice(0, 2).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <div className="project-card-actions">
                    {p.code && (
                      <a className="source-link" href={p.code}>
                        View source <span>↗</span>
                      </a>
                    )}
                    <div className="project-tech-icons">
                      {p.t.map((x) => (
                        <TechIcon
                          key={x}
                          name={x}
                          active={x === skill}
                          onClick={() => pick(x)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="more-work">
          <span>MORE CODE &amp; PROJECTS</span>
          <a href={GH}>
            Explore the rest on GitHub <span>↗</span>
          </a>
        </div>
      </section>
      <section id="skills" className="w toolkit-section">
        <div className="section-head">
          <div className="eyebrow">02 / TECHNICAL RANGE</div>
          <h2>
            Tools I use to ship<span className="accent-dot">.</span>
          </h2>
          <p>
            Pick a technology to highlight the projects where it comes into
            play.
          </p>
        </div>
        <div className="toolkit">
          {Object.entries(SK).map(([g, l], k) => (
            <div className="toolkit-row" key={g}>
              <div className="toolkit-group">
                <span className="toolkit-index">0{k + 1}</span>
                <div>
                  <h3>{g}</h3>
                  <span>{String(l.length).padStart(2, "0")} technologies</span>
                </div>
              </div>
              <div className="toolkit-icons">
                {l.map((s) => (
                  <TechIcon
                    key={s}
                    name={s}
                    active={s === skill}
                    onClick={
                      FEATURED_PROJECTS.some((projectIndex) =>
                        P[projectIndex].t.includes(s),
                      )
                        ? () => {
                            pick(s);
                            document.getElementById("work").scrollIntoView();
                          }
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="toolkit-hint">
          <span /> HOVER AN ICON FOR ITS NAME <span className="hint-divider" />{" "}
          SELECT TO FIND MATCHING PROJECTS
        </p>
      </section>
      <section id="activities" className="w activities-section">
        <div className="section-head">
          <div className="eyebrow">03 / BEYOND THE CODE</div>
          <h2>
            Activities<span className="accent-dot">.</span>
          </h2>
          <p>
            Research, competition, and the work I pursue outside client
            projects.
          </p>
        </div>
        <div className="activity-timeline">
          <article className="activity-row">
            <div className="activity-index">
              <span>01</span>
            </div>
            <div className="activity-body">
              <div className="activity-kicker">
                <span>RESEARCH</span>
                <span>UNDERGRADUATE THESIS</span>
              </div>
              <h3>Undergraduate Thesis</h3>
              <p className="activity-title">
                A rigorous evaluation framework for generative-AI-assisted
                software architecture decisions.
              </p>
              <p>
                Building L0–L3 and CATS rubrics, backed by Python validation
                benchmarks.
              </p>
            </div>
            <div className="activity-aside">
              <span>RESEARCH FOCUS</span>
              <b>
                Software
                <br />
                Architecture
              </b>
            </div>
          </article>
          <article className="activity-row">
            <div className="activity-index">
              <span>02</span>
            </div>
            <div className="activity-body">
              <div className="activity-kicker">
                <span>COMPETITIVE PROGRAMMING</span>
                <span>TEAM AIUB_ALGO_AVENGERS</span>
              </div>
              <h3>ICPC Preliminary Contests</h3>
              <p>
                Competed in the 2023 and 2025 preliminaries as part of
                AIUB_Algo_Avengers.
              </p>
            </div>
            <div className="activity-aside">
              <span>PARTICIPATED</span>
              <b>
                2023 <i /> 2025
              </b>
            </div>
          </article>
          <article className="activity-row">
            <div className="activity-index">
              <span>03</span>
            </div>
            <div className="activity-body">
              <div className="activity-kicker">
                <span>BLOCKCHAIN</span>
                <span>UIU CSE FEST 2025</span>
              </div>
              <h3>Inter-University Blockchain Olympiad</h3>
              <p>Finalist with team ByteBlock.</p>
            </div>
            <div className="activity-aside">
              <span>RESULT</span>
              <b>FINALIST</b>
            </div>
          </article>
        </div>
      </section>
      <section id="contact" className="w end">
        <div className="contact-panel">
          <div className="eyebrow">04 / GET IN TOUCH</div>
          <h2>
            Have a hard problem?
            <br />
            <span>Let’s build the fix.</span>
          </h2>
          <p>{MAIL}</p>
          <div className="row">
            <a className="btn main" href={"mailto:" + MAIL}>
              Email me
            </a>
            <button
              className="btn"
              onClick={() =>
                navigator.clipboard.writeText(MAIL).then(() => setCopied(true))
              }
            >
              {copied ? "Email copied" : "Copy email"}
            </button>
            <SocialIcon href={GH} icon={siGithub} label="GitHub" />
            <SocialIcon href={IN} label="LinkedIn" />
          </div>
        </div>
      </section>
      <div className="signature-wrap w">
        <a
          className="signature-link"
          href="#top"
          aria-label="Jubaer Jishan — back to top"
        >
          <svg viewBox="0 0 660 100" aria-hidden="true">
            {SIGNATURE_STROKES.map(({ x, d }, i) => (
              <path
                className="signature-drawable"
                d={d}
                transform={`translate(${x} 0)`}
                key={i}
              />
            ))}
          </svg>
        </a>
      </div>
      <footer className="site-footer w">
        <div className="footer-main">
          <a className="brand" href="#top">
            <span className="brand-mark">JJ</span>
            <b>
              jubaer<span>.dev</span>
            </b>
          </a>
          <p>Engineering resilient software for real-world teams.</p>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#work">Projects</a>
            <a href="#skills">Stack</a>
            <a href="#activities">Activities</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer-social">
            <SocialIcon href={GH} icon={siGithub} label="GitHub" />
            <SocialIcon href={IN} label="LinkedIn" />
          </div>
        </div>
        <div className="footer-signal">
          <span>SYSTEMS BUILT WITH INTENT</span>
          <svg viewBox="0 0 220 34" aria-hidden="true">
            <path
              className="footer-drawable"
              d="M2 18h35l12-12h25l12 24 13-24 12 12h28l10-10h25l11 10h33"
            />
            <path
              className="footer-drawable"
              d="M2 29h19l7-7h20m127 0h21l8 7h14"
            />
            <circle className="footer-node" cx="49" cy="6" r="2" />
            <circle className="footer-node" cx="101" cy="6" r="2" />
            <circle className="footer-node" cx="174" cy="8" r="2" />
          </svg>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Md. Jubaer Amin Jishan</span>
          <span className="footer-availability">
            <i /> AVAILABLE FOR FULL-TIME ROLES
          </span>
          <a href="#top">
            BACK TO TOP <span>↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
