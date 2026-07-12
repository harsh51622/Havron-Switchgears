import { useEffect, useState } from 'react'

export function useScrollAnimation() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    const node = document.createElement('div')
    node.setAttribute('data-reveal', 'true')
    document.body.appendChild(node)
    observer.observe(node)

    return () => {
      observer.disconnect()
      node.remove()
    }
  }, [])

  return isVisible
}
