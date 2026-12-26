import { useRef, useState } from 'react'
import styles from './PageViewer.module.css'

const PAGES = 50_000
const ROW = 64
const HEIGHT = 208
const OVERSCAN = 2

const format = (number) => number.toLocaleString('en-GB')

/** 50,000 rows, but only the few you can see are ever in the DOM. */
const PageViewer = () => {
    const viewportRef = useRef(null)
    const [scrollTop, setScrollTop] = useState(0)

    const first = Math.max(0, Math.floor(scrollTop / ROW) - OVERSCAN)
    const last = Math.min(PAGES, Math.ceil((scrollTop + HEIGHT) / ROW) + OVERSCAN)
    const rows = Array.from({ length: last - first }, (_, i) => first + i)
    const current = Math.min(PAGES, Math.floor(scrollTop / ROW) + 1)

    return (
        <div className={styles.viewer}>
            <div className={styles.head}>
                <span>
                    Page {format(current)} of {format(PAGES)}
                </span>
                <span className={styles.count}>{rows.length} rows in the DOM</span>
            </div>

            <div
                ref={viewportRef}
                className={styles.viewport}
                style={{ height: HEIGHT }}
                onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
                tabIndex={0}
                role="region"
                aria-label="Scrollable list of 50,000 pages"
            >
                <div style={{ height: PAGES * ROW, position: 'relative' }}>
                    {rows.map((row) => (
                        <div
                            key={row}
                            className={styles.row}
                            style={{ height: ROW, transform: `translateY(${row * ROW}px)` }}
                        >
                            <span className={styles.sheet} aria-hidden="true">
                                <i style={{ width: `${50 + ((row * 37) % 50)}%` }} />
                                <i style={{ width: `${40 + ((row * 53) % 60)}%` }} />
                                <i style={{ width: `${30 + ((row * 71) % 60)}%` }} />
                            </span>
                            Page {format(row + 1)}
                        </div>
                    ))}
                </div>
            </div>

            <label className={styles.jump}>
                <span>Jump</span>
                <input
                    type="range"
                    min="1"
                    max={PAGES}
                    value={current}
                    aria-valuetext={`Page ${format(current)}`}
                    onChange={(e) => {
                        viewportRef.current.scrollTop = (Number(e.target.value) - 1) * ROW
                    }}
                />
            </label>
        </div>
    )
}

export default PageViewer
