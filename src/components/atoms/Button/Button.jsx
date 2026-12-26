import Icon from '../Icon'
import styles from './Button.module.css'

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    icon,
    trailingIcon,
    href,
    className = '',
    ...props
}) => {
    const classes = `${styles.btn} ${styles[variant]} ${styles[size]} ${className}`

    const content = (
        <>
            {icon && (
                <span className={styles.icon}>
                    {typeof icon === 'string' ? <Icon name={icon} size={18} /> : icon}
                </span>
            )}
            <span className={styles.label}>{children}</span>
            {trailingIcon && (
                <span className={styles.trailing}>
                    <Icon name={trailingIcon} size={18} />
                </span>
            )}
        </>
    )

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {content}
            </a>
        )
    }

    return (
        <button className={classes} {...props}>
            {content}
        </button>
    )
}

export default Button
