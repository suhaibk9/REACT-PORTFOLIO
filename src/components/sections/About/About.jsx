import { SectionHeader, Tag } from '../../atoms'
import styles from './About.module.css'

const skillsData = [
    {
        icon: '⚡',
        title: 'Frontend & State',
        skills: [
            'React.js',
            'TypeScript',
            'JavaScript',
            'React Hooks',
            'Redux Toolkit',
            'RTK Query',
            'Redux',
            'Tailwind CSS',
            'Material UI',
            'HTML5',
            'CSS3',
        ],
    },
    {
        icon: '⚙️',
        title: 'Backend & Databases',
        skills: ['Node.js', 'Fastify', 'REST API', 'GraphQL', 'MongoDB', 'MySQL', 'Redis'],
    },
    {
        icon: '🧪',
        title: 'Testing & Cloud',
        skills: ['Jest', 'Vitest', 'Playwright', 'Azure Blob Storage'],
    },
    {
        icon: '🛠️',
        title: 'Tools & Architecture',
        skills: ['Git', 'GitHub Actions', 'Docker', 'Zod', 'RabbitMQ', 'Turborepo', 'Sentry'],
    },
]

const About = () => {
    return (
        <section className={styles.about} id="about">
            <div className={styles.container}>
                <SectionHeader
                    badge="✨ About Me"
                    title="Building Fast, Reliable Web & AI Products"
                    subtitle="Frontend engineer focused on React, TypeScript, and interfaces that stay smooth at scale."
                />

                <div className={styles.grid}>
                    <div className={`${styles.content} fade-in`}>
                        <p>
                            I'm a <strong>Senior Frontend Developer</strong> with over 4 years of
                            experience shipping production web apps across aerospace systems and legal
                            tech. I also hold an{' '}
                            <strong>MSc in Advanced Computer Science from the University of Liverpool</strong>,
                            graduating with <strong>First Class Honours (Distinction)</strong>.
                        </p>
                        <p>
                            At <strong>Fletchers Solicitors</strong>, I work as an{' '}
                            <strong>AI Frontend Developer</strong> and own the frontend side from
                            scratch in React and TypeScript. A big part of that has been building{' '}
                            <strong>"Fletch"</strong>, an internal agentic AI chatbot with a custom
                            Pub/Sub cache that handles fast LLM token streams over SSE and renders JSON
                            tool calls as live React components without locking up the UI.
                        </p>
                        <p>
                            I've also built virtualised PDF viewers for <strong>50,000+ page</strong>{' '}
                            documents, drag-and-drop workflows with DNDKit, cross-tab session sync using
                            Redux Toolkit and RTK Query, and fault-tolerant direct uploads to{' '}
                            <strong>Azure Blob Storage</strong>.
                        </p>
                    </div>

                    <div className={`${styles.skills} fade-in`}>
                        {skillsData.map((category, index) => (
                            <div className={styles.category} key={index}>
                                <h4 className={styles.categoryTitle}>
                                    <span>{category.icon}</span> {category.title}
                                </h4>
                                <div className={styles.skillsList}>
                                    {category.skills.map((skill, skillIndex) => (
                                        <Tag key={skillIndex} variant="skill">{skill}</Tag>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
