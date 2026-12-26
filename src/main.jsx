import React, {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Window, Button, Badge, Card} from '@bruceblay/materia-ui';
import '@bruceblay/materia-ui/styles.css';
import { Code2, Layers3, GitBranch, Cloud, Github, Linkedin, MapPin, Menu, X, ChevronDown, ChevronUp, Terminal, LayoutDashboard, BriefcaseBusiness, Wrench, Gamepad2, UserRound, Database, ShieldCheck, Guitar, Cpu, BookOpen, Printer, ExternalLink, Palette, Check, Sparkles } from 'lucide-react';
import {projects,experience,skills} from './data';
import './styles.css';
import './retro.css';

const github='https://github.com/shyft-mike';
const linkedin='https://www.linkedin.com/in/michael-ferguson-share';
const nav=[['home','Home',LayoutDashboard],['work','Selected work',Layers3],['experience','Experience',BriefcaseBusiness],['skills','Toolbox',Wrench],['lab','Side projects',Gamepad2],['about','About',UserRound]];
const icons={layers:Layers3,git:GitBranch,cloud:Cloud,database:Database,code:Code2,layout:LayoutDashboard,shield:ShieldCheck};
const themeOptions=[['blue','Classic blue'],['amethyst','Amethyst'],['mako','Mako green'],['crimson','Crimson'],['midnight','Midnight'],['gold','Gold']];
function Panel({children,className='',...props}) {return <Window className={'panel '+className} {...props}>{children}</Window>}
function Btn({children,className='',...props}) {return <Button sound={false} className={className} {...props}>{children}</Button>}
function Tags({items}) {return <div className="tags">{items.map(x=><Badge className="tag" key={x}>{x}</Badge>)}</div>}
function SectionHeading({title,description,action}) {return <div className="section-head"><div><h2>{title}</h2>{description&&<p>{description}</p>}</div>{action}</div>}
function External({url,children,className=''}){return <a className={'link-button '+className} href={url} target="_blank" rel="noopener noreferrer">{children}</a>}
function ProjectCard({project}) {
 const [open,setOpen]=useState(false);const Icon=icons[project.icon];
 return <Card className={'panel project-card '+(open?'expanded':'')}>
  <div className="project-top"><span className="project-symbol"><Icon size={23}/></span><span className="meta">{project.company} · {project.category}</span></div>
  <h3>{project.title}</h3><p>{project.description}</p>
  <div className="project-metric"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
  <Tags items={project.tags}/>
  <Btn className="detail-button" variant="ghost" aria-expanded={open} aria-controls={'detail-'+project.id} onClick={()=>setOpen(!open)}>{open?'Hide details':'View case study'} {open?<ChevronUp size={17}/>:<ChevronDown size={17}/>}</Btn>
  {open&&<ul id={'detail-'+project.id} className="project-detail">{project.details.map(x=><li key={x}>{x}</li>)}</ul>}
 </Card>
}
function App(){
 const [theme,setTheme]=useState(()=>{try {const saved=localStorage.getItem('mf-native-theme');return themeOptions.some(t=>t[0]===saved)?saved:'blue'}catch{return 'blue'}});
 const [active,setActive]=useState('home'); const [mobile,setMobile]=useState(false);const [filter,setFilter]=useState('All');const [themeOpen,setThemeOpen]=useState(false);
 useEffect(()=>{document.documentElement.dataset.portfolioTheme=theme;document.documentElement.dataset.makoTheme=theme;try{localStorage.setItem('mf-native-theme',theme)}catch{}},[theme]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)setActive(e.target.id)}},{rootMargin:'-15% 0px -65% 0px'});nav.forEach(([id])=>{const el=document.getElementById(id);if(el)observer.observe(el)});return()=>observer.disconnect()},[]);
 const go=id=>{setActive(id);setMobile(false);document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'','#'+id)};
 return <><a className="skip-link" href="#main">Skip to content</a>
 <aside className={'sidebar '+(mobile?'mobile-open':'')} aria-label="Main navigation">
  <a className="brand" href="#home" onClick={e=>{e.preventDefault();go('home')}}><span className="brandmark">MF<span>.</span></span><span><b>Michael Ferguson</b><small>SOFTWARE ENGINEER</small></span></a>
  <div className="sidebar-content">
   <Window className="sidebar-menu" flush><nav aria-label="Page sections">{nav.map(([id,label,Icon])=><a key={id} href={'#'+id} onClick={e=>{e.preventDefault();go(id)}} className={active===id?'active':''} aria-current={active===id?'location':undefined}><Icon size={19}/><span>{label}</span>{active===id&&<span className="nav-light" aria-hidden="true"/>}</a>)}</nav></Window>
   <div className="sidebar-bottom">
    <div className="sidebar-socials"><a href={github} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a><a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a></div>
    <div className="theme-area"><button className="theme-label" aria-expanded={themeOpen} onClick={()=>setThemeOpen(!themeOpen)}><Palette size={17}/> Interface theme <ChevronDown size={16}/></button>{themeOpen&&<Window compact className="theme-options" aria-label="Interface theme">{themeOptions.map(([id,label])=><button key={id} className={'theme-choice '+id} onClick={()=>{setTheme(id);setThemeOpen(false)}} aria-pressed={theme===id}><span className="theme-dot"/>{label}{theme===id&&<Check size={15}/>}</button>)}</Window>}</div>
   </div>
  </div>
 </aside>
 {mobile&&<button className="overlay" aria-label="Close navigation" onClick={()=>setMobile(false)}/>}
 <div className="body-area">
  <header className="topbar"><button className="mobile-toggle" aria-expanded={mobile} aria-label={mobile?'Close navigation':'Open navigation'} onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button><div className="topbar-title"><Terminal size={19}/> <span>michael<span className="faint"> / </span>portfolio</span></div><div className="topbar-right"><span className="location"><MapPin size={16}/> Omaha, Nebraska</span><External className="connect-small" url={linkedin}><Linkedin size={16}/> Connect</External></div></header>
  <main id="main">
   <section id="home" className="hero-section">
    <Panel className="hero" flush>
     <div className="hero-main"><div className="hero-kicker"><span className="status-dot"/> Open to engineering opportunities</div>
      <h1>Michael<br/>Ferguson<span>.</span></h1>
      <h2>Senior software engineer.<br/>Curious by nature.</h2>
      <p>I build, modernize, and untangle complex software. From enterprise architecture to the developer experience, I believe in leaving every codebase better than I found it.</p>
      <div className="hero-actions"><Btn className="primary" onClick={()=>go('work')}>Explore my work</Btn><External url={github}><Github size={18}/> GitHub</External></div>
     </div>
     <div className="hero-aside">
      <div className="identity-art" aria-label="Original Michael Ferguson monogram"><div className="orbit orbit1"/><div className="orbit orbit2"/><div className="orbit orbit3"/><div className="art-cross a"/><div className="art-cross b"/><div className="art-cross c"/><div className="art-cross d"/><div className="core"><span>MF</span><div className="core-line"/></div><span className="art-caption"><Code2 size={16}/> BUILD · LEARN · REFACTOR</span></div>
      <Window compact className="hero-info"><div className="hero-stat"><div>15<span>+</span></div><small>Years in software</small></div><div className="hero-stat"><div>Full<span>-</span>stack</div><small>Systems to interface</small></div></Window>
      <div className="hero-stack"><span className="meta">Primary focus</span><div><span className="stack-dot"/> .NET <span className="stack-dot"/> Cloud <span className="stack-dot"/> Modernization</div></div>
     </div>
    </Panel>
   </section>
   <section id="work">
    <SectionHeading title="Selected work" description="A few of the engineering challenges I’ve helped solve."/>
    <div className="filter-row" aria-label="Filter case studies">{['All','Architecture','DevOps','Performance'].map(item=><Btn key={item} className={'filter '+(item===filter?'selected':'')} variant="window" aria-pressed={item===filter} onClick={()=>setFilter(item)}>{item}</Btn>)}</div>
    <div className="projects-grid">{projects.filter(p=>filter==='All'||p.category===filter).map(p=><ProjectCard project={p} key={p.id}/>)}</div>
   </section>
   <section id="experience">
    <SectionHeading title="Experience" description="From application development to hands-on engineering and architecture." action={<Btn className="print" variant="ghost" onClick={()=>window.print()}><Printer size={17}/> Print career summary</Btn>}/>
    <Panel className="timeline-panel">
     {experience.map((job,i)=><article className="timeline-item" key={job.company}><div className="timeline-marker"><span/></div><div className="timeline-date">{job.years}</div><div className="timeline-content"><h3>{job.company}</h3><div className="role">{job.role}</div><p>{job.summary}</p><Tags items={job.skills}/></div></article>)}
     <div className="education"><BookOpen size={21}/><div><h3>University of North Florida</h3><p>B.S. in Information Science</p></div></div>
    </Panel>
   </section>
   <section id="skills">
    <SectionHeading title="My toolbox" description="Tools, patterns, and practices I use to make software better."/>
    <div className="skills-grid">{skills.map(group=>{const Icon=icons[group.icon];return <Panel className="skill-panel" key={group.name}><span className="skill-icon"><Icon size={22}/></span><h3>{group.name}</h3><p>{group.description}</p><Tags items={group.items}/></Panel>})}</div>
   </section>
   <section id="lab">
    <SectionHeading title="The side-project lab" description="What I’m exploring beyond my day-to-day engineering work."/>
    <div className="lab-grid">
     <Panel className="lab-card"><div className="lab-icon"><Gamepad2 size={29}/></div><div><div className="meta">Currently exploring</div><h3>Godot & open source</h3><p>Learning more about engine internals and exploring opportunities to contribute to Godot and the wider game-development community.</p><External url="https://github.com/godotengine/godot">Explore Godot on GitHub <ExternalLink size={15}/></External></div></Panel>
     <Panel className="lab-card"><div className="lab-icon"><Cpu size={29}/></div><div><div className="meta">Project concept</div><h3>AI command center</h3><p>Designing a personal workspace for organizing ideas, tracking tasks, and coordinating AI-assisted workflows.</p><Tags items={['Agents','Automation','Cloud']}/></div></Panel>
     <Panel className="lab-card"><div className="lab-icon"><Terminal size={29}/></div><div><div className="meta">Experiment</div><h3>Embedded & retro development</h3><p>Exploring small interactive applications on constrained devices, including Flipper Zero, and experimenting with game-like interfaces.</p><Tags items={['Embedded','Game design','UI']}/></div></Panel>
    </div>
    <div className="lab-footer"><Github size={21}/><p>Follow my projects and experiments as they evolve.</p><External url={github}>Visit my GitHub <ExternalLink size={15}/></External></div>
   </section>
   <section id="about">
    <SectionHeading title="Beyond the keyboard"/>
    <div className="about-grid"><Panel className="about-main"><h3>Always learning. Always making.</h3><p>I’m a Nebraska-based engineer who enjoys solving problems, finding practical ways to simplify complexity, and figuring out how things work. I’m at my best when I can stay close to the code and collaborate with people who care about building thoughtful software.</p><p>Away from work, I play guitar, bass, and drums, make music, enjoy game development, and tinker with new technology. Creative work and technical work both scratch the same itch: making something that didn’t exist before.</p><div className="interest-list"><span><Guitar size={18}/> Music & instruments</span><span><Gamepad2 size={18}/> Game development</span><span><Cpu size={18}/> Electronics & tinkering</span></div></Panel>
    <Panel className="contact-panel"><div className="contact-icon"><Sparkles size={28}/></div><h3>Let's build something better.</h3><p>I’m interested in senior and staff-level, hands-on engineering roles, particularly modernization, architecture, developer tooling, and delivery.</p><External className="primary" url={linkedin}><Linkedin size={19}/> Connect on LinkedIn</External><External url={github}><Github size={19}/> View GitHub profile</External></Panel></div>
   </section>
  </main>
  <footer><span>© 2026 Michael Ferguson</span><span>Built with <a href="https://www.materia-ui.com/" target="_blank" rel="noopener noreferrer">Materia UI</a> & React.</span><a href="#home" onClick={e=>{e.preventDefault();go('home')}}>Back to top</a></footer>
 </div></>;
}
createRoot(document.getElementById('root')).render(<App/>);
