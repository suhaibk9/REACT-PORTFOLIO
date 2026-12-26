import { useRef, useState } from 'react'
import { Icon } from '../../atoms'
import { SocialLinks, ContactMethod } from '../../molecules'
import { ContactForm } from '../../organisms'
import { EMAIL } from '../../../constants'
import useScrollFrame from '../../../hooks/useScrollFrame'
import styles from './Contact.module.css'

const Contact = () => {
    const [copied, setCopied] = useState(false)
    const sheetRef = useRef(null)

    // The sheet starts as a rounded card and opens to the full page width.
    useScrollFrame(
        (vh) => {
            const sheet = sheetRef.current
            const { top, bottom } = sheet.getBoundingClientRect()
            if (top > vh * 1.2 || bottom < 0) return
            const open = Math.min(1, Math.max(0, (vh - top) / (vh * 0.75)))
            sheet.style.setProperty('--closed', (1 - open).toFixed(4))
        },
        { cleanup: () => sheetRef.current?.style.removeProperty('--closed') }
    )

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
        } catch {
            window.location.href = `mailto:${EMAIL}`
        }
    }

    return (
        <section className={styles.contact} id="contact">
            <div className={styles.sheet} ref={sheetRef}>
                <div className={`${styles.container} fade-in`}>
                    <div className={styles.eyebrow}>
                        <span className={styles.index}>05</span>
                        <span>Contact</span>
                        <span className={styles.rule} aria-hidden="true" />
                    </div>

                    <h2 className={styles.title}>
                        Got something <span className="serif">worth</span> building?
                    </h2>

                    <div className={styles.emailRow}>
                        <a href={`mailto:${EMAIL}`} className={styles.email}>
                            {EMAIL}
                            <Icon name="arrowUpRight" size={28} className={styles.emailArrow} />
                        </a>
                        <button
                            type="button"
                            className={styles.copy}
                            onClick={copyEmail}
                            aria-live="polite"
                        >
                            <Icon name={copied ? 'check' : 'copy'} size={15} />
                            {copied ? 'Copied' : 'Copy'}
                        </button>
                    </div>
                </div>
            </div>

            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={`${styles.info} fade-in`}>
                        <p className={styles.infoDescription}>
                            Open to senior frontend and AI-product roles, interesting freelance
                            work, or just a good conversation about React and generative UI.
                            I usually reply within a day.
                        </p>

                        <div className={styles.methods}>
                            <ContactMethod
                                icon="mail"
                                label="Email"
                                value={EMAIL}
                                href={`mailto:${EMAIL}`}
                            />
                            <ContactMethod
                                icon="location"
                                label="Location"
                                value="Liverpool, United Kingdom"
                            />
                        </div>

                        <SocialLinks className={styles.social} />
                    </div>

                    <ContactForm />
                </div>
            </div>
        </section>
    )
}

export default Contact
