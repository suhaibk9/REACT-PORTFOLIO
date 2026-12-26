import { useState } from 'react'
import { Icon } from '../../atoms'
import { SocialLinks, ContactMethod } from '../../molecules'
import { ContactForm } from '../../organisms'
import styles from './Contact.module.css'

const EMAIL = 'suhaib0900@gmail.com'

const Contact = () => {
    const [copied, setCopied] = useState(false)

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
            <div className={styles.container}>
                <div className={`${styles.hero} fade-in`}>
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
