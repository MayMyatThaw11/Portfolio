import React,{useEffect,useRef} from 'react';
import {Link} from 'react-router-dom';
import {Users,Flag,Layers,Check,ArrowUpRight,X,Award} from 'lucide-react';
import {ProjectArt,ProjectLinks} from './UI';
import '../styles/project-detail.css';

function TeamRecognition({project}){
  const dialog=useRef(null);
  const trigger=useRef(null);
  useEffect(()=>()=>{document.body.style.overflow=''},[]);
  function open(){dialog.current.showModal();document.body.style.overflow='hidden'}
  function close(){dialog.current.close()}
  function afterClose(){document.body.style.overflow='';trigger.current?.focus()}
  return <section className="case-section recognition-section" aria-labelledby="recognition-title">
    <div className="case-section-heading"><Award aria-hidden="true"/><h2 id="recognition-title">Team Recognition &amp; Achievement</h2></div>
    <div className="recognition-card">
      <div><span className="project-badge">Honorable Mention</span><h3>UIT Innovative Hackathon 2026</h3><p>{project.recognition}</p><p className="recognition-team">Team Binary Brain</p></div>
      <button ref={trigger} className="certificate-trigger" onClick={open} aria-haspopup="dialog" aria-label="Enlarge UIT Honorable Mention certificate">
        <img src={project.certificate} width="1232" height="848" loading="lazy" alt="Certificate of Honorable Mention presented to the Binary Brain team for AgroGuard at UIT Innovative Hackathon 2026"/>
        <span>View full certificate <ArrowUpRight size={16} aria-hidden="true"/></span>
      </button>
    </div>
    <dialog ref={dialog} className="certificate-dialog" aria-labelledby="certificate-dialog-title" onClose={afterClose} onClick={event=>{if(event.target===event.currentTarget)close()}}>
      <div className="certificate-dialog-content">
        <div className="certificate-dialog-heading"><h2 id="certificate-dialog-title">AgroGuard team certificate</h2><button className="icon-button" autoFocus onClick={close} aria-label="Close certificate"><X size={22}/></button></div>
        <img src={project.certificate} width="1232" height="848" alt="Full certificate: Honorable Mention awarded to Binary Brain for AgroGuard, UIT Innovative Hackathon, 22 to 24 July 2026"/>
        <a className="text-link" href={project.certificate} target="_blank" rel="noreferrer">Open original image in a new tab <ArrowUpRight size={16} aria-hidden="true"/></a>
      </div>
    </dialog>
  </section>
}

export default function CollaborativeProject({project}){
  const metadata=[{label:'Project type',value:project.type,icon:Users},{label:'Category / event',value:project.category,icon:Flag},...(project.team?[{label:'Team',value:project.team,icon:Users}]:[])];
  return <main id="main" className="container detail-page case-study">
    <Link className="text-link" to="/#projects">Back to all projects</Link>
    <header className="case-hero">
      <p className="eyebrow">{project.category}</p><h1>{project.title}</h1>
      <span className="project-badge">{project.badge}</span><p className="detail-lead">{project.description}</p><ProjectLinks project={project}/>
    </header>
    <section className="case-section" aria-labelledby="overview-title">
      <h2 id="overview-title">Project Overview</h2>
      <div className="overview-grid"><div className="overview-copy"><p>{project.details}</p><h3>Project objective</h3><p>{project.objective}</p>{project.context&&<p>{project.context}</p>}</div>
        <aside className="project-information" aria-label="Project information"><dl>{metadata.map(({label,value,icon:Icon})=><div key={label}><dt><Icon size={18} aria-hidden="true"/>{label}</dt><dd>{value}</dd></div>)}</dl></aside>
      </div>
    </section>
    {project.features?.length>0&&<section className="case-section" aria-labelledby="features-title"><h2 id="features-title">Key Features</h2><ul className="case-features">{project.features.map(feature=><li key={feature}><Check size={20} aria-hidden="true"/><span>{feature}</span></li>)}</ul></section>}
    {project.stack.length>0&&<section className="case-section" aria-labelledby="stack-title"><div className="case-section-heading"><Layers aria-hidden="true"/><h2 id="stack-title">Technology Stack</h2></div><ul className="case-stack">{project.stack.map(technology=><li key={technology}>{technology}</li>)}</ul></section>}
    <section className="case-section collaboration-panel" aria-labelledby="team-title"><div className="case-section-heading"><Users aria-hidden="true"/><h2 id="team-title">Team &amp; Collaboration</h2></div>{project.team&&<h3>{project.team}</h3>}<p>{project.team?`Developed collaboratively by the ${project.team} team.`:'Developed collaboratively as a team project for the NASA Space Apps Challenge.'}</p></section>
    <section className="case-section" aria-labelledby="gallery-title"><h2 id="gallery-title">Project Gallery</h2><figure className="case-gallery"><ProjectArt project={project}/><figcaption>{project.visualLabel}</figcaption></figure></section>
    {project.certificate&&<TeamRecognition project={project}/>}
    <Link className="button primary" to="/#contact">Get in touch</Link>
  </main>
}
