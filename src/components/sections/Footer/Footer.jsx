import styles from './Footer.module.css'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <p className={styles.text}>
                    © {currentYear} <span>Mohd Suhaib Khan</span>. Crafted with passion and lots of ☕
                </p>
            </div>
        </footer>
    )
}

export default Footer
