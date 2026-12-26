import { useCallback, useEffect, useRef, useState } from 'react'
import { Button, Icon } from '../../atoms'
import { PageViewer } from '../../molecules'
import { EMAIL, RESUME_URL } from '../../../constants'
import { PROJECTS } from '../../../constants/projects'
import { MOTION_OK } from '../../../hooks/useScrollFrame'
import { ANSWERS } from './answers'
import styles from './AskConsole.module.css'

const TOKEN_MS = 26
const HOLD = 14 // ticks the finished tool call stays readable

// Splits into word-sized pieces, roughly how a model streams them.
const tokenise = (text) => text.match(/\s*\S{1,7}/g) || []

const RoleCard = ({ company, since, stack }) => (
    <dl className={styles.role}>
        <div>
            <dt>Company</dt>
            <dd>{company}</dd>
        </div>
        <div>
            <dt>Since</dt>
            <dd>{since}</dd>
        </div>
        <div>
            <dt>Built with</dt>
            <dd>{stack.join(', ')}</dd>
        </div>
    </dl>
)

const ProjectPreview = ({ name }) => {
    const project = PROJECTS.find(({ title }) => title === name)
    return (
        <a className={styles.project} href={project.live} target="_blank" rel="noopener noreferrer">
            <img src={project.image} alt="" width="1280" height="720" />
            <span>
                Open {project.title}
                <Icon name="arrowUpRight" size={18} />
            </span>
        </a>
    )
}

const ContactActions = () => (
    <div className={styles.contact}>
        <Button variant="primary" icon="mail" href={`mailto:${EMAIL}`}>
            Email me
        </Button>
        <Button
            variant="secondary"
            trailingIcon="arrowUpRight"
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
        >
            Resume
        </Button>
    </div>
)

const TOOLS = {
    show_role: RoleCard,
    open_document: PageViewer,
    show_project: ProjectPreview,
    show_contact: ContactActions,
}

const AskConsole = () => {
    const rootRef = useRef(null)
    const timer = useRef(0)
    const asked = useRef(false)
    const [answer, setAnswer] = useState(null)
    const [step, setStep] = useState(0)

    const textTokens = answer ? tokenise(answer.text) : []
    const callTokens = answer ? tokenise(JSON.stringify(answer.call, null, 2)) : []
    const total = textTokens.length + callTokens.length
    const done = Boolean(answer) && step >= total

    const ask = useCallback((next) => {
        asked.current = true
        clearInterval(timer.current)
        const length =
            tokenise(next.text).length + tokenise(JSON.stringify(next.call, null, 2)).length
        setAnswer(next)

        if (!window.matchMedia(MOTION_OK).matches) {
            setStep(length + HOLD)
            return
        }
        setStep(0)
        let count = 0
        timer.current = setInterval(() => {
            count += 1
            setStep(count)
            if (count >= length + HOLD) clearInterval(timer.current)
        }, TOKEN_MS)
    }, [])

    // Answer the first question when the console scrolls into view, unless
    // the visitor has already picked one.
    useEffect(() => {
        const seen = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                seen.disconnect()
                if (!asked.current) ask(ANSWERS[0])
            },
            { threshold: 0.4 }
        )
        seen.observe(rootRef.current)
        return () => {
            seen.disconnect()
            clearInterval(timer.current)
        }
    }, [ask])

    const Tool = answer ? TOOLS[answer.call.tool] : null
    const showTool = step >= total + HOLD && Boolean(answer)
    const callText = callTokens.slice(0, Math.max(0, step - textTokens.length)).join('')

    return (
        <section className={styles.console} ref={rootRef} aria-label="Ask about my work">
            <header className={styles.head}>
                <span className={styles.title}>Ask about my work</span>
            </header>

            <div className={styles.output}>
                {answer && (
                    <>
                        <p className={styles.question}>{answer.question}</p>
                        <p className={styles.text} aria-hidden={!done}>
                            {textTokens.slice(0, step).join('')}
                            {!done && <span className={styles.caret} />}
                        </p>
                        {!showTool && callText && (
                            <pre className={styles.call} aria-hidden="true">
                                {callText}
                            </pre>
                        )}
                        {showTool && (
                            <div className={styles.tool} key={answer.id}>
                                <Tool {...answer.call.props} />
                            </div>
                        )}
                    </>
                )}
            </div>
            <p className={styles.srOnly} role="status">
                {done ? answer.text : ''}
            </p>

            <div className={styles.prompts}>
                {ANSWERS.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        className={styles.prompt}
                        aria-pressed={answer?.id === item.id}
                        onClick={() => ask(item)}
                    >
                        {item.question}
                    </button>
                ))}
            </div>
        </section>
    )
}

export default AskConsole
