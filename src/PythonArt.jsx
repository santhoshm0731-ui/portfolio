import React, {useState} from 'react'
import {useReducedMotion} from 'framer-motion'
import Icon from './Icon'
import {Magnetic} from './Motion'

export function Mark({name, loading = 'eager'}) {
  return <img src={'./stack/' + name + '.svg'} width="36" height="36" alt="" loading={loading} decoding="async"/>
}

function Photo() {
  return <svg className="photo" viewBox="0 0 600 600" role="img" aria-label="Santhosh M">
    <defs>
      <clipPath id="outline"><path d="M140 820L153 707L159 680L171 570L183 491Q190 422 207 412L277 383L316 362L328 334L329 312L315 278Q296 279 296 228Q296 214 308 228L303 175L293 150Q283 119 309 109L325 91L344 87L366 76L382 78L394 72L414 78L418 80L443 91Q485 111 467 169L463 221Q482 207 475 242Q467 278 456 275L444 300L444 316L459 329L491 361L602 403Q623 411 627 469L644 526L644 584L662 705L661 810Z"/></clipPath>
 <clipPath id="round"><path d="M50 0H550V325A250 250 0 0 1 50 325Z"/></clipPath>
      <linearGradient id="sunset" x2=".75" y2="1">
        <stop stopColor="#ff9945"/>
        <stop offset=".6" stopColor="#ff6222"/>
        <stop offset="1" stopColor="#f03a0f"/>
      </linearGradient>
      <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx="3" cy="3" r="1.45" fill="white"/>
      </pattern>
      <linearGradient id="fade">
        <stop stopColor="white" stopOpacity=".45"/>
        <stop offset=".32" stopColor="white" stopOpacity="0"/>
        <stop offset=".8" stopColor="white" stopOpacity="0"/>
        <stop offset="1" stopColor="white" stopOpacity=".24"/>
      </linearGradient>
      <mask id="screen"><circle cx="300" cy="325" r="250" fill="url(#fade)"/></mask>
    </defs>
    <g fill="none" stroke="var(--orange)">
      <circle cx="300" cy="325" r="268" opacity=".48" strokeDasharray="4 7"/>
      <ellipse cx="300" cy="325" rx="315" ry="204" transform="rotate(-32 300 325)" opacity=".46"/>
      <ellipse cx="300" cy="325" rx="307" ry="212" transform="rotate(-32 300 325)" opacity=".24"/>
    </g>
    <circle cx="300" cy="325" r="250" fill="url(#sunset)"/>
    <circle cx="300" cy="325" r="250" fill="url(#dots)" mask="url(#screen)"/>
    <g clipPath="url(#round)">
      <g transform="translate(-46 -42) scale(.88)" clipPath="url(#outline)">
        <image href="./me.webp" width="738" height="1152"/>
      </g>
    </g>
    <path d="M168 76l-25 -24m45 11 -8 -35m-34 71 -34 -10" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
    <g fill="var(--orange)">
      <path d="M463 49q4 21 21 24-17 3-21 24-4-21-21-24 17-3 21-24M493 41q1 10 10 12-9 2-10 12-1-10-10-12 9-2 10-12"/>
      <circle cx="36" cy="372" r="6"/><circle cx="563" cy="380" r="6"/>
    </g>
    <path fill="currentColor" d="M32 419q3 17 17 19-14 2-17 19-3-17-17-19 14-2 17-19"/>
  </svg>
}

function CodeView() {
  const [run, setRun] = useState(false)
  return <div className="editor">
    <div className="editor-top"><i/><i/><i/>profile.py</div>
    <pre><code>{`name = `}<b>"Santhosh M"</b>{`
city = `}<b>"Bengaluru"</b>{`
stack = [`}<b>"Django"</b>, <b>"React"</b>{`]
available = `}<em>True</em>{`

`}<em>if</em> available:{`
    `}<strong>print</strong>(<b>"Let’s build together!"</b>)</code></pre>
    <div className="terminal">
      <Magnetic as="button" onClick={() => setRun(!run)}><Icon name="terminal" size={16}/>{run ? 'Clear' : 'Run demo'}</Magnetic>
      <output aria-live="polite">{run && 'Let’s build together!'}</output>
    </div>
  </div>
}

export default function Portrait({select}) {
  const [showCode, setShowCode] = useState(false)
  const reduceMotion = useReducedMotion()
  function shift(e) {
    if (reduceMotion || e.pointerType === 'touch' || showCode) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', ((e.clientX - box.left) / box.width - .5) * 26 + 'px')
    e.currentTarget.style.setProperty('--y', ((e.clientY - box.top) / box.height - .5) * 26 + 'px')
  }
  return <div className="portrait" onPointerMove={shift} onPointerLeave={e => {
    e.currentTarget.style.removeProperty('--x')
    e.currentTarget.style.removeProperty('--y')
  }}>
    <Magnetic as="button" className="switch" onClick={() => setShowCode(!showCode)}>
      <Icon name={showCode ? 'photo' : 'code'} size={18}/>
      {showCode ? 'View photo' : 'View code'}
    </Magnetic>
    {showCode ? <CodeView/> : <>
      <Photo/>
      {['Python', 'React', 'Django'].map(name =>
        <a key={name} href="#skills" className={'badge ' + name + 'Badge'}
           onClick={() => select(name === 'React' ? 1 : 0)} aria-label={'Explore ' + name + ' skills'}>
          <Mark name={name}/>
        </a>
      )}
    </>}
  </div>
}
