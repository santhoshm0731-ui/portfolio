import React, {useEffect, useRef, useState} from 'react'
import {m, useMotionValue, useReducedMotion, useSpring} from 'framer-motion'
import Icon from './Icon'
import {RevealHeading} from './Motion'
import {projects} from './content'
import './work.css'

function ProjectCard({children, id}) {
  const reduceMotion = useReducedMotion()
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const rotateX = useSpring(targetX, {stiffness: 150, damping: 20})
  const rotateY = useSpring(targetY, {stiffness: 150, damping: 20})

  function tilt(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    targetX.set(((event.clientY - bounds.top) / bounds.height - .5) * -4)
    targetY.set(((event.clientX - bounds.left) / bounds.width - .5) * 4)
  }

  function reset() {
    targetX.set(0)
    targetY.set(0)
  }

  return <m.article
    id={id}
    style={{rotateX, rotateY, transformPerspective: 900}}
    onPointerMove={tilt}
    onPointerLeave={reset}
    whileHover={reduceMotion ? undefined : {scale: 1.006}}
    transition={{type: 'spring', stiffness: 240, damping: 24}}>
    {children}
  </m.article>
}

function Preview({id}) {
  return <div className={'preview ' + id} aria-hidden="true">
    {id === 'vasthraa' ? <div className="shop">
      <div className="shop-bar">VASTHRAA<Icon name="heart"/><Icon name="bag"/></div>
      <div className="campaign">
        <img src="./vasthraa.webp" alt="" loading="lazy" decoding="async" width="1120" height="560"/>
        <div>Silk &amp;<br/>Tradition<small>Shop the collection →</small></div>
      </div>
    </div> : <div className="dashboard">
      <div className="dash-bar"><Icon name="pulse"/>Health overview <span>Last 7 days⌄</span></div>
      <div className="chart">
        <Icon name="heart"/> Heart rate
        <div>72 <b>bpm</b></div>
        <svg viewBox="0 0 380 65">
          <path fill="none" stroke="#168d82" strokeWidth="3" strokeLinecap="round" d="M2 47C36 42 40 12 64 16S97 54 128 44 166 1 191 12 232 46 254 37 298 3 317 10 354 43 378 26"/>
          {[47,16,44,12,37,10,26].map((y,i) => <circle key={i} cx={2 + i * 62.7} cy={y} r="4" fill="white" stroke="#168d82" strokeWidth="3"/>)}
        </svg>
        <div className="days">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => <span key={day}>{day}</span>)}</div>
      </div>
    </div>}
  </div>
}

function Links({project}) {
  return <div className="row links">{project.links.map(([name, url]) =>
    <a href={url} key={url}>{name} <Icon name="upRight" size={14}/></a>)}</div>
}

export function StudyLink({project, ...props}) {
  function openDialog(event) {
    // Keep the inline dialog for ordinary clicks and a real page for new tabs and crawlers.
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    location.hash = project.id
  }
  return <a {...props} href={'./' + project.id + '.html'} onClick={openDialog}/>
}

function ArchitectureDiagram() {
  return <figure className="architecture">
    <div className="architecture-flow">
      <div className="architecture-node"><b>React</b><span>Storefront</span></div>
      <span className="architecture-arrow"><Icon name="right" size={18}/></span>
      <div className="architecture-node"><b>Django</b><span>REST API</span></div>
      <span className="architecture-arrow"><Icon name="right" size={18}/></span>
      <div className="architecture-services">
        <div className="architecture-node"><b>MySQL</b><span>Orders &amp; stock</span></div>
        <div className="architecture-node"><b>Razorpay</b><span>Payments</span></div>
      </div>
    </div>
    <figcaption>React sends checkout requests to Django. Django uses MySQL for orders and inventory and verifies payment updates from Razorpay.</figcaption>
  </figure>
}

function CaseStudy() {
  const [project, setProject] = useState(null)
  const dialog = useRef(null)
  const fromPage = useRef(false)

  useEffect(() => {
    function sync(event) {
      if (event) fromPage.current = !projects.some(p => new URL(event.oldURL).hash === '#' + p.id)
      setProject(projects.find(p => location.hash === '#' + p.id))
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    if (project) {
      dialog.current.showModal()
      dialog.current.scrollTop = 0
    } else {
      dialog.current.close()
    }
  }, [project])

  function dismiss() {
    if (fromPage.current) {
      history.back()
    } else {
      history.replaceState(null, '', '#work')
      setProject(null)
      document.getElementById('work').scrollIntoView({behavior: 'instant'})
    }
  }

  return <dialog ref={dialog} aria-labelledby="case-title" data-lenis-prevent
    onCancel={e => {e.preventDefault(); dismiss()}}
    onClick={e => {if (e.target === dialog.current) dismiss()}}>
    {project && <StudyContent project={project} dismiss={dismiss}/>}
  </dialog>
}

function StudyContent({project, dismiss}) {
  const Title = dismiss ? 'h2' : 'h1'
  const Heading = dismiss ? 'h3' : 'h2'
  return <div className="case">
    <div className="case-top">
      <small>{project.type} / Case study</small>
      {dismiss && <button className="circle" aria-label="Close case study" onClick={dismiss}><Icon name="close"/></button>}
    </div>
    <Title id="case-title">{project.name}<span>.</span></Title>
    {!dismiss && <p className="case-stack">{project.stack}</p>}
    <p>{project.intro}</p>
    {project.caseStudy && <>
      <Heading>Problem</Heading><p>{project.caseStudy.problem}</p>
      <Heading>Architecture</Heading><ArchitectureDiagram/>
      <Heading>Payment retry flow</Heading>
      <ol className="payment-flow">
        {project.caseStudy.paymentFlow.map((step, index) => <li key={step}>{step}</li>)}
      </ol>
      <Heading>What I learned</Heading><p>{project.caseStudy.learned}</p>
    </>}
    {project.notes.map(([title, body]) => <div key={title}><Heading>{title}</Heading><p>{body}</p></div>)}
    <Links project={project}/>
  </div>
}

export function StudyPage({project}) {
  return <main className="study-page">
    <div className="bar">
      <a className="logo" href="./"><Icon name="code" size={30}/>Santhosh<span>.</span></a>
      <a href="./#work">All projects <Icon name="right" size={17}/></a>
    </div>
    <article><StudyContent project={project}/></article>
  </main>
}

export default function Work() {
  return <section id="work">
    <small>01 / Projects</small><RevealHeading>Selected work</RevealHeading>
    <div className="grid">
      {projects.map(p => <ProjectCard key={p.id} id={p.id}>
        <StudyLink className="preview-link" project={p} aria-label={'Read ' + p.name + ' case study'}>
          <Preview id={p.id}/>
          <span>Concept preview</span>
        </StudyLink>
        <div className="body">
          <small>{p.type}</small><h3>{p.name}</h3><p>{p.intro}</p>
          <ul>{p.stack.split(' · ').map(name => <li key={name}>{name}</li>)}</ul>
          <StudyLink className="study" project={p}>Read {p.name} case study <Icon name="right"/></StudyLink>
          <Links project={p}/>
        </div>
      </ProjectCard>)}
    </div>
    <CaseStudy/>
  </section>
}
