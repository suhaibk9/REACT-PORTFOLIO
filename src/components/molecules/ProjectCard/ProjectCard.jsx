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
    image,
    visual,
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
            className={`${styles.card} ${styles.featured} fade-in ${className}`}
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
                <span className={styles.arrow} aria-hidden="true">
                    <Icon name="arrowUpRight" size={18} />
                </span>
            </div>

            <div className={styles.body}>
                {/* The title link stretches over the whole card */}
                <h3 className={styles.title}>
                    <a href={primaryHref} target="_blank" rel="noopener noreferrer">
                        {title}
                    </a>
                </h3>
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
                        aria-label={`Code for ${title}`}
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
                            aria-label={`Live demo of ${title}`}
                        >
                            Live demo
                            <Icon name="arrowUpRight" size={16} />
                        </a>
                    )}
                </div>
            </div>

            {visual && <div className={styles.media}>{visual}</div>}
            {image && (
                <div className={styles.media}>
                    <img src={image} alt={`${title} home screen`} width="1280" height="720" loading="lazy" />
                </div>
            )}
        </article>
    )
}

export default ProjectCard
