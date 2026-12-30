import React from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import './style.css'

const git='https://github.com/santhoshm0731-ui'
const linked='https://www.linkedin.com/in/santhoshm0731/'
const projects=[
 {id:'vasthraa',name:'Vasthraa',type:'E-commerce',stack:'React · Django REST · MySQL · AWS',
 intro:'A fashion store with a checkout built to handle two people buying the last item at the same time.',
 links:[['Live store','https://vasthraa.shop'],['Frontend',git+'/ecommerce-frontend'],['Backend',git+'/ecommerce-backend']],
 notes:[['The last item','Two shoppers can see the same stock count before either completes checkout. I used Django database transactions and select_for_update() to lock inventory rows while reserving stock. The next request sees the updated quantity.'],['Payment retries','I made order creation idempotent so a retry can reuse the same order. The backend verifies Razorpay signatures, processes webhook updates and reconciles payments. Cancellations support refunds.'],['From search to delivery','I built the React product filters, wishlist, cart and order tracking screens. Product images are served through Cloudinary. The application uses JWTs in HttpOnly cookies with CSRF protection.']]},
 {id:'medical',name:'AI Medical Assistant',type:'Healthcare prototype',stack:'Python · Django · Keras · DialoGPT',
 intro:'One Django application connects patients, doctors and pharmacists for appointments, chat and pharmacy orders.',
 links:[['Repository',git+'/AI-medical-assist']],
 notes:[['Three workflows','Patients can book appointments and chat with doctors. Pharmacists handle marketplace orders, and patients can follow order progress. I separated access by role, with an additional admin account.'],['Health history','I built charts for blood pressure, blood sugar, heart rate and other readings. Patients can export their history as a PDF for appointments.'],['Model limitations','The Keras classifier uses synthetic training data covering 32 conditions. It is a demonstration and has no established clinical accuracy. The chatbot uses more than 100 rule-based responses and a DialoGPT-small fallback.']]}
]
import Portrait,{Mark} from './PythonArt'

const skills=[
 {name:'Backend',icon:'M4 5h16v6H4zM4 14h16v6H4zM7 8h1m-1 9h1',tools:['Python','Django','Django REST Framework'],title:'Reliable payments',text:'I built the Django checkout so a payment retry can reuse the original order. The API also verifies Razorpay signatures and handles webhook updates.',project:0},
 {name:'Frontend',icon:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',tools:['React','JavaScript','HTML','CSS'],title:'From browsing to delivery',text:'I built product filters, a wishlist, a cart and an order tracker in React so shoppers can follow a purchase from search to delivery.',project:0},
 {name:'Data & AI',icon:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',tools:['MySQL','SQLite','Keras','DialoGPT'],title:'Health data and chat',text:'I charted patient readings and integrated a chatbot with a DialoGPT fallback. The Keras classifier uses synthetic data for demonstration only.',project:1},
 {name:'Cloud & tools',icon:'M7 18a5 5 0 0 1-1-10 6 6 0 0 1 11 2 4 4 0 1 1 0 8H7Z',tools:['AWS RDS','AWS Amplify','Render','Git','Postman','Cloudinary'],title:'Product image delivery',text:'I used Cloudinary to serve product photos for the React storefront. The application pairs a Django REST API with MySQL and AWS.',project:0}
]

function Skills({index,select}){

 const skill=skills[index]
 const project=projects[skill.project]
 return <section id="skills"><small>03 / Skills</small><h2>Technical skills<span>.</span></h2>
 <div className="toolbox">
 <div className="categories" role="group" aria-label="Skill categories">
 {skills.map((item,i)=><button key={item.name} aria-pressed={index===i} aria-controls="example" onClick={()=>select(i)}>
 <svg aria-hidden="true" viewBox="0 0 24 24"><path d={item.icon}/></svg>{item.name}<sup>{item.tools.length}</sup>
 </button>)}</div>
 <div id="example" aria-live="polite" aria-atomic="true"><div key={skill.name}>
 <ul>{skill.tools.map(tool=><li key={tool}>{['Python','Django','React','JavaScript'].includes(tool)&&<Mark name={tool}/>}{tool}</li>)}</ul>
 <h3>{skill.title}</h3><p>{skill.text}</p>
 <a href={'#'+project.id} onClick={()=>{document.querySelector('#'+project.id+' details').open=true}}>Explore {project.name} ↗</a>
 </div></div></div></section>
}
const email='santhoshm0731@gmail.com'

function Header(){
 return <header><a className="logo" href="#home"><b>&lt;/&gt;</b> Santhosh<span>.</span></a>
 <nav>{['Home','Work','Experience','Skills','About'].map(x=><a key={x} href={'#'+x.toLowerCase()}>{x}</a>)}</nav>
 <a className="btn dark" href="#contact">Let’s talk <i>↗</i></a></header>
}
function Hero({select}){
 return <><section className="hero">
 <div className="copy">
 <div className="status">Available for work</div>
 <h1><small>Hi, I’m</small>Santhosh M<span>.</span></h1>
 <h2><span>Python</span> Full Stack Developer</h2>
 <p>I build web apps with Django and React, from payment APIs that handle retries to checkout flows that keep stock accurate.</p>
 <div className="row"><a className="btn primary" href="#work">View projects <i>↓</i></a>
 <a className="btn" download="Santhosh-M-Resume.pdf" href="./resume.pdf"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>Résumé</a></div>
 <div className="social row"><a href={git}>GitHub ↗</a><a href={linked}>LinkedIn ↗</a><address>⌖ Bengaluru, IN</address></div>
 </div><Portrait/></section>
 <div className="strip">
 <small>Tech stack</small>
 {['Python','Django','React','JavaScript','MySQL','AWS'].map(name=>{
  const group=skills.findIndex(skill=>skill.tools.some(tool=>tool===name||tool.startsWith(name+' ')))
  return <a key={name} href="#skills" onClick={()=>select(group)} aria-label={name+' — explore '+skills[group].name+' skills'}>
   <img src={'./stack/'+name+'.svg'} width="36" height="36" alt=""/>
   {name}<span aria-hidden="true">↘</span>
  </a>
 })}
 </div></>
}

function Work(){
 return <section id="work"><small>01 / Projects</small><h2>Selected work<span>.</span></h2>
 <div className="grid">{projects.map(p=><article key={p.id} id={p.id}>
 <div className={'cover '+p.id} aria-hidden="true">{p.id==='vasthraa'?'VASTHRAA':<svg viewBox="0 0 400 130"><path d="M0 70H136L152 48L172 93L193 7L213 124L233 55L245 70H400" fill="none" stroke="currentColor" strokeWidth="3"/></svg>}</div>
 <div className="body"><small>{p.type}</small><h3>{p.name}</h3><p>{p.intro}</p><strong>{p.stack}</strong>
 <details><summary>Read case study</summary>{p.notes.map(([title,body])=><div key={title}><h4>{title}</h4><p>{body}</p></div>)}</details>
 <div className="row">{p.links.map(([name,url])=><a href={url} key={url}>{name} ↗</a>)}</div></div></article>)}</div></section>
}

function Profile({index,select}){

 return <><section id="experience"><small>02 / Experience</small><h2>KUVI Networks<span>.</span></h2>
 <div className="grid"><div><h3>Full Stack Developer Intern</h3>January – April 2026</div>
 <div>I shipped five features for a food delivery app, including Easebuzz payments and a delivery agent rating system.
 <div className="metrics"><div><b>50,000+</b>App users</div><div><b>5,000+</b>Reviews in two weeks</div></div></div></div></section>
 <Skills index={index} select={select}/><section id="about"><small>04 / About me</small><h2>Behind the code<span>.</span></h2>
 <div className="grid"><div>I’m a Bengaluru-based developer looking for a full stack or backend role. I enjoy tracing a request from a button click to a database transaction and testing what happens if it fails.</div>
 <div><b>Education</b><p>B.E. Computer Science & Engineering, 2026<br/>C. Byregowda Institute of Technology · 8.06 CGPA</p></div></div></section></>
}
function Contact(){
 const [label,setLabel]=React.useState('Copy email')
 async function copy(){
  try{await navigator.clipboard.writeText(email);setLabel('Copied ✓')}
  catch{setLabel('Select the address to copy')}
 }
 return <footer id="contact"><small>05 / Contact</small><h2>Let’s talk<span>.</span></h2>
 <div className="row"><a href={'mailto:'+email}>{email} ↗</a><button className="btn" onClick={copy} aria-live="polite">{label}</button></div>
 <div className="row"><a href={git}>GitHub ↗</a><a href={linked}>LinkedIn ↗</a><a href="#home">Back to top ↑</a></div></footer>
}
function App(){
 const [index,select]=React.useState(0)
 React.useEffect(()=>{
  const target=document.getElementById(location.hash.slice(1))
  if(target?.matches('article')) target.querySelector('details').open=true
  target?.scrollIntoView()
 },[])
 return <main id="home"><Header/><Hero select={select}/><Work/><Profile index={index} select={select}/><Contact/></main>
}
createRoot(document.getElementById('root')).render(<App/>)


