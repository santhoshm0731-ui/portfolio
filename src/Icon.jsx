import React from 'react'

const paths = {
  code: 'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  upRight: 'M5 19 19 5M5 5h14v14',
  down: 'M12 3v18m-7-7 7 7 7-7',
  up: 'M12 21V3m-7 7 7-7 7 7',
  right: 'M3 12h18m-7-7 7 7-7 7',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  pin: 'M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z',
  menu: 'M3 7h18M3 17h18',
  close: 'M5 5l14 14M19 5 5 19',
  layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  photo: 'M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  terminal: 'M4 5l7 7-7 7m9-1h7',
  bag: 'M4 7h16l1 14H3ZM8 10V6a4 4 0 0 1 8 0v4',
  pulse: 'M2 12h5l3-8 4 16 3-8h5',
  heart: 'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z',
  cap: 'M1 9l11-6 11 6-11 6ZM6 12v5q6 6 12 0v-5M22 10v7',
  briefcase: 'M2 7h20v14H2ZM8 7V3h8v4M2 12q10 4 20 0M12 13v3',
  copy: 'M8 8h13v13H8zM4 16H3V3h13v1',
}

export default function Icon({name, size = 20}) {
  const filled = name === 'github' || name === 'linkedin'
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}
    strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    {name === 'github' ? <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.1.79-.25.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.39.96.1-.75.4-1.26.74-1.55-2.58-.3-5.29-1.29-5.29-5.74 0-1.27.45-2.3 1.2-3.11-.12-.3-.52-1.48.11-3.08 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.08.74.81 1.2 1.84 1.2 3.11 0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.07.79 2.17v3.17c0 .31.2.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>
    : name === 'linkedin' ? <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM4 9v11h3.3V9ZM7.6 5.7a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM9.5 9v11h3.4v-5.5c0-3.4 4-3.6 4 0V20h3.4v-6.4c0-6-5.6-5.7-7.4-3V9Z"/>
    : <path d={paths[name]}/>}
  </svg>
}
