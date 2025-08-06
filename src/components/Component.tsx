'use client'

import './Component.css'
import { animated, to, useSpring } from '@react-spring/web'

const calc = (x: number, y: number) => {
  const xPos = x - window.innerWidth / 2
  const yNorm = (y - window.innerHeight / 2) / (window.innerHeight / 2) // -1 (top) to 1 (bottom)
  // For y translation: invert so top moves bear down, bottom moves bear up
  const yTrans = -yNorm * 20 // reduced from 40px to 20px for subtler effect
  // Only x axis affects rotation
  const rotY = Math.abs(xPos / (window.innerWidth / 2)) * 20
  // Collapse horizontally as bear rotates away
  const maxX = window.innerWidth / 2
  const t = Math.abs(xPos) / maxX
  const scaleX = 1 - 0.3 * t // 1 at center, 0.7 at edges
  const scale = 1 - 0.1 * t // 1 at center, 0.9 at edges
  // Leaves parallax: move opposite to xPos and yPos, max 20px x, 10px y
  const leavesX = (-xPos / maxX) * 20
  const leavesY = -yNorm * 10
  return [xPos, yTrans, rotY, scaleX, scale, leavesX, leavesY]
}

const trans3d = (
  x: number,
  yTrans: number,
  rotY: number,
  scaleX: number,
  scale: number
) =>
  `perspective(600px) translate3d(${
    x / 30
  }px,${yTrans}px,0) rotateY(${rotY}deg) scaleX(${scaleX}) scale(${scale})`

const leavesTrans = (leavesX: number, leavesY: number) =>
  `translate(${leavesX}px, ${leavesY}px)`

export default function Component() {
  const [props, api] = useSpring(() => ({ xyrsleaves: [0, 0, 0, 1, 1, 0, 0] }))

  return (
    <div
      className='main'
      onMouseMove={({ clientX: x, clientY: y }) =>
        api({ xyrsleaves: calc(x, y) })
      }
      onMouseLeave={() => api({ xyrsleaves: [0, 0, 0, 1, 1, 0, 0] })}
      style={{ perspective: '600px' }}
    >
      <animated.div
        className='leaves'
        style={{
          transform: to(props.xyrsleaves, (...v) => leavesTrans(v[5], v[6])),
        }}
      />
      <animated.div
        className='bear'
        style={{ transform: to(props.xyrsleaves, trans3d) }}
      />
    </div>
  )
}
