import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  // Motion values for smooth cursor tracking
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  // Spring settings for the outer ring trailing effect
  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 }
  const cursorRingX = useSpring(cursorX, springConfig)
  const cursorRingY = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Detect mobile/tablet/touch screens to disable custom cursor
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    setVisible(true)
    document.body.classList.add('custom-cursor-active')

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 6)
      cursorY.set(e.clientY - 6)
    }

    const handleMouseOver = (e) => {
      // Scale cursor ring on buttons, links, or inputs
      const target = e.target
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.classList.contains('hover-glow')
      ) {
        setHovered(true)
      } else {
        setHovered(false)
      }
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleMouseOver)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [cursorX, cursorY])

  if (!visible) return null

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] h-3 w-3 pointer-events-none rounded-full bg-[#ec3b1d]"
        style={{ x: cursorX, y: cursorY }}
      />
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full border border-[#ec3b1d]"
        style={{
          x: cursorRingX,
          y: cursorRingY,
          width: hovered ? 44 : 26,
          height: hovered ? 44 : 26,
          // Offset to center the expanding ring around the inner dot
          translateX: hovered ? -16 : -7,
          translateY: hovered ? -16 : -7,
          backgroundColor: hovered ? 'rgba(236, 59, 29, 0.1)' : 'transparent',
          boxShadow: hovered ? '0 0 15px rgba(236, 59, 29, 0.4)' : 'none'
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.2 }}
      />
    </>
  )
}
