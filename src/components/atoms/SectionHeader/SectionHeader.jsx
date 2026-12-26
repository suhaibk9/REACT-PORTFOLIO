import { Fragment } from 'react'
import styles from './SectionHeader.module.css'

// Each word rises out of its own mask, one after the other.
const Words = ({ text, offset = 0 }) =>
    text.split(' ').map((word, i) => (
        <Fragment key={i}>
            {i > 0 && ' '}
            <span className={styles.word}>
                <span style={{ '--i': offset + i }}>{word}</span>
            </span>
        </Fragment>
    ))

/**
 * Editorial section header:
 *   01 — ABOUT ─────────────
 *   Big title with optional serif accent
 */
const SectionHeader = ({
    index,
    label,
    title,
    accent,
    subtitle,
    className = '',
    ...props
}) => {
    return (
        <div className={`${styles.sectionHeader} fade-in ${className}`} {...props}>
            <div className={styles.eyebrow}>
                {index && <span className={styles.index}>{index}</span>}
                {label && <span className={styles.label}>{label}</span>}
                <span className={styles.rule} aria-hidden="true" />
            </div>
            <h2 className={styles.title}>
                <Words text={title} />
                {accent && (
                    <>
                        {' '}
                        <span className="serif">
                            <Words text={accent} offset={title.split(' ').length} />
                        </span>
                    </>
                )}
            </h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
    )
}

export default SectionHeader
