import { SectionHeader, Tag } from '../../atoms'
import styles from './About.module.css'

const skillsData = [
    {
        id: 'frontend',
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
        id: 'backend',
        title: 'Backend & Databases',
        skills: ['Node.js', 'Fastify', 'REST API', 'GraphQL', 'MongoDB', 'MySQL', 'Redis'],
    },
    {
        id: 'testing',
        title: 'Testing & Cloud',
        skills: ['Jest', 'Vitest', 'Playwright', 'Azure Blob Storage'],
    },
    {
        id: 'tools',
        title: 'Tools & Architecture',
        skills: ['Git', 'GitHub Actions', 'Docker', 'Zod', 'RabbitMQ', 'Turborepo', 'Sentry'],
    },
]

const About = () => {
    return (
        <section className={styles.about} id="about">
            <div className={styles.container}>
                <SectionHeader
                    index="01"
                    label="About"
                    title="Engineering interfaces that"
                    accent="feel instant."
                />

                <div className={styles.grid}>
                    <div className={`${styles.content} fade-in`}>
                        <p className={styles.lead}>
                            I'm a Senior Frontend Developer with 4+ years shipping production web
                            apps across <em>aerospace</em> and <em>legal tech</em>.
                        </p>
                        <p>
                            At <strong>Fletchers Solicitors</strong> I'm the AI Frontend Developer and
                            own the frontend end-to-end in React and TypeScript. The big one has been{' '}
                            <strong>"Fletch"</strong>, an internal agentic AI chatbot with a custom
                            Pub/Sub cache that handles fast LLM token streams over SSE and renders JSON
                            tool calls as live React components without locking up the UI.
                        </p>
                        <p>
                            I've also built virtualised PDF viewers for <strong>50,000+ page</strong>{' '}
                            documents, drag-and-drop workflows with DNDKit, cross-tab session sync with
                            Redux Toolkit &amp; RTK Query, and fault-tolerant direct uploads to{' '}
                            <strong>Azure Blob Storage</strong>. I hold an{' '}
                            <strong>MSc in Advanced Computer Science</strong> from the University of
                            Liverpool with First Class Honours.
                        </p>
                    </div>

                    <div className={`${styles.stackCard} fade-in`}>
                        <div className={styles.stackHeader}>
                            <span className={styles.stackTitle}>Tech stack</span>
                        </div>

                        <div className={styles.groups}>
                            {skillsData.map((category, i) => (
                                <div className={styles.group} key={category.id}>
                                    <h4 className={styles.groupTitle}>
                                        <span className={styles.groupIndex}>0{i + 1}</span>
                                        {category.title}
                                    </h4>
                                    <div className={styles.skillsList}>
                                        {category.skills.map((skill) => (
                                            <Tag key={skill} variant="skill">
                                                {skill}
                                            </Tag>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
