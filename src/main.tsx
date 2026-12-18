import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import { projects, type Project } from './data/projects';
import Testimonials from './components/Testimonials';
import myFoodFitsMockup from './assets/my-food-fits.webp';
import butterNotesMockup from './assets/butternotes.webp';
import copperCityMockup from './assets/copper-city.webp';
import finalCycleMockup from './assets/final-cycle.webp';
import serviceLedgerMockup from './assets/service-ledger.webp';

const SHOW_TESTIMONIALS = false;
import './styles/main.css';

type Filter = 'all' | Project['category'];
const filters: { label:string; value:Filter }[] = [{label:'All work',value:'all'},{label:'Websites & E-commerce',value:'web'},{label:'Custom Development & AI',value:'custom'},{label:'Applications & Digital Products',value:'product'}];
const projectMockups: Record<string, { src: string; alt: string }> = {
  tidy: {src: '/demos/tidy-edit/cleaning-showcase.webp', alt:'The Tidy Edit branding, residential photography and quote calculator concept'},
  crumb: {src: '/demos/sunday-crumb/cookie-box.webp', alt:'Sunday Crumb artisan bakery branding, product menu and custom order builder'},
  field: {src: '/demos/form-field/studio.webp', alt:'Form & Field white-label development component with multiple client brands'},
  food: { src: myFoodFitsMockup, alt: 'My Food Fits recipe discovery and recipe detail screens' },
  butternotes: { src: butterNotesMockup, alt: 'ButterNotes branding, baking dashboard, and recipe detail screens' },
  copper: { src: copperCityMockup, alt: 'Copper City Landscaping logo, mobile homepage, and instant estimate form' },
  ledger: { src: serviceLedgerMockup, alt: 'Service Ledger operations dashboard and mobile recipe list' },
  cycle: { src: finalCycleMockup, alt: 'Final Cycle game showcase featuring the Clean Slate laundromat and a service ticket' }
};
function ProjectVisual({visual,mockup}:{visual:string;mockup:{src:string;alt:string}}){
 if(!['tidy','crumb','field'].includes(visual)) return <div className="visual visual-mockup"><img src={mockup.src} alt={mockup.alt} loading="lazy" decoding="async"/></div>;
 return <div className="visual visual-mockup concept-visual"><div className={`concept-board concept-board-${visual}`} role="img" aria-label={mockup.alt}>
 {visual==='tidy'&&<div className="tidy-composition" aria-hidden="true">
   <img className="board-photo" src={mockup.src} alt="" loading="lazy"/>
   <div className="tidy-brand"><div className="tidy-wordmark">the tidy<span>.</span> <i>edit</i></div><h4>Residential<br/>cleaning.</h4><small>Routine &amp; deep cleaning<br/>Instant service estimates</small><div className="tidy-price-feature"><div><b>BUILD YOUR CLEAN</b><span>2 bedrooms · 2 baths</span></div><strong>$155</strong></div></div>
 </div>}
 {visual==='crumb'&&<div className="crumb-composition" aria-hidden="true">
   <img className="board-photo" src={mockup.src} alt="" loading="lazy"/>
   <div className="crumb-label"><strong>sunday <i>crumb.</i></strong><span>ARTISAN BAKERY</span></div>
   <div className="crumb-ticket"><strong>Custom cookie box</strong><span>12 chocolate chunk cookies</span><b>$36.00 <small>↗</small></b></div>
   <div className="crumb-features"><span>Shop the bake menu</span><span>Build a custom box</span><span>Review your basket</span></div>
 </div>}
 {visual==='field'&&<div className="field-composition" aria-hidden="true">
   <div className="field-title"><b>FORM<span>&amp;</span>FIELD.</b><small>WHITE-LABEL DEVELOPMENT</small><h4>Your design.<br/>Our build.<br/><i>Your client.</i></h4><p>Reusable code. Brand-specific experiences.</p></div>
   <div className="field-lab"><div className="field-lab-heading"><b>One component. Three client brands.</b><span>LIVE REBRANDING</span></div>
   <div className="field-variants"><div className="variant v-tidy"><b>the tidy edit.</b><strong>Come home<br/>to calm.</strong><span>2 bedrooms · 2 baths</span><div><b>$155</b><small>Review ↗</small></div></div><div className="variant v-bright"><b>BRIGHTSIDE<br/>HOME</b><strong>Clean space.<br/>Good mood.</strong><span>2 bedrooms · 2 baths</span><div><b>$155</b><small>Review ↗</small></div></div><div className="variant v-harbor"><b>Harbor House</b><strong>A clean you<br/>can count on.</strong><span>2 bedrooms · 2 baths</span><div><b>$155</b><small>Review ↗</small></div></div></div>
   <div className="field-handoff"><b>Agency handoff</b><span>Scope · Checklist · Export</span></div></div>
 </div>}
 </div></div>;
}
function App(){
 const [filter,setFilter]=useState<Filter>('all');
 const [selected,setSelected]=useState<Project|null>(null);
 const [menuOpen,setMenuOpen]=useState(false);
 const visible=projects.filter(p=>filter==='all'||p.category===filter||p.secondaryCategory===filter);
 const closeMenu=()=>setMenuOpen(false);
 return <>
 <header className="site-header"><div className="header-inner"><a className="logo" href="#home" onClick={closeMenu}>AB<span>.</span><small>PORTFOLIO</small></a><button className="menu-toggle" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={22}/>:<Menu size={22}/>}</button><nav className={menuOpen?'nav open':'nav'} aria-label="Main navigation"><a onClick={closeMenu} href="#work">Work</a><a onClick={closeMenu} href="#about">About</a><a onClick={closeMenu} href="#experience">Experience</a><a onClick={closeMenu} href="#contact">Contact</a><a className="nav-status" onClick={closeMenu} href="#contact"><span className="status-dot"/>Open to remote roles</a></nav></div></header>
 <main id="home"><section className="hero wrap"><div className="hero-label"><span className="label-line"/>HELLO, I'M ARIEL BORST</div><h1>Building digital<br/>experiences that<br/><span>work better.</span></h1><p className="hero-copy">Digital operations specialist, web designer, and product builder combining customer experience, technical problem-solving, and practical AI solutions.</p><div className="hero-actions"><a className="btn btn-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="btn btn-outline" href="#about">More about me <ArrowRight size={17}/></a></div><div className="hero-stats"><div><strong>18+</strong><span>Years in customer service</span></div><div><strong>{projects.length}</strong><span>Featured projects</span></div><div><strong>Remote</strong><span>Open to opportunities</span></div></div><a href="#work" className="scroll-hint">SCROLL TO EXPLORE <ArrowDown size={14}/></a></section>
 <section className="section wrap" id="work"><div className="section-heading"><div><div className="eyebrow">SELECTED WORK / 2026</div><h2>Projects with purpose<span className="accent">.</span></h2><p>From real client work to independent software and interactive experiences.</p></div><span className="section-index">01 / WORK</span></div><div className="filters" aria-label="Filter projects">{filters.map(f=><button key={f.value} className={filter===f.value?'filter active':'filter'} aria-pressed={filter===f.value} onClick={()=>setFilter(f.value)}>{f.label}</button>)}</div><div className="project-grid">{visible.map(p=>{const mockup=projectMockups[p.visual];const content=<><ProjectVisual visual={p.visual} mockup={mockup}/><div className="project-content"><div className="project-eyebrow">{p.eyebrow}</div><div className="project-title-row"><h3>{p.title}</h3><ArrowUpRight size={20}/></div><p>{p.summary}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div></>;return p.demo?<article key={p.id} className="project-card project-card-demo"><button className="project-card-details" onClick={()=>setSelected(p)} aria-label={`View ${p.title} project details`}>{content}</button><div className="project-demo-actions"><a className="btn btn-primary" href={p.demo+(p.id==='copper-city'?'#try-demo':'')}>Try the Interactive Demo <ArrowUpRight size={17}/></a><a className="project-case-link" href={p.demo+'#case-study'}>Read case study <ArrowRight size={15}/></a></div></article>:<button key={p.id} className="project-card" onClick={()=>setSelected(p)} aria-label={`View ${p.title} project details`}>{content}</button>})}</div></section>
 <section className="section section-alt" id="about"><div className="wrap about-grid"><div><div className="eyebrow">THE PERSON BEHIND THE WORK</div><h2>Technology meets<br/><span className="accent">real-world experience.</span></h2></div><div className="about-copy"><p>My work sits at the intersection of people, operations, and technology. I bring extensive customer-facing experience to the process of designing websites, developing digital products, and making complex workflows easier to use.</p><p>I've worked across customer support, mentoring, program coordination, food operations, and AI evaluation. I care about solutions that are clear, useful, and grounded in how people actually work.</p><div className="skill-list"><span>Customer Experience</span><span>Web Development</span><span>Product Thinking</span><span>AI Evaluation</span><span>Training & Mentoring</span><span>Operations</span></div></div></div></section>
 <section className="section wrap" id="experience"><div className="section-heading"><div><div className="eyebrow">EXPERIENCE & STRENGTHS</div><h2>More than one skill set<span className="accent">.</span></h2></div><span className="section-index">02 / EXPERIENCE</span></div><div className="experience-grid"><article><span>01</span><h3>Customer experience</h3><p>18+ years supporting customers, resolving issues, and communicating clearly in high-pressure environments.</p></article><article><span>02</span><h3>Technical & digital</h3><p>Independent web design, application development, usability improvements, and practical technical troubleshooting.</p></article><article><span>03</span><h3>Operations & education</h3><p>Program coordination, mentoring, food-service operations, process improvement, and helping people learn new tools.</p></article></div></section>
 <section className="contact-section" id="contact"><div className="wrap"><div className="eyebrow">LET'S CONNECT</div><h2>Have a role that<br/><span>could be a fit?</span></h2><p>I'm interested in remote opportunities where customer experience, technical problem-solving, and operations meet.</p><div className="contact-actions"><a className="btn btn-primary" href="https://www.linkedin.com/in/ariellouise/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={17}/></a><a className="btn btn-outline" href="https://github.com/ariellouise" target="_blank" rel="noopener noreferrer">Explore GitHub <Github size={17}/></a></div></div></section></main>
  {SHOW_TESTIMONIALS && <Testimonials />}
 <footer><div className="wrap footer-inner"><span>© {new Date().getFullYear()} Ariel Borst</span><span>Designed with intention.</span><a href="#home">Back to top ↑</a></div></footer>
 {selected&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close project details"><X size={20}/></button><div className="eyebrow">{selected.eyebrow}</div><h2 id="modal-title">{selected.title}</h2><span className="modal-status">{selected.status}</span><p>{selected.details}</p><div className="tags">{selected.tags.map(t=><span key={t}>{t}</span>)}</div>{selected.demo&&<div className="modal-demo-actions"><a className="btn btn-primary" href={selected.demo+(selected.id==='copper-city'?'#try-demo':'')}>Try the Interactive Demo <ArrowUpRight size={16}/></a><a className="project-case-link" href={selected.demo+'#case-study'}>Read case study <ArrowRight size={15}/></a></div>}{selected.url&&<a className={`btn ${selected.id==='copper-city'?'btn-outline':'btn-primary'} modal-link`} href={selected.url} target="_blank" rel="noopener noreferrer">Visit project <ArrowUpRight size={16}/></a>}</div></div>}
 </>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
