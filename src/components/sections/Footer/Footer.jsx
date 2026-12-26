import { useEffect, useState } from 'react'
import { Icon } from '../../atoms'
import { SocialLinks } from '../../molecules'
import { RESUME_URL } from '../../../constants'
import styles from './Footer.module.css'

const ukTime = () =>
    new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/London',
    }).format(new Date())

const Footer = () => {
    const currentYear = new Date().getFullYear()
    const [time, setTime] = useState(ukTime)

    useEffect(() => {
        const id = setInterval(() => setTime(ukTime()), 30_000)
        return () => clearInterval(id)
    }, [])

    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.top}>
                    <div className={styles.col}>
                        <span className={styles.label}>Local time</span>
                        <span className={styles.value}>
                            {time} <span className={styles.muted}>Liverpool, UK</span>
                        </span>
                    </div>
                    <div className={styles.col}>
                        <span className={styles.label}>Elsewhere</span>
                        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={styles.link}>
                            Resume <Icon name="arrowUpRight" size={14} />
                        </a>
                    </div>
                    <div className={`${styles.col} ${styles.right}`}>
                        <SocialLinks variant="compact" />
                        <button
                            type="button"
                            className={styles.toTop}
                            onClick={() => window.scrollTo({ top: 0 })}
                            aria-label="Back to top"
                        >
                            <Icon name="arrowUp" size={18} />
                        </button>
                    </div>
                </div>

                <div className={`${styles.wordmark} fade-in`} aria-hidden="true">
                    {[...'Suhaib Khan'].map((letter, i) => (
                        <span key={i} style={{ '--i': i }}>
                            {letter}
                        </span>
                    ))}
                </div>

                <div className={styles.bottom}>
                    <span>© {currentYear} Mohd Suhaib Khan</span>
                    <span>Designed &amp; built in React</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer
