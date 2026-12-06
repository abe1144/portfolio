import { useEffect, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Types each phrase, pauses, deletes it, then moves to the next one.
export function useTypewriter(
  phrases,
  { typeMs = 70, deleteMs = 35, holdMs = 1600, gapMs = 300 } = {},
) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (reduced || phrases.length === 0) return
    const phrase = phrases[index]
    let delay = deleting ? deleteMs : typeMs
    let next

    if (!deleting && length === phrase.length) {
      delay = holdMs
      next = () => setDeleting(true)
    } else if (deleting && length === 0) {
      delay = gapMs
      next = () => {
        setDeleting(false)
        setIndex((i) => (i + 1) % phrases.length)
      }
    } else {
      next = () => setLength((n) => n + (deleting ? -1 : 1))
    }

    const timer = setTimeout(next, delay)
    return () => clearTimeout(timer)
  }, [
    phrases,
    index,
    length,
    deleting,
    reduced,
    typeMs,
    deleteMs,
    holdMs,
    gapMs,
  ])

  if (reduced) return phrases[0] ?? ''
  return phrases[index]?.slice(0, length) ?? ''
}
