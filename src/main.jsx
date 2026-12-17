import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Menu, X, Github, Linkedin, Mail, MapPin,
  Download, Code2, Layers3, Database, Globe, ExternalLink, BriefcaseBusiness,
  GraduationCap, Send, CheckCircle2, Sparkles
} from "lucide-react";
import "./index.css";

const navItems = [
  ["Home", "#home"], ["About", "#about"], ["Skills", "#skills"],
  ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]
];

const skills = [
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript ES6+", "React.js", "Tailwind CSS"] },
  { title: "Backend & Database", items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "MySQL"] },
  { title: "CMS & Tools", items: ["WordPress", "Elementor", "WooCommerce", "Git & GitHub", "Postman"] },
];

const projects = [
  {
    name: "LuxuryShop",
    type: "MERN Stack E-commerce",
    description: "A full-stack e-commerce project with a React frontend, Express API, MongoDB data layer and Cloudinary product image handling.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    live: "https://luxury-shop-rho.vercel.app/",
    code: "https://github.com/"
  },
  {
    name: "Developer Portfolio",
    type: "Personal Website",
    description: "A responsive portfolio to present development skills, experience, selected work and a direct contact option.",
    stack: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    live: "#home",
    code: "https://github.com/"
  },
  {
    name: "Contact Form API",
    type: "Backend Project",
    description: "A contact form workflow using an Express backend and Nodemailer to process and send submitted messages.",
    stack: ["Node.js", "Express", "Nodemailer", "REST API"],
    live: "",
    code: "https://github.com/"
  },
];

const experience = [
  {
    role: "Frontend Developer — WordPress",
    company: "Savior Marketing India Pvt. Ltd.",
    period: "Nov 2023 – Dec 2026",
    points: [
      "Built and maintained 20+ responsive WordPress websites using Elementor, HTML, CSS and JavaScript.",
      "Converted Figma and Photoshop designs into responsive pages and implemented client revision requests.",
      "Worked with WooCommerce, forms, SMTP setup, on-page SEO updates and website performance improvements.",
      "Collaborated with UI/UX designers and backend developers, and supported QA fixes and website maintenance."
    ]
  },
  {
    role: "MERN Stack Training",
    company: "Avion",
    period: "Completed",
    points: [
      "Practised React, Node.js, Express.js and MongoDB through hands-on learning and projects.",
      "Worked with REST API methods, CRUD operations, middleware and Git/GitHub workflows."
    ]
  }
];

const education = [
  { year: "2024 – Present", title: "Bachelor of Computer Applications (BCA)", place: "Rabindranath Tagore University, Bhopal" },
  { year: "2024", title: "Higher Secondary (12th)", place: "MP State Open School" },
  { year: "2021", title: "ITI — COPA", place: "Computer Operator and Programming Assistant" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.07] bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="font-display text-xl font-bold tracking-tight">Harsh<span className="accent-text">.</span></a>
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map(([label, href]) => <a key={label} href={href} className="text-sm text-zinc-400 transition hover:text-white">{label}</a>)}
        </nav>
        <a href="#contact" className="btn-primary hidden rounded-full px-5 py-2.5 text-sm font-bold md:inline-flex">Let's talk <ArrowUpRight size={16} className="ml-2" /></a>
        <button onClick={() => setOpen(!open)} aria-label="Toggle navigation" className="rounded-lg border border-white/10 p-2 text-zinc-200 md:hidden">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && <nav className="border-t border-white/10 bg-zinc-950 px-5 py-3 md:hidden">
        {navItems.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href} className="block py-3 text-sm text-zinc-300">{label}</a>)}
      </nav>}
    </header>
  );
}

function SectionHeading({ kicker, title, subtitle }) {
  return <div className="mb-12 max-w-2xl">
    <p className="section-kicker mb-4">{kicker}</p>
    <h2 className="section-title">{title}</h2>
    {subtitle && <p className="mt-5 max-w-xl leading-7 text-zinc-400">{subtitle}</p>}
  </div>;
}

function Hero() {
  return <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 lg:px-8">
    <div className="soft-grid absolute inset-0 opacity-70" />
    <div className="hero-glow absolute right-[-8rem] top-20 h-[34rem] w-[34rem] rounded-full" />
    <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
      <div>
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.07] px-4 py-2 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" /> Open to MERN / Frontend opportunities
        </div>
        <p className="mb-4 text-lg text-zinc-400">Hello, I'm</p>
        <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-[-.055em] sm:text-7xl xl:text-[5.6rem]">Harsh<br /><span className="accent-text">Chouhan.</span></h1>
        <h2 className="mt-6 font-display text-xl font-semibold text-zinc-200 sm:text-2xl">Frontend &amp; MERN Stack Developer</h2>
        <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400">
          I build responsive, user-friendly websites and web applications. I bring 2+ years of WordPress frontend experience and hands-on MERN stack project practice.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary inline-flex items-center rounded-full px-6 py-3.5 text-sm font-bold">Explore projects <ArrowUpRight size={17} className="ml-2" /></a>
          <a href="#contact" className="btn-outline inline-flex items-center rounded-full px-6 py-3.5 text-sm font-semibold">Contact me <Mail size={16} className="ml-2" /></a>
        </div>
        <div className="mt-10 flex items-center gap-5 text-zinc-500">
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/harsh-chouhan-6b326225b/" target="_blank" rel="noreferrer" className="transition hover:text-white"><Linkedin size={20} /></a>
          <a aria-label="GitHub" href="https://github.com/" target="_blank" rel="noreferrer" className="transition hover:text-white"><Github size={20} /></a>
          <a aria-label="Email" href="mailto:harshchouhan4547@gmail.com" className="transition hover:text-white"><Mail size={20} /></a>
          <span className="h-px w-14 bg-zinc-800" />
          <span className="text-xs">Dewas, Madhya Pradesh, India</span>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -inset-5 rounded-[2.5rem] border border-rose-400/20 rotate-6" />
        <div className="glass relative overflow-hidden rounded-[2rem] p-7 sm:p-9">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-rose-500/10 blur-3xl" />
          <div className="relative flex aspect-[4/4.4] flex-col items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 via-zinc-900 to-rose-950/50">
            <div className="font-display text-8xl font-bold tracking-[-.09em] text-white sm:text-9xl">HC<span className="accent-text">.</span></div>
            <p className="mt-5 text-xs uppercase tracking-[.28em] text-zinc-400">Build · Learn · Improve</p>
            <div className="absolute bottom-5 left-5 right-5 flex justify-between border-t border-white/10 pt-4 text-xs text-zinc-500"><span>Developer</span><span>India / IN</span></div>
          </div>
          <div className="relative mt-5 flex items-center justify-between text-sm">
            <div><p className="font-semibold text-white">Focused on the web</p><p className="mt-1 text-xs text-zinc-500">Frontend to full stack</p></div>
            <Sparkles className="text-rose-300" size={22} />
          </div>
        </div>
      </div>
    </div>
    <a href="#about" aria-label="Scroll to about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-zinc-500 transition hover:text-white md:block"><ArrowDown className="animate-bounce" /></a>
  </section>;
}

function About() {
  return <section id="about" className="border-t border-white/[.06] px-5 py-24 lg:px-8">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <SectionHeading kicker="A little about me" title={<>Turning ideas into <span className="accent-text">web experiences.</span></>} />
      <div className="pt-1">
        <p className="text-lg leading-8 text-zinc-300">I'm a web developer from Dewas, Madhya Pradesh, with professional experience in WordPress frontend development and a growing focus on full-stack JavaScript development.</p>
        <p className="mt-5 leading-8 text-zinc-400">My work includes building responsive WordPress and Elementor websites, translating design files into clean layouts, improving page performance and collaborating with design and backend teams. Alongside that experience, I've trained in the MERN stack and built projects to strengthen my React and backend skills.</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {[["2+ years","Web development experience"],["20+","Websites built / maintained"],["MERN","Full-stack learning focus"]].map(([big, small]) =>
            <div key={big} className="glass rounded-2xl p-5"><p className="font-display text-3xl font-bold accent-text">{big}</p><p className="mt-2 text-xs leading-5 text-zinc-500">{small}</p></div>
          )}
        </div>
      </div>
    </div>
  </section>;
}

function Skills() {
  const icons = [<Globe size={20} />, <Database size={20} />, <Layers3 size={20} />];
  return <section id="skills" className="bg-zinc-900/40 px-5 py-24 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionHeading kicker="What I work with" title={<>Skills &amp; <span className="accent-text">technologies.</span></>} subtitle="A practical toolkit built through professional website work, training and personal projects." />
      <div className="grid gap-5 md:grid-cols-3">
        {skills.map((group, i) => <div key={group.title} className="glass card-hover rounded-2xl p-7">
          <div className="mb-6 inline-flex rounded-xl bg-rose-400/10 p-3 text-rose-300">{icons[i]}</div>
          <h3 className="font-display text-xl font-bold">{group.title}</h3>
          <div className="mt-6 flex flex-wrap gap-2">{group.items.map(item => <span key={item} className="rounded-lg border border-white/10 bg-white/[.03] px-3 py-2 text-xs text-zinc-300">{item}</span>)}</div>
        </div>)}
      </div>
      <p className="mt-6 text-xs leading-6 text-zinc-500">Note: Skill list reflects hands-on exposure and learning. It does not imply professional production experience with every listed technology.</p>
    </div>
  </section>;
}

function Experience() {
  return <section id="experience" className="px-5 py-24 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionHeading kicker="My journey" title={<>Experience &amp; <span className="accent-text">training.</span></>} />
      <div className="relative ml-2 space-y-8 border-l border-rose-400/30 pl-8 md:ml-4">
        {experience.map(item => <article key={item.role} className="glass relative rounded-2xl p-6 sm:p-8">
          <span className="absolute -left-[2.62rem] top-8 h-3 w-3 rounded-full border-2 border-zinc-950 bg-rose-400 ring-4 ring-rose-400/10" />
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div><p className="section-kicker mb-2">{item.period}</p><h3 className="font-display text-xl font-bold sm:text-2xl">{item.role}</h3><p className="mt-1 text-sm text-zinc-400">{item.company}</p></div>
            <BriefcaseBusiness className="hidden text-rose-300 sm:block" />
          </div>
          <ul className="mt-6 space-y-3">{item.points.map(point => <li key={point} className="flex gap-3 text-sm leading-7 text-zinc-400"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />{point}</li>)}</ul>
        </article>)}
      </div>
    </div>
  </section>;
}

function Projects() {
  return <section id="projects" className="bg-zinc-900/40 px-5 py-24 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionHeading kicker="Selected work" title={<>Projects I've <span className="accent-text">built.</span></>} subtitle="A selection of personal and learning projects. Replace the repository links with your actual GitHub project URLs before publishing." />
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, i) => <article key={project.name} className="glass card-hover flex flex-col rounded-2xl p-6">
          <div className="mb-6 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-zinc-800 to-rose-950/50">
            {i === 0 ? <div className="text-center"><Layers3 className="mx-auto mb-3 text-rose-300" size={38} /><span className="font-display text-2xl font-bold">Luxury<span className="accent-text">Shop</span></span></div> :
             i === 1 ? <div className="font-display text-6xl font-bold">HC<span className="accent-text">.</span></div> :
             <Code2 className="text-rose-300" size={48} />}
          </div>
          <p className="section-kicker">{project.type}</p>
          <h3 className="mt-2 font-display text-xl font-bold">{project.name}</h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">{project.stack.map(tag => <span key={tag} className="rounded-md bg-white/[.06] px-2.5 py-1.5 text-[11px] text-zinc-400">{tag}</span>)}</div>
          <div className="mt-6 flex gap-4 border-t border-white/[.08] pt-5 text-sm font-semibold">
            {project.live && <a href={project.live} target={project.live.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="inline-flex items-center gap-2 text-zinc-200 hover:text-rose-300">Live demo <ExternalLink size={14} /></a>}
            <a href={project.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white"><Github size={15} /> Code</a>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

function Education() {
  return <section className="px-5 py-24 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionHeading kicker="Learning" title={<>Education &amp; <span className="accent-text">background.</span></>} />
      <div className="grid gap-4 md:grid-cols-3">
        {education.map(item => <div key={item.title} className="glass card-hover rounded-2xl p-6">
          <GraduationCap className="mb-5 text-rose-300" size={23} />
          <p className="section-kicker">{item.year}</p>
          <h3 className="mt-3 font-display text-lg font-bold">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-500">{item.place}</p>
        </div>)}
      </div>
    </div>
  </section>;
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setSending(true); setStatus("");
    const endpoint = import.meta.env.VITE_CONTACT_API_URL;
    if (!endpoint) {
      const body = `Hi Harsh,%0D%0A%0D%0A${encodeURIComponent(form.message)}%0D%0A%0D%0AFrom: ${encodeURIComponent(form.name)} (${encodeURIComponent(form.email)})`;
      window.location.href = `mailto:harshchouhan4547@gmail.com?subject=${encodeURIComponent(form.subject || "Portfolio enquiry")}&body=${body}`;
      setStatus("Your email app should open with the message ready to send.");
      setSending(false);
      return;
    }
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Message could not be sent.");
      setStatus("Message sent successfully. Thank you!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("Could not send the message. Please try again or email me directly.");
    } finally { setSending(false); }
  }
  return <section id="contact" className="border-t border-white/[.06] px-5 py-24 lg:px-8">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div>
        <SectionHeading kicker="Get in touch" title={<>Let's build something <span className="accent-text">useful.</span></>} subtitle="Have a role, project or collaboration in mind? Send me a message." />
        <div className="space-y-5">
          <a href="mailto:harshchouhan4547@gmail.com" className="flex items-center gap-4 text-sm text-zinc-300 hover:text-rose-300"><span className="rounded-xl bg-rose-400/10 p-3 text-rose-300"><Mail size={19} /></span>harshchouhan4547@gmail.com</a>
          <div className="flex items-center gap-4 text-sm text-zinc-300"><span className="rounded-xl bg-rose-400/10 p-3 text-rose-300"><MapPin size={19} /></span>Dewas, Madhya Pradesh, India</div>
          <a href="https://www.linkedin.com/in/harsh-chouhan-6b326225b/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-sm text-zinc-300 hover:text-rose-300"><span className="rounded-xl bg-rose-400/10 p-3 text-rose-300"><Linkedin size={19} /></span>Connect on LinkedIn</a>
        </div>
      </div>
      <form onSubmit={submit} className="glass rounded-2xl p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {["name", "email", "subject"].map(field => <label key={field} className={`block ${field === "subject" ? "sm:col-span-2" : ""}`}>
            <span className="mb-2 block text-xs font-semibold capitalize text-zinc-400">{field}</span>
            <input required name={field} type={field === "email" ? "email" : "text"} value={form[field]} onChange={update} placeholder={field === "name" ? "Your name" : field === "email" ? "you@example.com" : "How can I help?"} className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-rose-400/60" />
          </label>)}
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-xs font-semibold text-zinc-400">Message</span>
            <textarea required rows="5" name="message" value={form.message} onChange={update} placeholder="Tell me a little about your opportunity..." className="w-full resize-y rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-rose-400/60" />
          </label>
        </div>
        <button disabled={sending} className="btn-primary mt-6 inline-flex items-center rounded-full px-6 py-3.5 text-sm font-bold disabled:opacity-60">{sending ? "Sending..." : "Send message"} <Send size={15} className="ml-2" /></button>
        {status && <p role="status" className="mt-4 flex items-start gap-2 text-sm text-zinc-300"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-400" />{status}</p>}
        <p className="mt-4 text-xs leading-5 text-zinc-600">Without an API URL, this form opens your default email app. To send directly from the website, configure your backend endpoint in the .env file.</p>
      </form>
    </div>
  </section>;
}

function App() {
  return <>
    <Header />
    <main>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </main>
    <footer className="border-t border-white/[.07] px-5 py-8 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-zinc-600 sm:flex-row">
        <p>© {new Date().getFullYear()} Harsh Chouhan. Built with React &amp; Tailwind CSS.</p>
        <a href="#home" className="inline-flex items-center gap-2 hover:text-rose-300">Back to top <ArrowUpRight size={13} /></a>
      </div>
    </footer>
  </>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);