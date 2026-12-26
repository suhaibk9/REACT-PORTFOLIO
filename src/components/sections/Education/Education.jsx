import { SectionHeader } from '../../atoms'
import styles from './Education.module.css'

const educationData = [
    {
        degree: 'MSc, Advanced Computer Science',
        school: 'University of Liverpool',
        location: 'Liverpool, UK',
        period: '2023 — 2024',
        achievement: 'First Class Honours (Distinction)',
    },
    {
        degree: 'BE, Computer Science & Engineering',
        school: 'Visvesvaraya Technological University',
        location: 'Karnataka, India',
        period: '2016 — 2020',
    },
]

const Education = () => {
    return (
        <section className={styles.education} id="education">
            <div className={styles.container}>
                <SectionHeader
                    index="04"
                    label="Education"
                    title="The"
                    accent="groundwork."
                />

                <ol className={styles.list}>
                    {educationData.map((edu) => (
                        <li className={`${styles.row} fade-in`} key={edu.school}>
                            <span className={styles.period}>{edu.period}</span>
                            <div className={styles.main}>
                                <h3 className={styles.degree}>{edu.degree}</h3>
                                <p className={styles.school}>
                                    {edu.school}
                                    <span className={styles.sep}>/</span>
                                    <span className={styles.location}>{edu.location}</span>
                                </p>
                            </div>
                            {edu.achievement && (
                                <span className={styles.achievement}>
                                    <span className={styles.star} aria-hidden="true">★</span>
                                    {edu.achievement}
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default Education
