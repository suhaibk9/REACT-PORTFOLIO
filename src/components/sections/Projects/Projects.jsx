import { useEffect, useRef } from 'react'
import { SectionHeader } from '../../atoms'
import { ProjectCard } from '../../molecules'
import { PROJECTS } from '../../../constants/projects'
import useScrollFrame from '../../../hooks/useScrollFrame'
import AlgoQuestVisual from './AlgoQuestVisual'
import styles from './Projects.module.css'

// Keep in step with the media query in Projects.module.css
const GALLERY =
    '(min-width: 1100px) and (min-height: 680px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

const Projects = () => {
    const sectionRef = useRef(null)
    const trackRef = useRef(null)
    const barRef = useRef(null)
    const travel = useRef(0)
    const focusFrame = useRef(0)

    // The section is as tall as the track is wide, so one pixel of scrolling
    // moves the cards one pixel sideways.
    useEffect(() => {
        const section = sectionRef.current
        const track = trackRef.current
        const media = window.matchMedia(GALLERY)
        const measure = () => {
            travel.current = media.matches
                ? Math.max(0, track.scrollWidth - document.documentElement.clientWidth)
                : 0
            section.style.setProperty('--travel', `${travel.current}px`)
        }
        const observer = new ResizeObserver(measure)
        observer.observe(track)
        observer.observe(document.documentElement)
        media.addEventListener('change', measure)
        return () => {
            observer.disconnect()
            media.removeEventListener('change', measure)
        }
    }, [])

    useScrollFrame(
        (vh) => {
            const rect = sectionRef.current.getBoundingClientRect()
            if (rect.top > vh || rect.bottom < 0) return
            const x = Math.min(travel.current, Math.max(0, -rect.top))
            trackRef.current.style.transform = `translate3d(${-x}px, 0, 0)`
            barRef.current.style.transform = `scaleX(${travel.current ? x / travel.current : 0})`
        },
        {
            query: GALLERY,
            cleanup: () => {
                trackRef.current.style.transform = ''
            },
        }
    )

    // Tabbing to a card that is off to the side scrolls it into place.
    const handleFocus = (e) => {
        if (!travel.current || !e.target.matches(':focus-visible')) return
        const card = e.target.closest('article')
        if (!card) return
        // Wait a frame so two quick focus changes only scroll once.
        cancelAnimationFrame(focusFrame.current)
        focusFrame.current = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect()
            const offset = rect.left + rect.width / 2 - window.innerWidth / 2
            if (Math.abs(offset) > 80) window.scrollBy({ top: offset, behavior: 'instant' })
        })
    }

    return (
        <section className={styles.projects} id="projects" ref={sectionRef}>
            <div className={styles.pin}>
                <div className={styles.track} ref={trackRef} onFocus={handleFocus}>
                    <SectionHeader
                        index="03"
                        label="Projects"
                        title="Things I've built"
                        accent="for fun."
                        subtitle="Side projects where I get to play with new ideas end-to-end."
                        className={styles.intro}
                    />
                    {PROJECTS.map((project, index) => (
                        <ProjectCard
                            key={project.title}
                            index={String(index + 1).padStart(2, '0')}
                            visual={project.title === 'AlgoQuest' ? <AlgoQuestVisual /> : undefined}
                            className={styles.card}
                            {...project}
                        />
                    ))}
                </div>
                <div className={styles.progress} aria-hidden="true">
                    <span ref={barRef} />
                </div>
            </div>
        </section>
    )
}

export default Projects
