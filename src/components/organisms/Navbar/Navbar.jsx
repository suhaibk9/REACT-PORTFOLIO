import { useState, useEffect } from 'react'
import { useTheme } from '../../../context/ThemeContext'
import { Icon } from '../../atoms'
import { RESUME_URL } from '../../../constants'
import styles from './Navbar.module.css'

const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
]

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [scrollProgress, setScrollProgress] = useState(0)
    const [activeSection, setActiveSection] = useState('')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const { isDark, toggleTheme } = useTheme()

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY
            setIsScrolled(scrollY > 50)

            const docHeight = document.documentElement.scrollHeight - window.innerHeight
            const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0
            setScrollProgress(progress)

            const scrollPos = scrollY + 140
            let current = ''
            for (const link of navLinks) {
                const el = document.getElementById(link.id)
                if (el && el.offsetTop <= scrollPos) {
                    current = link.id
                }
            }
            setActiveSection(current)
        }
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        // Cleanup on unmount
        return () => {
            document.body.style.overflow = ''
        }
    }, [mobileMenuOpen])

    const scrollToSection = (e, sectionId) => {
        e.preventDefault()
        const section = document.querySelector(sectionId)
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' })
            setMobileMenuOpen(false)
        }
    }

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <div
                className={styles.scrollProgress}
                style={{ width: `${scrollProgress}%` }}
                aria-hidden="true"
            />
            <div className={styles.container}>
                <a href="#" className={styles.logo}>SK</a>

                <ul className={`${styles.links} ${mobileMenuOpen ? styles.active : ''}`}>
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                onClick={(e) => scrollToSection(e, `#${link.id}`)}
                                className={activeSection === link.id ? styles.activeLink : ''}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}

                    <li>
                        <a
                            href={RESUME_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.resume}
                        >
                            <Icon name="document" size={16} />
                            Resume
                        </a>
                    </li>

                    <li>
                        <button
                            className={styles.themeToggle}
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                        >
                            <Icon name={isDark ? 'sun' : 'moon'} size={18} />
                        </button>
                    </li>

                    <li>
                        <a
                            href="#contact"
                            onClick={(e) => scrollToSection(e, '#contact')}
                            className={styles.cta}
                        >
                            Get in Touch
                        </a>
                    </li>
                </ul>

                <button
                    className={`${styles.mobileBtn} ${mobileMenuOpen ? styles.open : ''}`}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar
