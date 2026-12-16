import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Layers3, BriefcaseBusiness, GraduationCap, ExternalLink } from "lucide-react";
import Orb from "./components/Orb";

gsap.registerPlugin(ScrollTrigger);

const skills = ["HTML & CSS", "JavaScript", "React basics", "PHP", "MySQL", "Python basics", "Git & GitHub", "AI tools"];
const projects = [
  { no:"01", name:"Assignment Management System", type:"Academic project", description:"A web-based system concept for managing assignment submissions, tracking work and organizing academic workflows.", stack:"PHP · MySQL · HTML · CSS", tag:"WEB APPLICATION" },
  { no:"02", name:"Riddhi Skin Clinic", type:"Client concept", description:"A clinic website concept focused on appointment requests, service information, location details and a simple doctor-facing workflow.", stack:"React · UI Design · Booking UX", tag:"HEALTHCARE WEB" },
  { no:"03", name:"Personal Portfolio", type:"Featured project", description:"This portfolio: a responsive digital identity with 3D visuals, motion-led storytelling and a clean project showcase.", stack:"React · TypeScript · Three.js · GSAP", tag:"CREATIVE DEVELOPMENT" }
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Projects", "Contact"];
  return <header className="site-header">
    <a className="brand" href="#home">DR<span>.</span></a>
    <nav className={open ? "nav-links nav-open" : "nav-links"}>
      {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
    </nav>
    <a className="header-cta" href="#contact">LET'S TALK <ArrowUpRight size={14}/></a>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header>;
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 150]);
  const opacity = useTransform(scrollY, [0, 550], [1, 0]);
  return <section id="home" className="hero section-shell">
    <div className="hero-grid"/>
    <div className="hero-copy">
      <motion.div className="eyebrow" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.15}}>
        <span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-year">INDIA · 2026</span>
      </motion.div>
      <motion.h1 style={{y,opacity}} initial={{opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{duration:.9,ease:[.2,.8,.2,1]}}>
        DIGITAL<br/><span>MINDS.</span><br/>REAL <i>IMPACT.</i>
      </motion.h1>
      <motion.div className="hero-bottom" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.55}}>
        <p>BCA graduate exploring the intersection of <b>web development, AI and creative technology.</b></p>
        <a href="#projects" className="round-link" aria-label="Explore projects"><ArrowDown size={20}/></a>
      </motion.div>
    </div>
    <motion.div className="hero-art" style={{y:useTransform(scrollY,[0,700],[0,-80])}} initial={{opacity:0,scale:.82}} animate={{opacity:1,scale:1}} transition={{duration:1.2,delay:.3}}>
      <div className="art-halo"/><Orb/>
      <div className="orbit-label orbit-one">CREATIVE<br/>TECHNOLOGY</div>
      <div className="orbit-label orbit-two">DESIGN × CODE</div>
      <div className="art-index">FIG. 001 — DIGITAL FORM</div>
    </motion.div>
    <div className="hero-side-note">SCROLL TO EXPLORE <span>↓</span></div>
    <div className="hero-number">01 / 05</div>
  </section>;
}

function Marquee() {
  return <div className="marquee-wrap"><div className="marquee-track">{[0,1].map(n=><div className="marquee-row" key={n}>{["BUILD","CREATE","LEARN","INNOVATE","BUILD","CREATE","LEARN","INNOVATE"].map((x,i)=><span key={i}>{x}<b>✳</b></span>)}</div>)}</div></div>;
}

function SectionHeading({kicker,title,number}:{kicker:string,title:React.ReactNode,number:string}) {
  return <div className="section-heading"><div className="section-kicker"><span>{number}</span> / {kicker}</div><h2>{title}</h2></div>;
}

function About() {
  return <section id="about" className="about section-pad">
    <SectionHeading kicker="A LITTLE ABOUT ME" title={<>CURIOUS BY<br/><em>DEFAULT.</em></>} number="01"/>
    <div className="about-content">
      <p className="about-lead">I’m Dileep Kumar Rathor — a BCA graduate from <span>Tumkur University</span>, interested in building useful digital experiences.</p>
      <div className="about-detail"><p>My journey combines a foundation in computer applications with hands-on experience running an own shop. That experience taught me customer communication, practical problem-solving and how technology can support everyday business.</p><p>I’m currently growing my skills in web development, databases and AI-powered tools, while building projects that turn ideas into working experiences.</p><a className="text-link" href="#contact">GET TO KNOW ME <ArrowUpRight size={16}/></a></div>
    </div>
    <div className="stats-row"><div><strong>2026</strong><span>BCA GRADUATE</span></div><div><strong>01–02</strong><span>YEARS SHOP EXPERIENCE</span></div><div><strong>∞</strong><span>THINGS TO LEARN</span></div></div>
  </section>;
}

function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".skill-chip",{y:35,opacity:0},{y:0,opacity:1,stagger:.07,duration:.7,ease:"power3.out",scrollTrigger:{trigger:ref.current,start:"top 78%"}});
    },ref);
    return () => ctx.revert();
  },[]);
  return <section id="skills" className="skills section-pad" ref={ref}>
    <SectionHeading kicker="WHAT I WORK WITH" title={<>TOOLS OF<br/><em>THE TRADE.</em></>} number="02"/>
    <div className="skills-intro"><p>Growing a practical toolkit across code, databases and emerging technology.</p><span>SKILL SET / 2026</span></div>
    <div className="skills-grid">{skills.map((s,i)=><div className="skill-chip" key={s}><span>0{i+1}</span><b>{s}</b><ArrowUpRight size={17}/></div>)}</div>
    <div className="skills-note"><Sparkles size={18}/> Always learning. Always building.</div>
  </section>;
}

function ProjectCard({project,index}:{project:typeof projects[number],index:number}) {
  const ref = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({target:ref,offset:["start end","start start"]});
  const scale = useTransform(scrollYProgress,[0,1],[1,index===2?1:.94-index*.015]);
  return <div ref={ref} className="project-card-wrap">
    <motion.article className="project-card" style={{scale,top:100+index*18}}>
      <div className="project-top"><span className="project-no">{project.no}</span><span className="project-type">{project.type}</span><span className="project-tag">{project.tag}</span></div>
      <div className="project-main">
        <div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack}</div><span className="project-status"><span/> CONCEPT / IN DEVELOPMENT</span></div>
        <div className={`project-visual visual-${index+1}`}><div className="visual-orbit"/><div className="visual-core">{index===0?<Layers3 size={60}/>:index===1?<BriefcaseBusiness size={60}/>:<Code2 size={60}/>}</div><span>0{index+1}</span><small>{project.tag}</small></div>
      </div>
      <div className="project-bottom"><span>SELECTED WORK / 2026</span><span>PERSONAL & ACADEMIC</span><ArrowUpRight size={18}/></div>
    </motion.article>
  </div>;
}

function Projects() {
  return <section id="projects" className="projects section-pad">
    <SectionHeading kicker="SELECTED WORK" title={<>IDEAS INTO<br/><em>EXPERIENCE.</em></>} number="03"/>
    <p className="projects-intro">A selection of academic, personal and concept work. More projects will be added as they evolve.</p>
    <div className="project-list">{projects.map((p,i)=><ProjectCard key={p.no} project={p} index={i}/>)}</div>
  </section>;
}

function Experience() {
  return <section className="experience section-pad">
    <SectionHeading kicker="THE JOURNEY SO FAR" title={<>LEARNING<br/><em>IN MOTION.</em></>} number="04"/>
    <div className="timeline">
      <div className="timeline-item"><span>2026</span><div><h3>Bachelor of Computer Applications</h3><p>Tumkur University · Degree completed</p></div><GraduationCap/></div>
      <div className="timeline-item"><span>1–2 YEARS</span><div><h3>Shop Owner / Customer Operations</h3><p>Hands-on sales, customer interaction and day-to-day business experience.</p></div><BriefcaseBusiness/></div>
      <div className="timeline-item"><span>NOW</span><div><h3>Building the next chapter</h3><p>Developing practical web projects and strengthening technical skills.</p></div><Code2/></div>
    </div>
  </section>;
}

function Contact() {
  return <footer id="contact" className="contact section-pad">
    <div className="contact-top"><span>05 / LET'S CONNECT</span><span>OPEN TO OPPORTUNITIES</span></div>
    <h2>HAVE AN IDEA?<br/><em>LET'S BUILD IT.</em></h2>
    <a className="contact-button" href="mailto:your.email@example.com">START A CONVERSATION <ArrowUpRight/></a>
    <div className="footer-bottom">
      <a className="brand" href="#home">DR<span>.</span></a>
      <p>DESIGNED & BUILT WITH CURIOSITY.<br/>© 2026 DILEEP KUMAR RATHOR</p>
      <div className="socials"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:your.email@example.com" aria-label="Email"><Mail/></a></div>
    </div>
  </footer>;
}

export default function App() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".section-heading h2, .about-lead, .skills-intro, .projects-intro").forEach(el => {
        gsap.fromTo(el,{y:45,opacity:0},{y:0,opacity:1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
      });
    });
    return () => ctx.revert();
  },[]);
  return <><div className="noise"/><Header/><main><Hero/><Marquee/><About/><Skills/><Projects/><Experience/><Contact/></main></>;
}
