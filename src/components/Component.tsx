'use client'

import './Component.css'
import { animated, to, useSpring } from '@react-spring/web'

const calc = (x: number, y: number) => {
  const xPos = x - window.innerWidth / 2
  const yPos = y - window.innerHeight / 2
  // Always rotate and scale in the same direction, regardless of mouse side
  const rotX = -(yPos / (window.innerHeight / 2)) * 20
  const rotY = Math.abs(xPos / (window.innerWidth / 2)) * 20 // always positive
  const maxX = window.innerWidth / 2
  const scale = 1.05 + (Math.abs(xPos) / maxX) * 0.1
  return [xPos, yPos, rotX, rotY, scale]
}

const trans3d = (
  x: number,
  y: number,
  rotX: number,
  rotY: number,
  scale: number
) =>
  `perspective(600px) translate3d(${x / 30}px,${
    y / 30
  }px,0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`

export default function Component() {
  const [props, api] = useSpring(() => ({ xyzrs: [0, 0, 0, 0, 1] }))

  return (
    <div
      className='main'
      onMouseMove={({ clientX: x, clientY: y }) => api({ xyzrs: calc(x, y) })}
      onMouseLeave={() => api({ xyzrs: [0, 0, 0, 0, 1] })}
      style={{ perspective: '600px' }}
    >
      <animated.div
        className='bear'
        style={{ transform: to(props.xyzrs, trans3d) }}
      />
    </div>
  )
}
