import React, {useState, useEffect, useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {AnimatePresence, LazyMotion, MotionConfig, animate, m, useInView, useMotionValue, useReducedMotion, useTransform} from 'framer-motion'
import {ReactLenis} from 'lenis/react'
import './fonts.css'
import 'lenis/dist/lenis.css'
import Portrait, {Mark} from './PythonArt'
import Icon from './Icon'
import Work from './Work'
import {Magnetic, RevealHeading} from './Motion'
import {git, linked, skills, projects, email} from './content'
import './style.css'

const sections = ['Home', 'Work', 'Experience', 'Skills', 'About']

function Header() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const menu = useRef(null)

  useEffect(() => {
    const items = sections.map(name => document.getElementById(name.toLowerCase()))
    function update() {
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const current = items.findLastIndex(item => item.getBoundingClientRect().top <= innerHeight * .38)
      setActive(atEnd ? 'About' : sections[current] || 'Home')
    }
    update()
    window.addEventListener('scroll', update, {passive: true})
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try { localStorage.setItem('theme', theme) } catch { /* private browsing */ }
  }

  return <header onKeyDown={e => {
    if (e.key === 'Escape' && open) {
      setOpen(false)
      menu.current.focus()
    }
  }} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="bar wrap">
      <a className="logo" href="#home" onClick={() => setOpen(false)}>
        <Icon name="code" size={34}/>Santhosh<span>.</span>
      </a>
      <button className="menu circle" aria-expanded={open} aria-controls="navigation"
        aria-label="Navigation menu" ref={menu} onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'}/>
      </button>
      <nav id="navigation" className={open ? 'open' : ''}>
        {sections.map(name => <a key={name} href={'#' + name.toLowerCase()}
          aria-current={active === name ? 'location' : undefined}
          onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <div className="actions">
        <Magnetic as="button" className="circle" aria-label={'Use ' + (dark ? 'light' : 'dark') + ' theme'} onClick={toggleTheme}>
          <Icon name={dark ? 'sun' : 'moon'}/>
        </Magnetic>
        <Magnetic className="btn dark" href="#contact" onClick={() => setOpen(false)}>Let’s talk <Icon name="upRight" size={17}/></Magnetic>
      </div>
    </div>
  </header>
}

function SocialLinks() {
  return <>
    <a href={git}><Icon name="github"/>GitHub <Icon name="upRight" size={13}/></a>
    <a href={linked}><Icon name="linkedin" size={19}/>LinkedIn <Icon name="upRight" size={13}/></a>
  </>
}

const techNames = ['Python', 'Django', 'React', 'JavaScript', 'MySQL', 'AWS']

function TechLinks({select, duplicate = false}) {
  return <div className="marquee-group" aria-hidden={duplicate || undefined}>
    {techNames.map(name => {
      const group = skills.findIndex(skill => skill.tools.some(tool => tool === name || tool.startsWith(name + ' ')))
      return <a key={name} href="#skills" tabIndex={duplicate ? -1 : undefined}
        aria-label={name + ' — explore ' + skills[group].name}
        onClick={() => select(group)}>
        <Mark name={name}/>{name}
      </a>
    })}
  </div>
}

function Hero({select}) {
  const reduceMotion = useReducedMotion()
  return <>
    <section className="hero">
      <div className="copy">
        <a className="status" href="#contact">Available for work</a>
        <m.h1>
          <m.small
            initial={reduceMotion ? false : {opacity: 0, y: 28}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: reduceMotion ? 0 : .65, ease: [.22, 1, .36, 1]}}>
            Hi, I’m
          </m.small>
          <m.span className="hero-name"
            initial={reduceMotion ? false : {opacity: 0, y: 34}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: reduceMotion ? 0 : .7, delay: reduceMotion ? 0 : .16, ease: [.22, 1, .36, 1]}}>
            Santhosh M<span>.</span>
          </m.span>
          <m.svg aria-hidden="true" viewBox="0 0 220 18" fill="currentColor"
            initial={reduceMotion ? false : {scaleX: 0}}
            animate={{scaleX: 1}}
            transition={{duration: reduceMotion ? 0 : .62, delay: reduceMotion ? 0 : .8, ease: [.65, 0, .35, 1]}}
            style={{transformOrigin: 'left center'}}>
            <path d="M2 13Q84 -7 213 6L219 10Q118 5 4 17Z"/>
            <path d="M54 15Q126 3 198 12Q128 9 54 17Z"/>
          </m.svg>
        </m.h1>
        <h2><span>Python</span> Full Stack Developer</h2>
        <p>I build web apps with <b>Django</b> and <b>React</b>, from payment APIs that handle retries to checkouts that keep stock accurate.</p>
        <div className="row cta">
          <Magnetic className="btn primary" href="#work">View projects <Icon name="down" size={18}/></Magnetic>
          <Magnetic className="btn" download="Santhosh-M-Resume.pdf" href="./resume.pdf"><Icon name="download" size={18}/>Résumé</Magnetic>
        </div>
        <div className="row social"><SocialLinks/><address><Icon name="pin" size={18}/>Bengaluru, IN</address></div>
      </div>
      <Portrait select={select}/>
    </section>
    <div className="strip">
      <small><Icon name="layers" size={21}/>Tech stack</small>
      <div className="marquee">
        <div className="marquee-track">
          <TechLinks select={select}/>
          <TechLinks select={select} duplicate/>
        </div>
      </div>
    </div>
  </>
}

function Skills({index, select}) {
  const reduceMotion = useReducedMotion()
  const skill = skills[index]
  const project = projects[skill.project]
  return <section id="skills">
    <small>03 / Skills</small><RevealHeading>Technical skills</RevealHeading>
    <div className="toolbox">
      <div className="categories" role="group" aria-label="Skill categories">
        {skills.map((item, i) => <button key={item.name} aria-pressed={index === i} aria-controls="example" onClick={() => select(i)}>
          {index === i && <m.span className="tab-highlight" layoutId="active-skill-tab" aria-hidden="true"
            transition={{type: 'spring', stiffness: 340, damping: 30}}/>}
          <span className="category-content">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d={item.icon}/></svg>{item.name}<sup>{item.tools.length}</sup>
          </span>
        </button>)}
      </div>
      <div id="example" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
        <m.div key={skill.name}
          initial={reduceMotion ? false : {opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          exit={reduceMotion ? undefined : {opacity: 0, y: -5}}
          transition={{duration: reduceMotion ? 0 : .22}}>
          <ul>{skill.tools.map(tool => <li key={tool}>
            {['Python', 'Django', 'React', 'JavaScript', 'MySQL'].includes(tool) && <Mark name={tool} loading="lazy"/>}{tool}
          </li>)}</ul>
          <h3>{skill.title}</h3><p>{skill.text}</p>
          <a href={'#' + project.id}>Explore {project.name} <Icon name="right" size={17}/></a>
        </m.div>
        </AnimatePresence>
      </div>
    </div>
  </section>
}

function CountUp({value}) {
  const ref = useRef(null)
  const visible = useInView(ref, {once: true, amount: .55})
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(0)
  const formatted = useTransform(count, latest => Math.round(latest).toLocaleString('en-US') + '+')

  useEffect(() => {
    if (!visible) return
    const controls = animate(count, value, {duration: reduceMotion ? 0 : 1.65, ease: 'easeOut'})
    return () => controls.stop()
  }, [count, reduceMotion, value, visible])

  return <m.b ref={ref} style={{display: 'block'}} aria-label={value.toLocaleString('en-US') + ' plus'}>
    {formatted}
  </m.b>
}

function Profile({index, select}) {
  return <>
    <section id="experience">
      <small>02 / Experience</small><RevealHeading>KUVI Networks</RevealHeading>
      <div className="grid">
        <div className="position">
          <Icon name="briefcase" size={28}/>
          <div><h3>Full Stack Developer Intern</h3>January – April 2026</div>
        </div>
        <div>I shipped five features for a food delivery app, including Easebuzz payments and a delivery agent rating system.
          <div className="metrics">
            <div><CountUp value={50000}/>App users</div>
            <div><CountUp value={5000}/>Reviews in two weeks</div>
          </div>
        </div>
      </div>
    </section>
    <Skills index={index} select={select}/>
    <section id="about">
      <small>04 / About me</small><RevealHeading>Behind the code</RevealHeading>
      <div className="grid">
        <div>I’m a Bengaluru-based developer looking for a full stack or backend role. I enjoy tracing a request from a button click to a database transaction and testing what happens if it fails.</div>
        <div className="position">
          <Icon name="cap" size={28}/>
          <div><h3>Education</h3>B.E. Computer Science & Engineering, 2026<br/>C. Byregowda Institute of Technology · 8.06 CGPA</div>
        </div>
      </div>
    </section>
  </>
}

function Contact() {
  const [label, setLabel] = useState('Copy email')
  useEffect(() => {
    if (label === 'Copy email') return
    const timer = setTimeout(() => setLabel('Copy email'), 3000)
    return () => clearTimeout(timer)
  }, [label])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Copied ✓')
    } catch {
      setLabel('Select the address to copy')
    }
  }
  return <footer id="contact">
    <div className="wrap">
      <small>05 / Contact</small><RevealHeading>Let’s talk</RevealHeading>
      <div className="row contact-links">
        <a href={'mailto:' + email}>{email} <Icon name="upRight" size={23}/></a>
        <Magnetic as="button" className="btn" onClick={copy} aria-live="polite"><Icon name="copy" size={16}/>{label}</Magnetic>
      </div>
      <div className="row social"><SocialLinks/><a href="#home">Back to top <Icon name="up" size={16}/></a></div>
    </div>
  </footer>
}

function App() {
  const [index, select] = useState(0)
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior: 'instant'})
  }, [])
  return <div id="home">
    <Header/>
    <main className="wrap" id="main-content" tabIndex="-1">
      <Hero select={select}/>
      <Work/>
      <Profile index={index} select={select}/>
    </main>
    <Contact/>
  </div>
}

function Root() {
  const reduceMotion = useReducedMotion()
  const app = <LazyMotion features={() => import('./motionFeatures.js').then(module => module.default)} strict>
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'never'}><App/></MotionConfig>
  </LazyMotion>
  return reduceMotion ? app : <ReactLenis root options={{autoRaf: true, anchors: true, lerp: .1}}>
    {app}
  </ReactLenis>
}

createRoot(document.getElementById('root')).render(<Root/>)
