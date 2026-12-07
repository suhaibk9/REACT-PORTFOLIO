import profileImage from '../../../assets/Avatar.png'
import { Badge, Button } from '../../atoms'
import { SocialLinks } from '../../molecules'
import styles from './Hero.module.css'

const highlights = [
    { value: '4+ Yrs', label: 'Engineering Exp' },
    { value: '50K+ Pages', label: 'Virtualised PDF' },
    { value: 'SSE & Pub/Sub', label: 'Generative UI' },
    { value: 'First Class', label: 'MSc Distinction' },
]

const Hero = () => {
    const scrollToSection = (e, sectionId) => {
        e.preventDefault()
        const section = document.querySelector(sectionId)
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section className={styles.hero} id="hero">
            <div className={styles.container}>
                <div className={styles.content}>
                    <Badge variant="status" pulse>
                        Senior Frontend Developer • Liverpool, UK
                    </Badge>

                    <h1 className={styles.title}>
                        Hi, I'm <span className={styles.gradient}>Suhaib Khan</span>
                    </h1>

                    <p className={styles.subtitle}>
                        AI Frontend Developer • React, TypeScript &amp; Generative UI
                    </p>

                    <p className={styles.description}>
                        I build fast, reliable web apps with React and TypeScript. Right now at
                        Fletchers Solicitors, I work on streaming AI chat interfaces, custom Pub/Sub
                        engines, and PDF viewers built to handle 50,000+ page documents.
                    </p>

                    <SocialLinks variant="hero" className={styles.social} />

                    <div className={styles.cta}>
                        <Button
                            variant="primary"
                            icon="💬"
                            href="#contact"
                            onClick={(e) => scrollToSection(e, '#contact')}
                        >
                            Let's Talk
                        </Button>
                        <Button
                            variant="secondary"
                            icon="🚀"
                            href="#projects"
                            onClick={(e) => scrollToSection(e, '#projects')}
                        >
                            View Projects
                        </Button>
                    </div>

                    <div className={styles.highlights}>
                        {highlights.map((item) => (
                            <div key={item.label} className={styles.highlightItem}>
                                <span className={styles.highlightValue}>{item.value}</span>
                                <span className={styles.highlightLabel}>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.image}>
                    <div className={styles.profileCard}>
                        <div className={styles.glow}></div>
                        <div className={styles.frame}>
                            <img
                                src={profileImage}
                                alt="Mohd Suhaib Khan"
                                className={styles.photo}
                            />
                            <h3 className={styles.name}>Mohd Suhaib Khan</h3>
                            <p className={styles.role}>AI Frontend Developer @ Fletchers Solicitors</p>
                            <span className={styles.locationPill}>📍 Manchester &amp; Liverpool, UK</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
