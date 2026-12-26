import { useEffect, useRef } from 'react'
import { MOTION_OK } from '../../../hooks/useScrollFrame'
import styles from './VelocityBand.module.css'

const BASE_SPEED = 55 // px per second when the page is still

/** A tilted ticker that speeds up, and changes direction, with the scroll. */
const VelocityBand = ({ items, label }) => {
    const bandRef = useRef(null)
    const trackRef = useRef(null)

    useEffect(() => {
        const band = bandRef.current
        const track = trackRef.current
        const media = window.matchMedia(MOTION_OK)
        let frame = 0
        let x = 0
        let velocity = 0
        let direction = -1
        let lastY = window.scrollY
        let lastTime = 0
        let inView = false
        let half = 0

        const tick = (time) => {
            const dt = Math.min(0.05, (time - lastTime) / 1000)
            lastTime = time
            const y = window.scrollY
            const target = dt > 0 ? (y - lastY) / dt : 0
            lastY = y
            velocity += (target - velocity) * 0.12
            if (Math.abs(target) > 40) direction = target > 0 ? -1 : 1

            const hovered = band.matches(':hover') && Math.abs(velocity) < 40
            const speed = hovered ? 0 : BASE_SPEED + Math.min(900, Math.abs(velocity) * 0.35)
            x += direction * speed * dt
            if (half > 0) x = ((x % half) - half) % half
            track.style.transform = `translate3d(${x}px, 0, 0)`
            frame = requestAnimationFrame(tick)
        }

        const sync = () => {
            const shouldRun = inView && media.matches
            if (shouldRun && !frame) {
                lastTime = performance.now()
                lastY = window.scrollY
                frame = requestAnimationFrame(tick)
            } else if (!shouldRun && frame) {
                cancelAnimationFrame(frame)
                frame = 0
            }
        }

        const seen = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting
            sync()
        })
        const resized = new ResizeObserver(() => {
            half = track.scrollWidth / 2
        })
        seen.observe(band)
        resized.observe(track)
        media.addEventListener('change', sync)
        return () => {
            cancelAnimationFrame(frame)
            seen.disconnect()
            resized.disconnect()
            media.removeEventListener('change', sync)
        }
    }, [])

    return (
        <div className={styles.wrap}>
            <div className={styles.band} ref={bandRef}>
                <div className={styles.track} ref={trackRef}>
                    {[0, 1].map((copy) => (
                        <ul
                            key={copy}
                            className={styles.list}
                            aria-label={copy === 0 ? label : undefined}
                            aria-hidden={copy === 1}
                        >
                            {items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default VelocityBand
