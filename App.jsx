import { useState, useEffect, useRef } from "react";
import {
  Code2, Database, Brain, Server, GitBranch, Terminal, LineChart,
  Boxes, Github, Linkedin, Mail, Instagram, Twitter,
  Download, ArrowRight, ExternalLink, FolderGit2, Award,
  ChevronDown, Menu, X, Sparkles, MapPin,
} from "lucide-react";

/* =====================================================================
   DATA
===================================================================== */

const ROLES = [
  "Python Developer",
  "AI Engineer",
  "Machine Learning Engineer",
  "Data Analyst",
  "React Developer",
  "Freelancer",
];

const NAV_LINKS = ["About", "Skills", "Services", "Projects", "Experience", "Contact"];

const STATS = [
  { value: "1+", label: "Years Experience" },
  { value: "10+", label: "Projects Delivered" },
  { value: "6+", label: "Certifications" },
  { value: "20+", label: "Technologies" },
  { value: "100%", label: "Client Satisfaction" },
];

const SKILL_GROUPS = [
  {
    title: "Programming",
    icon: Terminal,
    skills: [
      { name: "Python", level: 92 },
      { name: "JavaScript", level: 85 },
      { name: "SQL", level: 88 },
      { name: "Java", level: 70 },
    ],
  },
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "React", level: 87 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML / CSS", level: 92 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    title: "Backend & Databases",
    icon: Server,
    skills: [
      { name: "Node / Express", level: 82 },
      { name: "MongoDB", level: 85 },
      { name: "MySQL / PostgreSQL", level: 83 },
      { name: "Oracle SQL", level: 78 },
    ],
  },
  {
    title: "Machine Learning",
    icon: Brain,
    skills: [
      { name: "Scikit-learn", level: 86 },
      { name: "Pandas / NumPy", level: 90 },
      { name: "TensorFlow", level: 75 },
      { name: "Matplotlib / Seaborn", level: 84 },
    ],
  },
];

const SERVICES = [
  {
    icon: Terminal,
    title: "Python Development & Automation",
    desc: "Scripts, desktop apps, and workflow automation that remove repetitive work from your business.",
    price: "From $150",
    delivery: "3–7 days",
  },
  {
    icon: Server,
    title: "API Development",
    desc: "REST APIs built with FastAPI, Flask, or Django — documented and ready to integrate.",
    price: "From $250",
    delivery: "5–10 days",
  },
  {
    icon: Brain,
    title: "Machine Learning & AI Solutions",
    desc: "Predictive models and AI features trained on your data, deployed and explainable.",
    price: "From $400",
    delivery: "1–3 weeks",
  },
  {
    icon: LineChart,
    title: "Data Analytics & Dashboards",
    desc: "Cleaning, visualization, and Power BI dashboards that turn raw data into decisions.",
    price: "From $200",
    delivery: "5–10 days",
  },
  {
    icon: Database,
    title: "SQL & ETL Pipelines",
    desc: "Database design, optimization, and ETL pipelines that keep your data flowing reliably.",
    price: "From $300",
    delivery: "1–2 weeks",
  },
  {
    icon: Boxes,
    title: "Full-Stack MERN Development",
    desc: "End-to-end web applications — React front end, Node/Express back end, MongoDB storage.",
    price: "From $600",
    delivery: "2–4 weeks",
  },
];

const PROJECTS = [
  {
    title: "InternConnect",
    tag: "Internship Portal",
    desc: "A full internship management platform with role-based access, resume uploads, and weekly progress tracking.",
    stack: ["React", "Express", "Node", "MongoDB"],
    features: ["Authentication", "Role-based access", "Resume upload", "Weekly reports", "Admin dashboard"],
  },
  {
    title: "Customer Churn Prediction",
    tag: "Machine Learning",
    desc: "Predictive model identifying at-risk customers, giving businesses time to act before losing them.",
    stack: ["Python", "Scikit-learn", "Pandas"],
    features: ["Feature engineering", "Model comparison", "Churn scoring", "Explainability report"],
  },
  {
    title: "Movie Recommendation System",
    tag: "Machine Learning",
    desc: "Content and collaborative filtering engine suggesting films based on user taste.",
    stack: ["Python", "Pandas", "NumPy"],
    features: ["Similarity scoring", "Cold-start handling", "Evaluation metrics"],
  },
  {
    title: "AI Chatbot",
    tag: "AI / NLP",
    desc: "Conversational assistant handling common business queries with context-aware responses.",
    stack: ["Python", "NLP", "React"],
    features: ["Intent detection", "Context memory", "Web widget"],
  },
  {
    title: "Sales Dashboard",
    tag: "Data Analytics",
    desc: "Interactive Power BI dashboard tracking revenue, regional performance, and sales trends.",
    stack: ["Power BI", "SQL", "Excel"],
    features: ["Live filters", "Trend forecasting", "Regional breakdown"],
  },
  {
    title: "Employee Analytics",
    tag: "Data Analytics",
    desc: "HR analytics suite surfacing attrition risk, performance trends, and headcount planning data.",
    stack: ["Python", "Power BI", "SQL"],
    features: ["Attrition modeling", "Department insights", "Automated refresh"],
  },
];

const EXPERIENCE = [
  {
    company: "Ninestars Global IT",
    role: "Data Specialist",
    period: "Current",
    points: ["Subject Matter Expert (SME)", "ML Ops & ETL pipelines", "Data quality ownership", "Spot Recognition Award"],
  },
  {
    company: "NoviTech",
    role: "AI / ML Intern",
    period: "Internship",
    points: ["Built predictive models", "Delivered analytics reports"],
  },
  {
    company: "BlackStone",
    role: "MERN Developer",
    period: "Previous",
    points: ["React front-end development", "Node & MongoDB back end"],
  },
];

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Mail, label: "Email", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "X / Twitter", href: "#" },
];

const FLOATING_TECH = ["Python", "React.js", "MongoDB", "Git", "ML", "SQL", "Docker", "ETL"];

/* =====================================================================
   HELPERS
===================================================================== */

// Scroll-reveal wrapper — no external animation library required.
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-[#9CA3AF] font-[Inter]">
      <Sparkles size={12} className="text-[#06B6D4]" />
      {children}
    </div>
  );
}

/* =====================================================================
   TYPING TEXT
===================================================================== */

function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;

    if (!deleting && subIndex < current.length) {
      timeout = setTimeout(() => setSubIndex((s) => s + 1), 65);
    } else if (!deleting && subIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1400);
    } else if (deleting && subIndex > 0) {
      timeout = setTimeout(() => setSubIndex((s) => s - 1), 35);
    } else if (deleting && subIndex === 0) {
      setDeleting(false);
      setRoleIndex((r) => (r + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, roleIndex]);

  return (
    <span className="text-[#06B6D4]">
      {ROLES[roleIndex].slice(0, subIndex)}
      <span className="inline-block w-[2px] h-[1em] bg-[#06B6D4] ml-1 align-middle animate-pulse" />
    </span>
  );
}

/* =====================================================================
   NAV
===================================================================== */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-[#030712]/80 border-b border-white/[0.06]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="font-[Space_Grotesk] font-bold text-lg tracking-tight text-white">
          Manoj<span className="text-[#06B6D4]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-[#9CA3AF] hover:text-white transition-colors font-[Inter]"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          >
            Hire Me
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#030712]/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-sm text-[#9CA3AF] hover:text-white transition-colors font-[Inter]"
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 py-2 text-sm font-semibold text-white text-center"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}

/* =====================================================================
   HERO
===================================================================== */

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* animated gradient mesh */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-[#2563EB]/25 blur-[120px] animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] rounded-full bg-[#06B6D4]/20 blur-[120px] animate-[float_11s_ease-in-out_infinite_reverse]" />
        <div className="absolute bottom-0 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#3B82F6]/15 blur-[120px] animate-[float_13s_ease-in-out_infinite]" />
      </div>

      {/* floating tech badges — signature hero element */}
      <div className="hidden lg:block">
        {FLOATING_TECH.map((tech, i) => (
          <div
            key={tech}
            className="absolute rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-md px-3 py-2 text-xs font-medium text-[#9CA3AF] font-[Space_Grotesk] animate-[float_7s_ease-in-out_infinite]"
            style={{
              top: `${12 + ((i * 9) % 70)}%`,
              left: i % 2 === 0 ? `${4 + ((i * 6) % 12)}%` : "auto",
              right: i % 2 !== 0 ? `${4 + ((i * 6) % 12)}%` : "auto",
              animationDelay: `${i * 0.6}s`,
            }}
          >
            {tech}
          </div>
        ))}
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <SectionEyebrow>Available for freelance work</SectionEyebrow>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 font-[Poppins] font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] text-white">
            Building Intelligent Software
            <br />
            That Solves <span className="text-[#06B6D4]">Real Business Problems</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 font-[Space_Grotesk] text-xl sm:text-2xl text-white/80 h-8">
            <TypingRoles />
          </p>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-6 max-w-2xl mx-auto text-[#9CA3AF] font-[Inter] leading-relaxed">
            I'm Manoj Gururajan — I specialize in Python, AI/ML, data analytics, ETL pipelines,
            SQL, automation, and full-stack MERN development, helping businesses automate
            processes, build scalable applications, and turn data into decisions.
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Hire Me
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.08] transition-colors"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#9CA3AF] hover:text-white transition-colors"
            >
              View Projects
            </a>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-5 gap-6 max-w-3xl mx-auto">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-[Space_Grotesk] font-bold text-2xl sm:text-3xl text-white">{s.value}</div>
                <div className="mt-1 text-xs text-[#9CA3AF] font-[Inter]">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#9CA3AF] animate-bounce"
        aria-label="Scroll to About section"
      >
        <ChevronDown size={22} />
      </a>
    </section>
  );
}

/* =====================================================================
   ABOUT
===================================================================== */

function About() {
  const timeline = [
    { year: "Now", title: "MCA (in progress)", desc: "Deepening formal foundations in computer applications while working full-time." },
    { year: "Current", title: "Data Specialist — Ninestars Global IT", desc: "Owning data quality, ETL pipelines, and ML Ops as an SME." },
    { year: "Earlier", title: "AI/ML Intern — NoviTech", desc: "Built predictive models and delivered analytics reports." },
    { year: "Earlier", title: "MERN Developer — BlackStone", desc: "Shipped full-stack features across React, Node, and MongoDB." },
  ];

  return (
    <section id="about" className="py-28 px-6 lg:px-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        <Reveal>
          <SectionEyebrow>About</SectionEyebrow>
          <h2 className="mt-4 font-[Poppins] font-bold text-3xl sm:text-4xl text-white">
            From curiosity about data<br />to shipping real systems.
          </h2>
          <p className="mt-6 text-[#9CA3AF] font-[Inter] leading-relaxed">
            I started out fascinated by what data could tell us — and that curiosity turned into a
            career spent building the pipelines, models, and applications that let businesses act
            on it. Today I move fluidly between Python-driven ML work and full-stack MERN builds,
            because most real business problems don't respect the line between "data" and
            "software."
          </p>
          <p className="mt-4 text-[#9CA3AF] font-[Inter] leading-relaxed">
            My mission is simple: build software that is clean enough to maintain, smart enough to
            matter, and reliable enough for a client to trust with their business. I'm currently
            pursuing my MCA alongside client and full-time data work, treating every project as a
            chance to sharpen both ends of that spectrum.
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-[#9CA3AF] font-[Inter]">
            <MapPin size={16} className="text-[#06B6D4]" />
            Open to remote freelance projects, worldwide.
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative pl-8 border-l border-white/10 space-y-10">
            {timeline.map((item, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[2.35rem] top-1 w-3 h-3 rounded-full bg-[#06B6D4] shadow-[0_0_0_4px_rgba(6,182,212,0.15)]" />
                <div className="text-xs font-[Space_Grotesk] text-[#06B6D4] font-semibold">{item.year}</div>
                <div className="mt-1 font-[Poppins] font-semibold text-white">{item.title}</div>
                <p className="mt-1 text-sm text-[#9CA3AF] font-[Inter] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =====================================================================
   SKILLS
===================================================================== */

function Skills() {
  return (
    <section id="skills" className="py-28 px-6 lg:px-10 bg-white/[0.02] border-y border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center">
          <SectionEyebrow>Skills</SectionEyebrow>
          <h2 className="mt-4 font-[Poppins] font-bold text-3xl sm:text-4xl text-white">
            The stack behind the work
          </h2>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, gi) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={gi * 100}>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-6 h-full">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-gradient-to-br from-[#2563EB] to-[#06B6D4] p-2">
                      <Icon size={18} className="text-white" />
                    </div>
                    <h3 className="font-[Poppins] font-semibold text-white">{group.title}</h3>
                  </div>

                  <div className="mt-6 space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between text-xs font-[Inter] text-[#9CA3AF] mb-1.5">
                          <span>{skill.name}</span>
                          <span>{skill.level}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all duration-1000"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   SERVICES
===================================================================== */

function Services() {
  return (
    <section id="services" className="py-28 px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center">
          <SectionEyebrow>Services</SectionEyebrow>
          <h2 className="mt-4 font-[Poppins] font-bold text-3xl sm:text-4xl text-white">
            How I can help your business
          </h2>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 100}>
                <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.04] p-6 h-full hover:border-[#06B6D4]/40 hover:bg-white/[0.06] transition-all duration-300">
                  <div className="inline-flex rounded-lg bg-gradient-to-br from-[#2563EB] to-[#06B6D4] p-2.5">
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="mt-5 font-[Poppins] font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-[#9CA3AF] font-[Inter] leading-relaxed">{s.desc}</p>

                  <div className="mt-5 flex items-center justify-between text-xs font-[Inter] text-[#9CA3AF] border-t border-white/[0.06] pt-4">
                    <span className="text-[#10B981] font-semibold">{s.price}</span>
                    <span>{s.delivery}</span>
                  </div>

                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#06B6D4] group-hover:gap-2.5 transition-all"
                  >
                    Get a quote <ArrowRight size={14} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   PROJECTS
===================================================================== */

function Projects() {
  return (
    <section id="projects" className="py-28 px-6 lg:px-10 bg-white/[0.02] border-y border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center">
          <SectionEyebrow>Featured Projects</SectionEyebrow>
          <h2 className="mt-4 font-[Poppins] font-bold text-3xl sm:text-4xl text-white">
            Selected work
          </h2>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 100}>
              <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.04] overflow-hidden h-full flex flex-col hover:-translate-y-1 hover:border-[#06B6D4]/40 transition-all duration-300">
                <div className="h-36 bg-gradient-to-br from-[#2563EB]/30 via-[#06B6D4]/20 to-transparent flex items-center justify-center border-b border-white/[0.06]">
                  <FolderGit2 size={36} className="text-white/70" />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-[Space_Grotesk] text-[#06B6D4] font-semibold">{p.tag}</span>
                  <h3 className="mt-1.5 font-[Poppins] font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#9CA3AF] font-[Inter] leading-relaxed flex-1">{p.desc}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-[Inter] rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[#9CA3AF]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-4 border-t border-white/[0.06] pt-4 text-xs font-[Inter]">
                    <a href="#" className="inline-flex items-center gap-1 text-[#9CA3AF] hover:text-white transition-colors">
                      <Github size={14} /> Code
                    </a>
                    <a href="#" className="inline-flex items-center gap-1 text-[#9CA3AF] hover:text-white transition-colors">
                      <ExternalLink size={14} /> Live
                    </a>
                    <a href="#" className="inline-flex items-center gap-1 text-[#06B6D4] font-semibold ml-auto">
                      Case Study
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   EXPERIENCE
===================================================================== */

function Experience() {
  return (
    <section id="experience" className="py-28 px-6 lg:px-10">
      <div className="max-w-4xl mx-auto">
        <Reveal className="text-center">
          <SectionEyebrow>Experience</SectionEyebrow>
          <h2 className="mt-4 font-[Poppins] font-bold text-3xl sm:text-4xl text-white">
            Where I've worked
          </h2>
        </Reveal>

        <div className="mt-16 relative pl-8 border-l border-white/10 space-y-12">
          {EXPERIENCE.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 120}>
              <div className="relative">
                <span className="absolute -left-[2.35rem] top-1 w-3 h-3 rounded-full bg-[#2563EB] shadow-[0_0_0_4px_rgba(37,99,235,0.15)]" />
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="font-[Poppins] font-semibold text-lg text-white">{exp.company}</h3>
                  <span className="text-xs font-[Space_Grotesk] text-[#06B6D4]">{exp.period}</span>
                </div>
                <div className="text-sm text-[#9CA3AF] font-[Inter]">{exp.role}</div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {exp.points.map((pt) => (
                    <li
                      key={pt}
                      className="text-xs font-[Inter] rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[#9CA3AF] flex items-center gap-1.5"
                    >
                      <Award size={11} className="text-[#10B981]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   CONTACT + FOOTER
===================================================================== */

function Contact() {
  return (
    <section id="contact" className="py-28 px-6 lg:px-10 bg-white/[0.02] border-y border-white/[0.06]">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <SectionEyebrow>Contact</SectionEyebrow>
          <h2 className="mt-4 font-[Poppins] font-bold text-3xl sm:text-4xl text-white">
            Let's build something worth shipping.
          </h2>
          <p className="mt-4 text-[#9CA3AF] font-[Inter] max-w-xl mx-auto">
            Tell me about your project — I'll get back to you within a day with next steps.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <form
            className="mt-12 grid sm:grid-cols-2 gap-4 text-left"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-[#9CA3AF] font-[Inter] focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4]"
              placeholder="Your name"
            />
            <input
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-[#9CA3AF] font-[Inter] focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4]"
              placeholder="Email address"
              type="email"
            />
            <input
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-[#9CA3AF] font-[Inter] focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4]"
              placeholder="Service you're interested in"
            />
            <input
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-[#9CA3AF] font-[Inter] focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4]"
              placeholder="Budget range"
            />
            <textarea
              className="sm:col-span-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-[#9CA3AF] font-[Inter] min-h-[120px] focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4]"
              placeholder="Tell me about your project"
            />
            <div className="sm:col-span-2 flex flex-wrap gap-4 justify-center mt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.08] transition-colors"
              >
                Book a Meeting
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 lg:px-10 py-12">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="font-[Space_Grotesk] font-bold text-white">
          Manoj<span className="text-[#06B6D4]">.</span>
        </div>

        <div className="flex items-center gap-4">
          {SOCIALS.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="rounded-full border border-white/10 bg-white/[0.04] p-2.5 text-[#9CA3AF] hover:text-white hover:border-[#06B6D4]/40 transition-colors"
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>

        <div className="text-xs text-[#9CA3AF] font-[Inter]">
          © {new Date().getFullYear()} Manoj Gururajan. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* =====================================================================
   ROOT APP
===================================================================== */

export default function App() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] text-white font-[Inter] selection:bg-[#06B6D4] selection:text-[#030712]">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
      `}</style>

      <Nav />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
