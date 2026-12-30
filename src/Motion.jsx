import React from 'react'
import {m, useMotionValue, useReducedMotion, useSpring} from 'framer-motion'

export function RevealHeading({children, ...props}) {
  const reduceMotion = useReducedMotion()

  return <m.h2
    {...props}
    initial={reduceMotion ? false : {opacity: 0, y: 22}}
    whileInView={reduceMotion ? undefined : {opacity: 1, y: 0}}
    viewport={{once: true, amount: .65}}
    transition={{duration: reduceMotion ? 0 : .62, ease: [.22, 1, .36, 1]}}>
    {children}
    <m.span
      className="heading-dot"
      aria-hidden="true"
      initial={reduceMotion ? false : {scale: 0}}
      whileInView={reduceMotion ? undefined : {scale: 1}}
      viewport={{once: true, amount: .65}}
      transition={{type: 'spring', stiffness: 440, damping: 14, delay: reduceMotion ? 0 : .42}}>
      .
    </m.span>
  </m.h2>
}

export function Magnetic({as = 'a', children, style, onPointerMove, onPointerLeave, ...props}) {
  const reduceMotion = useReducedMotion()
  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const x = useSpring(targetX, {stiffness: 170, damping: 18, mass: .25})
  const y = useSpring(targetY, {stiffness: 170, damping: 18, mass: .25})
  const Component = m[as]

  function move(event) {
    if (!reduceMotion && event.pointerType === 'mouse' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const bounds = event.currentTarget.getBoundingClientRect()
      targetX.set((event.clientX - bounds.left - bounds.width / 2) * .08)
      targetY.set((event.clientY - bounds.top - bounds.height / 2) * .08)
    }
    onPointerMove?.(event)
  }

  function reset(event) {
    targetX.set(0)
    targetY.set(0)
    onPointerLeave?.(event)
  }

  return <Component
    {...props}
    style={{...style, x, y}}
    onPointerMove={move}
    onPointerLeave={reset}>
    {children}
  </Component>
}
