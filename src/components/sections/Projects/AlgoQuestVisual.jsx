import styles from './AlgoQuestVisual.module.css'

/** The project has no interface to screenshot, so this draws its services. */
const AlgoQuestVisual = () => (
    <div
        className={styles.visual}
        role="img"
        aria-label="Submissions go from the Submission service through a Redis queue to the Evaluation service, which runs them in Docker. The Socket service sends results back. The Problem Admin service manages the problems."
    >
        <div className={styles.node}>
            <strong>Submission</strong>Fastify
        </div>
        <div className={styles.queue}>
            <i /><i /><i /><i />
            <span>Redis queue</span>
        </div>
        <div className={styles.node}>
            <strong>Evaluation</strong>Docker
        </div>
        <div className={styles.node}>
            <strong>Socket</strong>Live results
        </div>
        <div className={styles.gap} />
        <div className={styles.node}>
            <strong>Problem Admin</strong>MongoDB
        </div>
    </div>
)

export default AlgoQuestVisual
