import profileImage from '../../../assets/Avatar-900.png'
import { Badge, Button } from '../../atoms'
import { SocialLinks } from '../../molecules'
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

const Hero = () => {
    const scrollToSection = (e, sectionId) => {
        e.preventDefault()
        document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className={styles.hero} id="hero">
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={`${styles.reveal} ${styles.d1}`}>
                        <Badge variant="status" pulse>
                            Open to senior frontend roles · UK
                        </Badge>
                    </div>

                    <h1 className={styles.title}>
                        <span className={`${styles.line} ${styles.d2}`}>
                            <span>Suhaib</span>
                        </span>
                        <span className={`${styles.line} ${styles.d3}`}>
                            <span>
                                Khan<span className={styles.titleDot}>.</span>
                            </span>
                        </span>
                    </h1>

                    <p className={`${styles.subtitle} ${styles.reveal} ${styles.d4}`}>
                        Senior Frontend Engineer building{' '}
                        <span className="serif">AI‑native</span> interfaces that stay{' '}
                        <span className="serif">fast</span> at scale.
                    </p>

                    <p className={`${styles.description} ${styles.reveal} ${styles.d5}`}>
                        Currently at Fletchers Solicitors, shipping streaming AI chat, custom
                        Pub/Sub engines and PDF viewers that handle 50,000+ page documents
                        with React &amp; TypeScript.
                    </p>

                    <div className={`${styles.cta} ${styles.reveal} ${styles.d6}`}>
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

                <div className={`${styles.visual} ${styles.reveal} ${styles.d3}`}>
                    <figure className={styles.portrait}>
                        <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
                        <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
                        <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
                        <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />

                        <div className={styles.panel}>
                            <div className={styles.panelGrid} aria-hidden="true" />
                            <img
                                src={profileImage}
                                alt="Portrait of Mohd Suhaib Khan"
                                className={styles.photo}
                                width="900"
                                height="1350"
                                fetchPriority="high"
                            />
                        </div>

                        <figcaption className={styles.caption}>
                            <span className={styles.captionKey}>Now</span>
                            <span>AI Frontend Developer @ Fletchers</span>
                        </figcaption>

                        <div className={styles.chip} aria-hidden="true">
                            <span className={styles.chipDot} />
                            <span className={styles.chipText}>
                                building <strong>Fletch</strong>
                                <span className={styles.cursor}>_</span>
                            </span>
                        </div>
                    </figure>
                </div>
            </div>

            <div className={`${styles.container} ${styles.statsWrap}`}>
                <dl className={`${styles.stats} ${styles.reveal} ${styles.d6}`}>
                    {highlights.map((item) => (
                        <div key={item.label} className={styles.stat}>
                            <dt className={styles.statLabel}>{item.label}</dt>
                            <dd className={styles.statValue}>
                                {item.value}
                                {item.unit && <span className={styles.statUnit}>{item.unit}</span>}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className={styles.marquee} aria-label="Tech stack">
                <div className={styles.marqueeTrack}>
                    {[0, 1].map((dup) => (
                        <ul key={dup} className={styles.marqueeList} aria-hidden={dup === 1}>
                            {stack.map((item) => (
                                <li key={item}>
                                    {item}
                                    <span className={styles.marqueeSep} aria-hidden="true">✦</span>
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero
