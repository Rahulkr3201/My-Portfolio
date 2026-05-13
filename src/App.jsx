import { useEffect, useRef, useState } from "react";
import {
  motion,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import anshuImage from "../rahul.jpg";
import homecart from "../Homecart.png";
import devtinder from "../Devtinder.png";
import rateLimiter from "../rateLimiter.png";

import {
  SplitText,
  ShinyText,
  GradientText,
  StarBorder,
  ClickSpark,
  DotGrid,
  BlurReveal,
} from "./reactbits.jsx";

import "./App.css";

library.add(fas, fab);

/* ---------------- DATA ---------------- */
const NAV = [
  { id: "about", label: "About", icon: "user" },
  { id: "work", label: "Work", icon: "briefcase" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "experience", label: "Journey", icon: "graduation-cap" },
  { id: "projects", label: "Projects", icon: "rocket" },
  { id: "certifications", label: "Certifications", icon: "certificate" },
  { id: "achievements", label: "Achievements", icon: "trophy" },
  { id: "contact", label: "Contact", icon: "paper-plane" },
];

const SOCIALS = [
  {
    href: "https://www.linkedin.com/in/rahul-kumar-4a3a09286/",
    icon: ["fab", "linkedin-in"],
    label: "LinkedIn",
  },
  {
    href: "https://github.com/Rahulkr3201",
    icon: ["fab", "github"],
    label: "GitHub",
  },
  {
    href: "https://leetcode.com/u/rahulkr3201/",
    icon: "code",
    label: "LeetCode",
  },
  {
    href: "https://www.instagram.com/rahulkumar_3200/",
    icon: ["fab", "instagram"],
    label: "Instagram",
  },
  {
    href: "mailto:mailrahul3201@gmail.com",
    icon: "envelope",
    label: "Email",
  },
];

const WORK = [
  {
    role: "Frontend Developer Intern",
    duration: "Jan 2026 – Present",
    company: "Aquera",
    companyHref: "https://www.linkedin.com/company/aquera",
    location: "Bengaluru",
    summary:
      "Building scalable frontend applications with modern Angular, RxJS, and Micro Frontend (MFE) architecture.",
    points: [
      ["Built and integrated ", "Node.js REST APIs", " validating endpoints using ", "Postman", "."],
      ["Worked on ", "Micro Frontend (MFE) architecture", " for scalable and modular frontend development."],
      ["Utilized ", "modern Angular with RxJS and NgRx", " for efficient state management and reactive data handling."],
      ["Implemented application-wide ", "WCAG-compliant accessibility (a11y)", " to enhance usability and compliance."],
      ["Handled critical issues and bugs during ", "Angular 13 to 21 migration", ", improving stability using modern Angular."],
    ],
    tags: ["Angular", "RxJS", "NgRx", "Node.js", "REST APIs", "Postman", "MFE", "WCAG"],
  },
  {
    role: "Full Stack Developer Intern",
    duration: "Aug 2025 – Sep 2025",
    company: "Techlobo Solutions",
    companyHref: "https://www.linkedin.com/company/techlobo/",
    location: "Remote",
    summary:
      "Developed full-stack features using React.js and Next.js with Node.js and Express.js backend integration.",
    points: [
      ["Developed full-stack features using ", "React.js and Next.js", " with ", "Node.js and Express.js", " backend integration."],
      ["Improved ", "SEO and performance", " using Next.js SSR and dynamic routing techniques."],
      ["Integrated and tested ", "REST APIs", " using ", "Postman", " with efficient state management via Redux Toolkit."],
      ["Built responsive and high-performance UI ensuring smooth UX and optimized load times."],
    ],
    tags: ["React.js", "Next.js", "Node.js", "Express.js", "Redux Toolkit", "Tailwind CSS", "Postman"],
  },
];

const SKILLS = [
  {
    icon: "brain",
    title: "Foundations",
    items: ["Data Structures", "Algorithms", "OOPs Principles", "Operating System", "Computer Networks", "Database Management"],
  },
  {
    icon: ["fab", "react"],
    title: "Frontend",
    items: [
      "Angular",
      "React.js",
      "Next.js",
      "RxJS",
      "NgRx",
      "Redux Toolkit",
      "Signals",
      "JavaScript (ES6+)",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Micro Frontend (MFE)",
      "Module Federation",
      "WCAG Accessibility",
      "Storybook",
      "Vite",
      "Webpack",
    ],
  },
  {
    icon: "server",
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "WebSockets", "Authentication (JWT)", "API Integration", "Firebase", "Microservices"],
  },
  {
    icon: "database",
    title: "Databases",
    items: ["MongoDB", "MySQL", "SQL / NoSQL", "Database Design"],
  },
  {
    icon: "code",
    title: "Languages",
    items: ["C++", "JavaScript", "TypeScript", "C", "Python", "HTML5", "CSS3", "SQL"],
  },
  {
    icon: "tools",
    title: "Tools & Platforms",
    items: ["Git & GitHub", "Bitbucket", "Postman", "VS Code", "IntelliJ IDEA", "Vercel", "Netlify", "Firebase", "Stripe", "Web3", "Blockchain"],
  },
];

const EDUCATION = [
  {
    school: "Ramaiah Institute of Technology, Bengaluru",
    program: "Bachelor of Engineering in Electronics & Telecommunications (2022 - 2026)",
    extra: "CGPA: 8.3",
  },
  {
    school: "Delhi Public School, Ranchi",
    program: "AISSCE - (2019 - 2021)",
  },
  {
    school: "Vidya Vihar Residential School, Purnea",
    program: "AISCE (2015 - 2019)",
  },
];

const ACHIEVEMENTS = [
  {
    title: "'I Love Hackathon' — 3rd Position",
    description:
      "Secured 3rd place in the highly competitive 'I Love Hackathon' (Bangalore edition), competing against 900+ teams. The hackathon was based on Web3 and blockchain, showcasing exceptional problem-solving skills and innovative approaches.",
  },
  {
    title: "ESG AI Hackathon — IIT Madras",
    description:
      "Recognized for outstanding teamwork and exceptional performance at the ESG AI-based hackathon hosted at IIT Madras. The event focused on leveraging AI for Environmental, Social, and Governance (ESG) issues.",
  },
];

const PROJECTS = [
  {
    title: "HomeCart — Grocery Delivery App",
    image: homecart,
    description:
      "Full-stack platform enabling sellers to list and manage groceries, integrated with Stripe for payments and Cloudinary for image uploads.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "Stripe", "Cloudinary", "Vite"],
    links: [
      { href: "https://github.com/Rahulkr3201/Homecart", icon: ["fab", "github"], label: "GitHub" },
      { href: "https://homecart-5uh2.vercel.app/", icon: "external-link-alt", label: "Live Demo" },
    ],
  },
  {
    title: "Real Estate Tokenization (Web3)",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
    description:
      "Built a secure and transparent tokenization app using Web3 and Solidity, enabling fractional real estate ownership and MetaMask-based blockchain transactions.",
    tags: ["Solidity", "JavaScript", "MongoDB", "React", "Redux", "Python"],
    links: [
      { href: "https://github.com/Rahulkr3201/RWA", icon: ["fab", "github"], label: "GitHub" },
    ],
  },
  {
    title: "API Rate Limiter",
    image: rateLimiter,
    description:
      "A high-performance backend system implementing the Token Bucket algorithm to enforce global and per-user API rate limits with concurrency safety using async locks.",
    tags: ["Python", "FastAPI", "Token Bucket", "AsyncIO", "Concurrency Control", "REST APIs"],
    links: [
      { href: "https://github.com/Rahulkr3201/API-rate-limiter", icon: ["fab", "github"], label: "GitHub" },
      { href: "https://github.com/Rahulkr3201/API-rate-limiter#readme", icon: "external-link-alt", label: "Docs" },
    ],
  },
  {
    title: "DevTinder — Online Dating App",
    image: devtinder,
    description:
      "A modern dating web app where users can create profiles, match with others, and build meaningful connections with Framer Motion animations.",
    tags: ["Node.js", "Express", "MongoDB", "React.js", "Tailwind CSS", "Redux", "Framer Motion"],
    links: [
      { href: "https://github.com/Rahulkr3201/love-front-deploy", icon: ["fab", "github"], label: "GitHub" },
      { href: "https://love-front-deploy-6ytr.vercel.app/", icon: "external-link-alt", label: "Live Demo" },
    ],
  },
];

const CERTS = [
  {
    icon: ["fab", "react"],
    title: "Namaste React",
    issuer: "NamasteDev",
    description: "Complete React course covering modern React patterns, hooks, and best practices.",
    href: "https://namastedev.com/rahulofficial3200/certificates/namaste-react",
    cta: "View Certificate",
  },
  {
    icon: "server",
    title: "Namaste Node.js",
    issuer: "NamasteDev",
    description: "Complete Node.js course covering backend development, Express.js, and REST APIs.",
    href: "https://namastedev.com/rahulofficial3200/certificates/namaste-node",
    cta: "View Certificate",
  },
  {
    icon: "layer-group",
    title: "Angular Deep Dive",
    issuer: "Udemy",
    description: "Angular Beginner to Advanced course (Angular 21) covering modern Angular patterns and best practices.",
    href: "https://www.udemy.com/course/angular-course/?src=sac&kw=angular&couponCode=CM260427IN",
    cta: "View Course",
  },
];

/* ---------------- ANIMATION HELPERS ---------------- */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 },
  }),
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

/* ---------------- SUBCOMPONENTS ---------------- */
function SectionTitle({ eyebrow, children }) {
  return (
    <motion.div
      className="section-heading"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger}
    >
      {eyebrow && (
        <motion.span className="section-eyebrow" variants={fadeUp}>
          {eyebrow}
        </motion.span>
      )}
      <motion.h2 className="section-title" variants={fadeUp}>
        <GradientText speed={8}>{children}</GradientText>
      </motion.h2>
      <motion.div className="section-divider" variants={fadeUp} />
    </motion.div>
  );
}

function GradientOrbs() {
  /* generate a deterministic set of floating particles */
  const particles = Array.from({ length: 22 }, (_, i) => {
    const seed = i * 9301 + 49297;
    const rand = (n) => ((seed * (n + 1)) % 233280) / 233280;
    return {
      id: i,
      left: rand(1) * 100,
      top: rand(2) * 100,
      size: 2 + rand(3) * 4,
      duration: 12 + rand(4) * 14,
      delay: rand(5) * 8,
      drift: 30 + rand(6) * 70,
    };
  });

  return (
    <div className="bg-orbs" aria-hidden="true">
      {/* meshy aurora gradient */}
      <motion.div
        className="aurora aurora--1"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 50%", "0% 0%"],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="aurora aurora--2"
        animate={{
          backgroundPosition: ["100% 0%", "0% 100%", "100% 50%", "100% 0%"],
        }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />

      {/* floating orbs */}
      <motion.span
        className="orb orb--violet"
        animate={{ x: [0, 60, -40, 0], y: [0, -50, 30, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="orb orb--cyan"
        animate={{ x: [0, -70, 50, 0], y: [0, 40, -30, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="orb orb--amber"
        animate={{ x: [0, 40, -30, 0], y: [0, 30, -50, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* drifting particles */}
      <div className="particles">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="particle"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: [0, -p.drift, 0],
              x: [0, p.drift / 3, -p.drift / 3, 0],
              opacity: [0.15, 0.85, 0.15],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="grid-overlay" />
      <DotGrid size={28} dotSize={1.6} color="rgba(99, 102, 241, 0.22)" />
      <div className="vignette" />
    </div>
  );
}

function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 120, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 120, damping: 18, mass: 0.4 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return <motion.div className="cursor-glow" style={{ x: sx, y: sy }} aria-hidden="true" />;
}

function TypeRoles() {
  const roles = ["Software Developer", "Frontend Engineer", "Full-Stack Builder", "Problem Solver"];
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[i];
    const speed = deleting ? 40 : 90;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setI((p) => (p + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, i]);

  return (
    <span className="hero-role">
      {text}
      <span className="caret" />
    </span>
  );
}

function MagneticButton({ children, ...rest }) {
  const ref = useRef(null);
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${mx * 0.15}px, ${my * 0.25}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return (
    <a
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      {...rest}
    >
      {children}
    </a>
  );
}

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.setProperty("--rx", `${(py - 0.5) * -6}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 8}deg`);
  };
  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
  };

  return (
    <motion.article
      ref={ref}
      className="project-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      variants={fadeUp}
      custom={index}
    >
      <div className="project-card__media">
        <img src={project.image} alt={project.title} loading="lazy" />
        <div className="project-card__overlay">
          {project.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} ${l.label}`}
            >
              <FontAwesomeIcon icon={l.icon} />
            </a>
          ))}
        </div>
      </div>
      <div className="project-card__body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-row">
          {project.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

/* ---------------- MAIN APP ---------------- */
export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  /* Active section + header style */
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const y = window.scrollY + 120;
      let current = "hero";
      sections.forEach((s) => {
        if (s.offsetTop <= y) current = s.id;
      });
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <ClickSpark sparkColor="#818CF8" sparkRadius={24} count={12} duration={550}>
    <div className="app">
      <GradientOrbs />
      <CursorGlow />

      {/* ---------- HEADER ---------- */}
      <motion.header
        className={`navbar ${scrolled ? "is-scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#hero" className="brand">
          <span className="brand__mark">R</span>
          <span className="brand__name">Rahul.dev</span>
        </a>

        <nav className="navlinks">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={activeId === n.id ? "is-active" : ""}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </motion.header>

      {/* ---------- FLOATING MOBILE MENU BUTTON (top-left) ---------- */}
      <button
        className={`menu-fab ${mobileOpen ? "is-open" : ""}`}
        onClick={() => setMobileOpen((v) => !v)}
        aria-label="Toggle menu"
        aria-expanded={mobileOpen}
      >
        <span className="menu-fab__lines">
          <span /><span /><span />
        </span>
        <span className="menu-fab__ring" aria-hidden="true" />
      </button>

      {/* ---------- MOBILE MENU (always in DOM; visibility via CSS) ---------- */}
      <div
        className={`mobile-drawer ${mobileOpen ? "is-open" : ""}`}
        role="menu"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer__list">
          {NAV.map((n, i) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              role="menuitem"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className={activeId === n.id ? "is-current" : ""}
            >
              <span className="mi-icon">
                <FontAwesomeIcon icon={n.icon} />
              </span>
              <span className="mi-label">{n.label}</span>
              <span className="mi-arrow" aria-hidden="true">
                <FontAwesomeIcon icon="arrow-right" />
              </span>
            </a>
          ))}
        </div>
        <div className="mobile-drawer__footer">
          <span className="mobile-drawer__dot" />
          <span>Rahul Kumar · Portfolio</span>
        </div>
      </div>
      {/* backdrop */}
      <div
        className={`mobile-backdrop ${mobileOpen ? "is-open" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* ---------- HERO ---------- */}
      <section id="hero" className="hero">
        <div className="container hero__inner">
          <motion.div
            className="hero__photo-wrap"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero__photo-ring" />
            <img src={anshuImage} alt="Rahul Kumar" className="hero__photo" />
            <span className="hero__badge">
              <span className="hero__badge-dot" /> Available for opportunities
            </span>
          </motion.div>

          <SplitText
            text="Rahul Kumar"
            className="hero__name"
            delay={0.15}
            stagger={0.05}
            duration={0.8}
          />

          <motion.div
            className="hero__role-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <ShinyText text="I build as a" className="hero__role-prefix" speed={4} /> <TypeRoles />
          </motion.div>

          <motion.p
            className="hero__tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            “Result-oriented Software Development Engineering enthusiast, skilled in
            designing scalable software, debugging critical issues, and collaborating
            with teams to ensure reliable, impactful solutions. Strong hold on data
            structures and object-oriented programming (OOPs), with a focus on
            efficient problem-solving and creating maintainable, high-performance code.”
          </motion.p>

          <motion.div
            className="hero__socials"
            initial="hidden"
            animate="show"
            variants={stagger}
          >
            {SOCIALS.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.08 }}
              >
                <FontAwesomeIcon icon={s.icon} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <StarBorder
              href="https://drive.google.com/file/d/1XhOROZn1eHOl9iMlYnQVG8gFn5AGlh-3/view"
              target="_blank"
              className="btn btn--primary"
              speed={4}
            >
              <FontAwesomeIcon icon="file-alt" /> View Resume
            </StarBorder>
            <MagneticButton href="#projects" className="btn btn--ghost">
              Explore Projects <FontAwesomeIcon icon="arrow-right" />
            </MagneticButton>
          </motion.div>
        </div>

      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="section">
        <div className="container">
          <SectionTitle>About Me</SectionTitle>
          <motion.div
            className="card about-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <p>
              Proactive <span className="hl">full-stack developer</span> with 7 months
              of hands-on experience, committed to building scalable, reliable
              applications while continuously learning and exploring new technologies.
              Currently working at <span className="hl">Aquera</span> on modern{" "}
              <span className="hl">Angular with RxJS, NgRx</span>, and implementing{" "}
              <span className="hl">Micro Frontend (MFE)</span> architecture.
            </p>
            <p>
              With a keen eye for clean design and efficient architecture, I aim to
              deliver user-focused solutions that solve real-world problems. I’ve also
              secured top positions in national-level hackathons, reflecting my
              commitment to <span className="hl">innovation</span>,{" "}
              <span className="hl">collaboration</span>, and{" "}
              <span className="hl">continuous learning</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work" className="section">
        <div className="container">
          <SectionTitle>Work Experience</SectionTitle>
          <motion.div
            className="work-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {WORK.map((w) => (
              <motion.div key={w.role + w.company} className="card work-card" variants={fadeUp}>
                <div className="work-card__head">
                  <h3>{w.role}</h3>
                  <span className="chip">{w.duration}</span>
                </div>
                <p className="work-card__company">
                  <a href={w.companyHref} target="_blank" rel="noopener noreferrer">
                    {w.company}
                  </a>
                  <span> · {w.location}</span>
                </p>
                <p className="work-card__summary">{w.summary}</p>
                <ul>
                  {w.points.map((parts, i) => (
                    <li key={i}>
                      {parts.map((p, j) =>
                        j % 2 === 1 ? <strong key={j}>{p}</strong> : <span key={j}>{p}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="tag-row">
                  {w.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section id="skills" className="section">
        <div className="container">
          <SectionTitle>Technical Proficiency</SectionTitle>
          <motion.div
            className="skill-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {SKILLS.map((s, i) => (
              <motion.div
                key={s.title}
                className="card skill-card"
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
              >
                <div className="skill-card__icon">
                  <FontAwesomeIcon icon={s.icon} />
                </div>
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- JOURNEY / EDUCATION ---------- */}
      <section id="experience" className="section">
        <div className="container">
          <SectionTitle>Professional Journey</SectionTitle>
          <motion.div
            className="timeline"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {EDUCATION.map((e, i) => (
              <motion.div key={e.school} className="timeline__item" variants={fadeUp} custom={i}>
                <div className="timeline__dot" />
                <div className="timeline__card card">
                  <span className="chip chip--soft">{i === 0 ? "Currently" : "Completed"}</span>
                  <h3>{e.school}</h3>
                  <p>{e.program}</p>
                  {e.extra && <p className="timeline__extra"><strong>{e.extra}</strong></p>}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" className="section">
        <div className="container">
          <SectionTitle>Featured Projects</SectionTitle>
          <motion.div
            className="projects-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- CERTIFICATIONS ---------- */}
      <section id="certifications" className="section">
        <div className="container">
          <SectionTitle>Certifications</SectionTitle>
          <motion.div
            className="cert-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {CERTS.map((c) => (
              <motion.div key={c.title} className="card cert-card" variants={fadeUp} whileHover={{ y: -6 }}>
                <div className="cert-card__icon">
                  <FontAwesomeIcon icon={c.icon} />
                </div>
                <h3>{c.title}</h3>
                <span className="cert-card__issuer">{c.issuer}</span>
                <p>{c.description}</p>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="cert-card__link">
                  <FontAwesomeIcon icon="external-link-alt" /> {c.cta}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- ACHIEVEMENTS ---------- */}
      <section id="achievements" className="section">
        <div className="container">
          <SectionTitle>Achievements</SectionTitle>
          <motion.div
            className="ach-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {ACHIEVEMENTS.map((a) => (
              <motion.div key={a.title} className="card ach-card" variants={fadeUp}>
                <FontAwesomeIcon icon="trophy" className="ach-card__icon" />
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="section">
        <div className="container">
          <SectionTitle>Get In Touch</SectionTitle>
          <motion.div
            className="card contact-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p>
              I'm actively exploring new opportunities and enjoy connecting with fellow
              developers and potential collaborators. Let's build something great together!
            </p>
            <StarBorder
              href="mailto:mailrahul3201@gmail.com"
              className="btn btn--primary"
              speed={4}
            >
              <FontAwesomeIcon icon="paper-plane" /> Send Email
            </StarBorder>
            <div className="contact-card__socials">
              {SOCIALS.filter((s) => s.label !== "Email").map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.1 }}
                >
                  <FontAwesomeIcon icon={s.icon} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="container">
          <p>
            © 2024 Rahul Kumar — Designed & Built with{" "}
            <FontAwesomeIcon icon="heart" className="heart" />, React & Framer Motion.
          </p>
        </div>
      </footer>
    </div>
    </ClickSpark>
  );
}
