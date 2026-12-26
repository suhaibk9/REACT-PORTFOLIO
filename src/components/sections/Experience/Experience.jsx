import { SectionHeader } from '../../atoms'
import { ExperienceCard } from '../../molecules'
import styles from './Experience.module.css'

const experiences = [
    {
        company: 'Fletchers Solicitors',
        location: 'Manchester, UK · Legal tech',
        current: true,
        positions: [
            {
                role: 'AI Frontend Developer',
                date: 'June 2025 – Present',
                highlights: [
                    {
                        title: 'Sole Frontend Ownership',
                        detail: 'Built the entire frontend application from scratch in React and TypeScript, taking full ownership from early design through to production delivery.'
                    },
                    {
                        title: 'Fletch AI & Generative UI',
                        detail: 'Built "Fletch", an internal agentic AI chatbot. Created a custom Pub/Sub cache to process fast LLM token streams over SSE and render JSON tool calls as interactive React components without freezing the UI.'
                    },
                    {
                        title: 'High-Performance PDF Engine',
                        detail: 'Built virtualised PDF viewers capable of rendering documents with over 50,000 pages while keeping memory usage low using React PDF and windowing.'
                    },
                    {
                        title: 'Advanced Interactions',
                        detail: 'Added drag-and-drop document workflows using DNDKit to make managing large legal document sets easier.'
                    },
                    {
                        title: 'Performance Optimisation & Filtering',
                        detail: 'Wrote fast client-side filtering logic for large document datasets, cutting latency and avoiding UI slowdowns.'
                    },
                    {
                        title: 'State Management & Cross-Tab Sync',
                        detail: 'Set up scalable global state with Redux Toolkit and RTK Query, along with cross-tab messaging to keep user sessions in sync.'
                    },
                    {
                        title: 'Azure Cloud Integration',
                        detail: 'Built reliable file upload flows straight to Azure Blob Storage with live progress tracking and recovery for large files.'
                    }
                ],
                tags: ['React', 'TypeScript', 'Generative UI / SSE', 'React PDF', 'DNDKit', 'Redux Toolkit', 'RTK Query', 'Azure Blob Storage', 'Sentry']
            }
        ]
    },
    {
        company: 'Collins Aerospace',
        location: 'Bengaluru, India · Aerospace',
        positions: [
            {
                role: 'Associate Software Developer',
                date: 'Nov 2021 – May 2023',
                highlights: [
                    {
                        title: 'Suppliers Portal Development',
                        detail: 'Engineered a comprehensive Suppliers Portal using React.js and AG Grid with infinite scroll to efficiently handle large invoice and order datasets.'
                    },
                    {
                        title: 'Executive Metrics Dashboard',
                        detail: 'Designed and developed executive-level dashboards using React.js and Chart.js to visualise key business metrics and support strategic decision-making.'
                    },
                    {
                        title: 'Interactive Map Interface',
                        detail: 'Built an interactive map interface using React, MapJS, and Material UI to monitor active and inactive stations in real time, reducing service downtime.'
                    },
                    {
                        title: 'Customer Order Management Application',
                        detail: 'Streamlined order processing workflows using React, TypeScript, and Formik, improving accuracy and processing speed.'
                    },
                    {
                        title: 'State Management & Mentorship',
                        detail: 'Worked extensively with Redux for complex data flows, mentored new trainees and interns on JavaScript, React.js, and frontend best practices, and collaborated with cross-functional teams.'
                    }
                ],
                tags: ['React.js', 'TypeScript', 'AG Grid', 'Chart.js', 'MapJS', 'Material UI', 'Redux', 'Formik']
            },
            {
                role: 'Graduate Engineer',
                date: 'Sep 2020 – Nov 2021',
                highlights: [
                    {
                        title: 'Internal Applications Development',
                        detail: 'Contributed to frontend development across multiple internal enterprise applications using JavaScript, React.js, HTML5, and CSS3.'
                    },
                    {
                        title: 'Frontend Architecture & UI Patterns',
                        detail: 'Strengthened understanding of frontend architecture, component design, and reusable UI patterns in a large enterprise environment.'
                    },
                    {
                        title: 'Feature Delivery & Collaboration',
                        detail: 'Supported feature development, bug fixes, and UI improvements under guidance from senior engineers.'
                    }
                ],
                tags: ['JavaScript', 'React.js', 'HTML5', 'CSS3']
            },
            {
                role: 'Intern',
                date: 'Dec 2019 – Sep 2020',
                highlights: [
                    {
                        title: 'Comprehensive Training',
                        detail: 'Completed comprehensive hands-on training in HTML5, CSS3, JavaScript, and React.js, building a strong frontend foundation.'
                    },
                    {
                        title: 'Smart Interviewer Project',
                        detail: 'Solely designed, implemented, and delivered the entire frontend for the Smart Interviewer project from scratch, optimising interview scheduling efficiency.'
                    }
                ],
                tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js']
            }
        ]
    }
]

const Experience = () => {
    return (
        <section className={styles.experience} id="experience">
            <div className={styles.container}>
                <SectionHeader
                    index="02"
                    label="Experience"
                    title="Where I've been"
                    accent="shipping."
                    subtitle="From enterprise aerospace dashboards to agentic AI interfaces in legal tech."
                />

                <div className={styles.list}>
                    {experiences.map((exp, index) => (
                        <ExperienceCard key={index} index={`0${index + 1}`} {...exp} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
