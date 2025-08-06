'use client'

import './Component.css'
import { animated, to, useSpring } from '@react-spring/web'

const calc = (x: number, y: number) => {
  const xPos = x - window.innerWidth / 2
  const yNorm = (y - window.innerHeight / 2) / (window.innerHeight / 2) // -1 (top) to 1 (bottom)
  // For y translation: invert so top moves bear down, bottom moves bear up
  const yTrans = -yNorm * 20 // reduced from 40px to 20px for subtler effect
  // Only x axis affects rotation
  const maxX = window.innerWidth / 2
  const rotY = Math.abs(xPos / maxX) * 20
  // Collapse horizontally as bear rotates away
  const t = Math.abs(xPos) / maxX
  const scaleX = 1 - 0.3 * t // 1 at center, 0.7 at edges
  const scale = 1 - 0.1 * t // 1 at center, 0.9 at edges
  // Leaves parallax: move opposite to xPos and yPos, max 20px x, 10px y
  const leavesX = (-xPos / maxX) * 20
  const leavesY = -yNorm * 10
  // Leaves scale: 1.0 when mouse is left/right, 1.3 at center (xPos near 0)
  const leavesScale = 1.0 + 0.3 * (1 - Math.min(1, Math.abs(xPos) / maxX))
  return [xPos, yTrans, rotY, scaleX, scale, leavesX, leavesY, leavesScale]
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

// Even more subtle 3D effect for leaves
const leaves3d = (
  x: number,
  yTrans: number,
  rotY: number,
  leavesX: number,
  leavesY: number,
  leavesScale: number
) => {
  // Drastically reduce all values
  const tx = x / 600 // even smaller movement
  const ty = yTrans / 24 // even smaller movement
  // Clamp rotation to max 0.7deg
  let rY = rotY / 60 // even smaller rotation
  rY = Math.max(-0.7, Math.min(0.7, rY))
  return `perspective(600px) translate3d(${leavesX + tx}px, ${
    leavesY + ty
  }px, 0) rotateY(${rY}deg) scale(${leavesScale})`
}

export default function Component() {
  // Default: leaves enlarged (scale 1.3)
  const [props, api] = useSpring(() => ({
    xyrsleaves: [0, 0, 0, 1, 1, 0, 0, 1.3],
  }))

  return (
    <div
      className='main'
      onMouseMove={({ clientX: x, clientY: y }) =>
        api.start({ xyrsleaves: calc(x, y) })
      }
      onMouseLeave={() => api.start({ xyrsleaves: [0, 0, 0, 1, 1, 0, 0, 1.3] })}
      style={{ perspective: '600px' }}
    >
      <animated.div
        className='leaves'
        style={{
          transform: to(props.xyrsleaves, (...v) =>
            leaves3d(v[0], v[1], v[2], v[5], v[6], v[7])
          ),
        }}
      />
      <animated.div
        className='bear'
        style={{ transform: to(props.xyrsleaves, trans3d) }}
      />
    </div>
  )
}
