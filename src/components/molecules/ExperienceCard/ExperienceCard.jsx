import Tag from '../../atoms/Tag'
import styles from './ExperienceCard.module.css'

const ExperienceCard = ({
    company,
    location,
    current = false,
    index,
    positions = [],
    className = '',
    ...props
}) => {
    const totalDuration = positions.length > 1
        ? `${positions[positions.length - 1].date.split(' – ')[0]} – ${positions[0].date.split(' – ')[1]}`
        : positions[0]?.date

    return (
        <article className={`${styles.card} fade-in ${className}`} {...props}>
            <header className={styles.side}>
                <div className={styles.sideInner}>
                    {index && <span className={styles.index}>{index}</span>}
                    <h3 className={styles.companyName}>{company}</h3>
                    <p className={styles.meta}>{location}</p>
                    <p className={styles.duration}>
                        {current && <span className={styles.liveDot} aria-hidden="true" />}
                        {totalDuration}
                    </p>
                </div>
            </header>

            <div className={styles.timeline}>
                {positions.map((position, pIndex) => (
                    <div className={styles.position} key={pIndex}>
                        <div className={styles.positionHeader}>
                            <h4 className={styles.role}>{position.role}</h4>
                            <span className={styles.date}>{position.date}</span>
                        </div>

                        {position.highlights?.length ? (
                            <ul className={styles.highlights}>
                                {position.highlights.map((item, hIndex) => (
                                    <li key={hIndex} className={styles.highlight}>
                                        <span className={styles.highlightTitle}>{item.title}</span>
                                        <span className={styles.highlightDetail}>{item.detail}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className={styles.description}>{position.description}</p>
                        )}

                        {position.tags?.length > 0 && (
                            <div className={styles.tags}>
                                {position.tags.map((tag, tagIndex) => (
                                    <Tag key={tagIndex} variant="position">{tag}</Tag>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </article>
    )
}

export default ExperienceCard
