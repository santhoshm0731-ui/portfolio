import React from 'react'

export function Mark({name}){
 if(name==='Python') return <svg viewBox="-170 -170 340 340" aria-hidden="true">{['#3676a8','#ffca38'].map((fill,i)=><g key={fill} transform={'rotate('+180*i+')'}>
 <path fill={fill} d="M-80 -91V-121Q-80 -153 -48 -158Q0 -168 48 -158Q80 -152 80 -120V-50Q80 -6 37 -6H-39Q-92 -6 -92 47V80H-117Q-151 80 -159 44Q-171 0 -159 -44Q-150 -80 -117 -80H0V-91Z"/>
 <circle cx="-44" cy="-122" r="13" fill="white"/></g>)}</svg>
 if(name==='React') return <svg viewBox="-31 -31 62 62" aria-hidden="true">{[0,60,120].map(n=><ellipse key={n} rx="29" ry="11" fill="none" stroke="#04afd5" strokeWidth="2.6" transform={'rotate('+n+')'}/>)}<circle r="5" fill="#04afd5"/></svg>
 return <b aria-hidden="true" className={name}>{{Django:'dj',JavaScript:'JS',AWS:'aws',Git:'⑂',MySQL:'▤'}[name]}</b>
}

export default function Portrait(){
 function shift(e){
  const box=e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x',((e.clientX-box.left)/box.width-.5)*24+'px')
 }
 return <div className="portrait" onPointerMove={shift} onPointerLeave={e=>e.currentTarget.style.setProperty('--x','0px')}>
 <svg viewBox="0 0 600 600" role="img" aria-label="Santhosh M">
 <defs>
 <clipPath id="outline"><path d="M140 820L153 707L159 680L171 570L183 491Q190 422 207 412L277 383L316 362L328 334L329 312L315 278Q296 279 296 228Q296 214 308 228L303 175L293 150Q283 119 309 109L325 91L344 87L366 76L382 78L394 72L414 78L418 80L443 91Q485 111 467 169L463 221Q482 207 475 242Q467 278 456 275L444 300L444 316L459 329L491 361L602 403Q623 411 627 469L644 526L644 584L662 705L661 810Z"/></clipPath>
 <clipPath id="round"><path d="M50 0H550V325A250 250 0 0 1 50 325Z"/></clipPath>
 </defs>
 <circle cx="300" cy="325" r="250" fill="#ff662e"/>
 <circle cx="300" cy="325" r="269" fill="none" stroke="#e8a589" strokeDasharray="4 7"/>
 <g clipPath="url(#round)"><g transform="translate(-46 -42) scale(.88)" clipPath="url(#outline)"><image href="./me.webp" width="738" height="1152"/></g></g>
 <path d="M157 82l-22 -24m42 12 -9 -34m-30 68 -34 -10" stroke="#20201e" strokeWidth="6" strokeLinecap="round"/>
 </svg>
 {['Python','Django','React'].map(name=><div key={name} className={'badge '+name+'Badge'} aria-hidden="true"><Mark name={name}/></div>)}
 </div>
}

