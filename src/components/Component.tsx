'use client'

import './Component.css'
import { animated, to, useSpring } from '@react-spring/web'

const calc = (x: number, y: number) => [
  x - window.innerWidth / 2,
  y - window.innerHeight / 2,
]
const trans4 = (x: number, y: number) =>
  `translate3d(${x / 120}px,${y / 120}px,0)`

export default function Component() {
  const [props, api] = useSpring(() => ({ xy: [0, 0] }))

  return (
    <div
      className='main'
      onMouseMove={({ clientX: x, clientY: y }) => api({ xy: calc(x, y) })}
    >
      <animated.div
        className='bear'
        style={{ transform: to(props.xy, trans4) }}
      />
    </div>
  )
}
