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
            if (target) target.scrollIntoView({ behavior: 'smooth' })
            else window.scrollTo({ top: 0, behavior: 'smooth' })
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
                    <span className={styles.logoMark}>SK</span>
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
