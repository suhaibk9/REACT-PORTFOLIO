import Icon from '../../atoms/Icon'
import styles from './ContactMethod.module.css'

const ContactMethod = ({
    icon,
    label,
    value,
    href,
    className = '',
    ...props
}) => {
    const Component = href ? 'a' : 'div'
    const isExternal = href?.startsWith('http')
    const linkProps = href
        ? { href, target: isExternal ? '_blank' : undefined, rel: isExternal ? 'noopener noreferrer' : undefined }
        : {}

    return (
        <Component className={`${styles.method} ${href ? styles.linked : ''} ${className}`} {...linkProps} {...props}>
            <span className={styles.icon}>
                <Icon name={icon} size={18} />
            </span>
            <span className={styles.details}>
                <span className={styles.label}>{label}</span>
                <span className={styles.value}>{value}</span>
            </span>
            {href && (
                <span className={styles.arrow} aria-hidden="true">
                    <Icon name="arrowUpRight" size={16} />
                </span>
            )}
        </Component>
    )
}

export default ContactMethod
