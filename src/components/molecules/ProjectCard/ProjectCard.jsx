import Icon from '../../atoms/Icon'
import styles from './ProjectCard.module.css'

const ProjectCard = ({
    index,
    title,
    tagline,
    description,
    tech = [],
    github,
    live,
    featured = false,
    badge,
    className = '',
    ...props
}) => {
    // Spotlight that follows the cursor (no-op on touch devices)
    const handleMove = (e) => {
        if (e.pointerType !== 'mouse') return
        const rect = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
    }

    const primaryHref = live || github

    return (
        <article
            className={`${styles.card} ${featured ? styles.featured : ''} fade-in ${className}`}
            onPointerMove={handleMove}
            {...props}
        >
            <div className={styles.top}>
                <span className={styles.index}>{index}</span>
                {featured ? (
                    <span className={styles.featuredBadge}>Featured</span>
                ) : (
                    badge && <span className={styles.metaBadge}>{badge}</span>
                )}
                <a
                    href={primaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.arrow}
                    aria-label={`Open ${title}`}
                >
                    <Icon name="arrowUpRight" size={18} />
                </a>
            </div>

            <div className={styles.body}>
                <h3 className={styles.title}>{title}</h3>
                {tagline && <p className={styles.tagline}>{tagline}</p>}
                <p className={styles.description}>{description}</p>
            </div>

            <div className={styles.footer}>
                <ul className={styles.tech} aria-label="Tech used">
                    {tech.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>

                <div className={styles.links}>
                    <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                    >
                        <Icon name="github" size={16} />
                        Code
                    </a>
                    {live && (
                        <a
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${styles.link} ${styles.linkLive}`}
                        >
                            Live demo
                            <Icon name="arrowUpRight" size={16} />
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

export default ProjectCard
