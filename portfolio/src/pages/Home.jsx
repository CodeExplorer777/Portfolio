import SkillGroup from "../components/SkillGroup";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowUp, Github, Linkedin, Mail, Menu, X, MapPin, Download } from "lucide-react";
import { siReact, siNodedotjs, siPostgresql, siPython, siGit, siJavascript } from "simple-icons";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { skillCategories } from "../data/skills";
import "@fontsource-variable/manrope";

const sections = ["Home", "Projects", "Journey", "Skills", "Contact"];
const email = "mailto:" + profile.email;
const chapters = [
  ["2022", "Starting at GEC Modasa", "I began my B.E. in Computer Engineering at Government Engineering College, Modasa. Data structures and databases gave me two ways to approach the same question. How should a program organize the information it needs?"],
  ["2024", "Learning to build APIs", "I studied Python through IIT Bombay and learned to build REST APIs with PHP through Udemy. I was starting to see how the pieces behind a web page fit together."],
  ["July 2025", "Two ways to work with data", "As a Flutter intern at INFOLABZ, I built and debugged mobile interfaces. At IBM CSRBOX, my team used machine learning and visualization to explore climate action. I also earned my responsive web design certification from freeCodeCamp that year."],
  ["Dec 2025 – Jan 2026", "Tracking vessels at sea", "As a software developer intern at Infosys Springboard, I worked on the backend of a maritime tracking system, connecting vessel data from external APIs to a live monitoring interface."],
  ["2026", "From college to enterprise software", "My backend internship at Alpha E Barcode Solutions took me into ERP development. I worked on authentication, APIs and database integration using .NET and PostgreSQL. My academic record includes an 8.1 CGPA and an Academic Excellence Award for maintaining a CPI above 8."]
];

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    function update() {
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      setActive(bottom ? "Contact" : sections.findLast(name =>
        document.getElementById(name.toLowerCase()).getBoundingClientRect().top < innerHeight * .35
      ) || "Home");
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header onKeyDown={e => e.key === "Escape" && setOpen(false)}>
    <div className="wrap bar" onClick={e => e.target.closest("a") && setOpen(false)}>
      <a className="brand" href="#home" aria-label="Kirtan Rathod home">KR<span>.</span></a>
      <nav className={open ? "open" : ""}>{sections.map(name =>
        <a key={name} aria-current={active === name ? "location" : undefined} href={"#" + name.toLowerCase()}>{name}</a>)}</nav>
      <a className="button resume" href="/Kirtan_Resume_Full_Stack.pdf" download>Resume <Download size={17}/></a>
      <button aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}

function Portrait() {
  return <div className="art">
    <svg width="0" height="0" aria-hidden="true"><defs>
      <clipPath id="cut" clipPathUnits="objectBoundingBox">
        <path transform="scale(.00125)" d="M80 800 Q98 628 160 549 Q183 524 308 466 L333 460 L335 440 Q311 414 308 381 Q286 347 301 318 Q289 299 303 229 L317 194 Q308 154 364 144 L395 136 L380 126 L416 134 L439 125 L462 141 Q480 140 502 177 L499 166 Q552 230 518 320 Q530 336 507 380 Q505 410 482 442 L485 463 Q502 468 517 494 Q604 526 628 553 Q664 602 675 800Z"/>
      </clipPath>
    </defs></svg>
    <div className="dots"/><div className="disc"/><div className="orbit"/>
    <div className="crop"><img src="/kirtan.png" alt="Kirtan Rathod"/></div>
    <svg className="spark" viewBox="0 0 80 80" aria-hidden="true">{[0,30,60,90,120,150].map(a=><path key={a} transform={'rotate('+a+' 40 40)'} stroke="currentColor" strokeWidth="8" d="M40 0V80"/>)}</svg>
    <svg className="rays" viewBox="0 0 80 80" aria-hidden="true"><path d="M10 46L31 62M37 18L49 49M69 11L67 42" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg>
  </div>
}

function Socials(){
  return <div className="social">
    <a href={profile.github} aria-label="GitHub"><Github/></a>
    <a href={profile.linkedin} aria-label="LinkedIn"><Linkedin/></a>
    <a href={email} aria-label="Email"><Mail/></a>
  </div>
}

export default function Home(){
  useEffect(()=>{
    const observer = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting})=>{
      if (isIntersecting) target.classList.add("visible");
      else if (target.getBoundingClientRect().top >= innerHeight) target.classList.remove("visible");
    }));
    document.querySelectorAll("article, .project, h2, details").forEach(el=>observer.observe(el));
    function press(event) {
      const control = event.target.closest("a, button, summary");
      if (!control || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      control.animate([{ scale: "1" }, { scale: control.matches(".project, summary") ? ".98" : ".93", offset: .32 }, { scale: "1" }],
        { duration: 300, easing: "ease-out" }); 
    }
    document.addEventListener("click", press);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", press);
    };
  },[]);
  return <>
    <Header/>
    <main className="wrap">
      <section id="home">
        <div className="intro">
          <div className="status">Available for work</div>
          <h1>Kirtan Rathod<span>.</span></h1>
          <h3>Full Stack <em>Developer<svg viewBox="0 0 200 16" aria-hidden="true"><path d="M3 13Q77 -2 196 7Q107 4 37 14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg></em></h3>
          <p>I build web apps from the database to the interface, with a focus on reliable APIs and thoughtful user experiences.</p>
          <div className="actions"><a className="button dark" href="#projects">View projects <ArrowDown/></a><a className="button" href="#contact">Get in touch <ArrowUpRight/></a></div>
          <div className="meta"><Socials/><div><MapPin size={17}/>{profile.location}</div></div>
        </div>
        <Portrait/>
      </section>
      <div className="stack"><small>Tech stack</small>{[siReact,siJavascript,siNodedotjs,siPython,siGit,siPostgresql].map(icon=><div key={icon.slug}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path}/></svg>{icon.title}</div>)}</div>
      <section id="projects">
        <h2>Selected projects<span>.</span></h2>
        {projects.map((p,i)=><a key={p.title} className="project" href={p.github}>
          <small>0{i+1}</small><div><h3>{p.title}</h3><p>{p.description}</p><strong>{p.tech.join("  ·  ")}</strong></div><ArrowUpRight/>
        </a>)}
      </section>
      <section id="journey" className="split">
        <h2>My journey<span>.</span></h2>
        <div>{chapters.map(([date,title,body])=><article key={date}><small>{date}</small><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section id="skills" className="split"><h2>Skills<span>.</span></h2>
        <div>{skillCategories.map((group, index) => (
          <SkillGroup key={group.title} {...group} expanded={index === 0}/>
        ))}</div>
      </section>
    </main> 
    <footer id="contact"><div className="wrap">
      <h2>Get in touch<span>.</span></h2>
      <a href={email}>{profile.email} <ArrowUpRight/></a>
      <div className="bar"><Socials/><a href="#home">Back to top <ArrowUp size={17}/></a></div>
    </div></footer>
  </>
}


