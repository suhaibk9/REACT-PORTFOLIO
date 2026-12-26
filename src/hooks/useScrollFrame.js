import { useEffect, useRef } from 'react'

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

// One scroll listener and one animation frame shared by every scroll effect.
const callbacks = new Set()
let frame = 0

const run = () => {
    frame = 0
    const vh = window.innerHeight
    callbacks.forEach((callback) => callback(vh))
}

const schedule = () => {
    if (!frame) frame = requestAnimationFrame(run)
}

const add = (callback) => {
    if (callbacks.size === 0) {
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('resize', schedule)
    }
    callbacks.add(callback)
    schedule()
    return () => {
        callbacks.delete(callback)
        if (callbacks.size === 0) {
            window.removeEventListener('scroll', schedule)
            window.removeEventListener('resize', schedule)
        }
    }
}

/**
 * Runs `effect(viewportHeight)` at most once per frame while scrolling.
 * Does nothing when `query` doesn't match, so the CSS must look finished
 * without it. `cleanup` undoes any inline styles when the query stops matching.
 */
const useScrollFrame = (effect, { query = MOTION_OK, cleanup } = {}) => {
    const latest = useRef({ effect, cleanup })
    useEffect(() => {
        latest.current = { effect, cleanup }
    })

    useEffect(() => {
        const media = window.matchMedia(query)
        let remove = null
        const sync = () => {
            if (media.matches && !remove) {
                remove = add((vh) => latest.current.effect(vh))
            } else if (!media.matches && remove) {
                remove()
                remove = null
                latest.current.cleanup?.()
            }
        }
        sync()
        media.addEventListener('change', sync)
        return () => {
            media.removeEventListener('change', sync)
            remove?.()
        }
    }, [query])
}

export default useScrollFrame
