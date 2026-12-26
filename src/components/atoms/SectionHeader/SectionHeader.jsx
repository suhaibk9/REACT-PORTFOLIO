import styles from './SectionHeader.module.css'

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
                {title}
                {accent && (
                    <>
                        {' '}
                        <span className="serif">{accent}</span>
                    </>
                )}
            </h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
    )
}

export default SectionHeader
