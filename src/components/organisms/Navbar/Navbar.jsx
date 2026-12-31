import { useState, useEffect } from 'react'
import { useTheme } from '../../../context/ThemeContext'
import { Icon } from '../../atoms'
import { SocialLinks } from '../../molecules'
import { RESUME_URL } from '../../../constants'
import styles from './Navbar.module.css'

const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
]

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [scrollProgress, setScrollProgress] = useState(0)
    const [activeSection, setActiveSection] = useState('')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const { isDark, toggleTheme } = useTheme()

    useEffect(() => {
        let ticking = false
        const update = () => {
            const scrollY = window.scrollY
            setIsScrolled(scrollY > 24)

            const docHeight = document.documentElement.scrollHeight - window.innerHeight
            const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0
            setScrollProgress(progress)

            const scrollPos = scrollY + window.innerHeight * 0.35
            let current = ''
            for (const link of navLinks) {
                const el = document.getElementById(link.id)
                if (el && el.offsetTop <= scrollPos) current = link.id
            }
            // Pin "contact" when the user hits the bottom of the page
            if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
                current = 'contact'
            }
            setActiveSection(current)
            ticking = false
        }
        const handleScroll = () => {
            if (!ticking) {
                ticking = true
                window.requestAnimationFrame(update)
            }
        }
        update()
        window.addEventListener('scroll', handleScroll, { passive: true })
        window.addEventListener('resize', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleScroll)
        }
    }, [])

    // Lock body scroll while the mobile menu is open
    useEffect(() => {
        const value = mobileMenuOpen ? 'hidden' : ''
        document.documentElement.style.overflow = value
        document.body.style.overflow = value
        return () => {
            document.documentElement.style.overflow = ''
            document.body.style.overflow = ''
        }
    }, [mobileMenuOpen])

    // Close on Escape / when resizing up to desktop
    useEffect(() => {
        if (!mobileMenuOpen) return
        const onKey = (e) => e.key === 'Escape' && setMobileMenuOpen(false)
        const mq = window.matchMedia('(min-width: 901px)')
        const onMq = (e) => e.matches && setMobileMenuOpen(false)
        window.addEventListener('keydown', onKey)
        mq.addEventListener('change', onMq)
        return () => {
            window.removeEventListener('keydown', onKey)
            mq.removeEventListener('change', onMq)
        }
    }, [mobileMenuOpen])

    const scrollToSection = (e, sectionId) => {
        e.preventDefault()
        setMobileMenuOpen(false)
        const target = sectionId === '#top' ? null : document.querySelector(sectionId)
        // Wait a frame so the body scroll lock is released first
        requestAnimationFrame(() => {
            if (target) target.scrollIntoView()
            else window.scrollTo({ top: 0 })
        })
    }

    return (
        <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${mobileMenuOpen ? styles.menuOpen : ''}`}>
            <div className={styles.bar}>
                <span
                    className={styles.scrollProgress}
                    style={{ transform: `scaleX(${scrollProgress / 100})` }}
                    aria-hidden="true"
                />

                <a href="#top" className={styles.logo} onClick={(e) => scrollToSection(e, '#top')} aria-label="Back to top">
                    <svg className={styles.logoMark} viewBox="0 0 100 100" aria-hidden="true">
                        <circle cx="50" cy="50" r="50" />
                        <path d="M42.57 75.79Q36.16 75.79 31.57 73.64Q26.98 71.47 24.43 67.59Q21.85 63.68 21.5 58.41L32.14 57.92Q32.55 60.86 33.85 62.89Q35.13 64.96 37.3 65.99Q39.5 67.02 42.7 67.02Q45.34 67.02 47.18 66.39Q49.03 65.77 50.01 64.49Q50.98 63.22 50.98 61.34Q50.98 59.61 50.14 58.3Q49.3 57.03 46.94 55.94Q44.58 54.85 39.99 53.82Q33.66 52.36 29.81 50.56Q25.95 48.75 24.21 46Q22.47 43.26 22.47 39.08Q22.47 34.63 24.67 31.31Q26.85 27.97 31.03 26.1Q35.18 24.2 40.96 24.2Q47.07 24.2 51.31 26.37Q55.57 28.52 57.96 32.26Q60.35 36.04 60.84 40.9L50.28 41.44Q50.06 38.89 48.89 36.96Q47.7 35.06 45.69 34Q43.68 32.97 40.83 32.97Q37.22 32.97 35.15 34.57Q33.12 36.17 33.12 38.75Q33.12 40.55 34.04 41.77Q34.99 42.99 37.16 43.89Q39.36 44.78 43.41 45.62Q50.28 47.01 54.27 49.13Q58.26 51.24 59.94 54.18Q61.6 57.08 61.6 60.86Q61.6 65.44 59.27 68.81Q56.96 72.18 52.67 73.97Q48.4 75.79 42.57 75.79ZM66.6 62.78H78.5V74.68H66.6Z" />
                    </svg>
                    <span className={styles.logoText}>Suhaib Khan</span>
                </a>

                <nav aria-label="Primary">
                    <ul className={styles.links}>
                        {navLinks.slice(0, 4).map((link) => (
                            <li key={link.id}>
                                <a
                                    href={`#${link.id}`}
                                    onClick={(e) => scrollToSection(e, `#${link.id}`)}
                                    className={activeSection === link.id ? styles.activeLink : ''}
                                    aria-current={activeSection === link.id ? 'true' : undefined}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className={styles.actions}>
                    <button
                        className={styles.iconBtn}
                        onClick={toggleTheme}
                        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                    >
                        <Icon name={isDark ? 'sun' : 'moon'} size={17} />
                    </button>

                    <a
                        href={RESUME_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.resume}
                    >
                        Resume
                        <Icon name="arrowUpRight" size={14} />
                    </a>

                    <a
                        href="#contact"
                        onClick={(e) => scrollToSection(e, '#contact')}
                        className={styles.cta}
                    >
                        Let's talk
                    </a>

                    <button
                        className={`${styles.menuBtn} ${mobileMenuOpen ? styles.open : ''}`}
                        onClick={() => setMobileMenuOpen((v) => !v)}
                        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        <span />
                        <span />
                    </button>
                </div>
            </div>

            {/* Mobile full-screen menu */}
            <div
                id="mobile-menu"
                className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.mobileMenuOpen : ''}`}
                aria-hidden={!mobileMenuOpen}
                inert={!mobileMenuOpen}
            >
                <ul className={styles.mobileLinks}>
                    {navLinks.map((link, i) => (
                        <li key={link.id} style={{ '--i': i }}>
                            <a
                                href={`#${link.id}`}
                                onClick={(e) => scrollToSection(e, `#${link.id}`)}
                                className={activeSection === link.id ? styles.mobileActive : ''}
                            >
                                <span className={styles.mobileIndex}>0{i + 1}</span>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className={styles.mobileFooter}>
                    <a
                        href={RESUME_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.mobileResume}
                    >
                        <Icon name="document" size={18} />
                        View Resume
                        <Icon name="arrowUpRight" size={16} />
                    </a>
                    <SocialLinks />
                </div>
            </div>
        </header>
    )
}

export default Navbar
