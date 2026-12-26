import { useRef } from 'react'
import profileImage from '../../../assets/Avatar-600.webp'
import { Badge, Button } from '../../atoms'
import { SocialLinks, VelocityBand } from '../../molecules'
import useScrollFrame from '../../../hooks/useScrollFrame'
import styles from './Hero.module.css'

const highlights = [
    { value: '4+', label: 'Years building production React apps' },
    { value: '50K+', label: 'Page PDFs rendered smoothly in the browser' },
    { value: '1', label: 'Sole frontend owner, product UI built from scratch' },
    { value: 'AI', label: 'Streaming chat UI on a custom Pub/Sub, zero jank' },
]

const stack = [
    'React', 'TypeScript', 'Generative UI', 'Redux Toolkit', 'RTK Query', 'Node.js',
    'Server-Sent Events', 'Tailwind CSS', 'Playwright', 'Vitest', 'Azure', 'Docker',
    'GraphQL', 'Turborepo', 'Sentry',
]

const NameLines = () => (
    <>
        <span className={`${styles.line} ${styles.first}`}>
            <span className={styles.d1}>Suhaib</span>
        </span>{' '}
        <span className={`${styles.line} ${styles.last}`}>
            <span className={styles.d2}>
                Khan<span className={styles.titleDot}>.</span>
            </span>
        </span>
    </>
)

const Hero = () => {
    const stageRef = useRef(null)

    // 0 at the top of the page, 1 once the hero has scrolled away.
    useScrollFrame(
        (vh) => {
            const progress = Math.min(1, Math.max(0, window.scrollY / vh))
            stageRef.current?.style.setProperty('--scroll', progress.toFixed(4))
        },
        { cleanup: () => stageRef.current?.style.removeProperty('--scroll') }
    )

    const handlePointer = (e) => {
        if (e.pointerType !== 'mouse') return
        const stage = stageRef.current
        stage.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
        stage.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
    }

    const scrollToSection = (e, sectionId) => {
        e.preventDefault()
        document.querySelector(sectionId)?.scrollIntoView()
    }

    return (
        <section className={styles.hero} id="hero" onPointerMove={handlePointer}>
            {/* The name is drawn twice: once on the page and once, in dark ink,
                inside the lime panel. The panel works as a lens, so letters
                change colour exactly where they pass behind it. */}
            <div className={styles.stage} ref={stageRef}>
                <h1 className={styles.title}>
                    <NameLines />
                </h1>
                <div className={styles.lens} aria-hidden="true">
                    <div className={styles.lensGrid} />
                    <div className={`${styles.title} ${styles.lensTitle}`}>
                        <NameLines />
                    </div>
                </div>
                <div className={styles.photoWrap}>
                    <img
                        src={profileImage}
                        alt="Portrait of Mohd Suhaib Khan"
                        className={styles.photo}
                        width="600"
                        height="900"
                        fetchPriority="high"
                    />
                </div>
                <div className={`${styles.chip} ${styles.reveal} ${styles.d5}`} aria-hidden="true">
                    <span className={styles.chipDot} />
                    <span>
                        building <strong>Fletch</strong>
                        <span className={styles.cursor}>_</span>
                    </span>
                </div>
            </div>

            <div className={`${styles.container} ${styles.copy}`}>
                <div>
                    <p className={`${styles.subtitle} ${styles.reveal} ${styles.d3}`}>
                        Senior Frontend Engineer building{' '}
                        <span className="serif">AI‑native</span> interfaces that stay{' '}
                        <span className="serif">fast</span> at scale.
                    </p>
                    <p className={`${styles.description} ${styles.reveal} ${styles.d4}`}>
                        Currently the sole frontend owner at Fletchers Solicitors, where I'm
                        building Fletch, an internal AI chatbot, with React &amp; TypeScript.
                    </p>
                </div>

                <div className={`${styles.side} ${styles.reveal} ${styles.d5}`}>
                    <Badge variant="status" pulse>
                        Open to senior frontend roles · UK
                    </Badge>
                    <div className={styles.cta}>
                        <Button
                            variant="primary"
                            trailingIcon="arrowUpRight"
                            href="#contact"
                            onClick={(e) => scrollToSection(e, '#contact')}
                        >
                            Let's talk
                        </Button>
                        <Button
                            variant="secondary"
                            trailingIcon="arrowDown"
                            href="#projects"
                            onClick={(e) => scrollToSection(e, '#projects')}
                        >
                            See my work
                        </Button>
                        <SocialLinks variant="hero" className={styles.social} />
                    </div>
                </div>
            </div>

            <VelocityBand items={stack} label="Tech stack" />

            <div className={styles.container}>
                <dl className={`${styles.stats} fade-in`}>
                    {highlights.map((item) => (
                        <div key={item.label} className={styles.stat}>
                            <dt className={styles.statLabel}>{item.label}</dt>
                            <dd className={styles.statValue}>{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}

export default Hero
