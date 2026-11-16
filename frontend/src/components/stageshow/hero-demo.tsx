import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Upload } from 'lucide-react'
import { Bar, Collapse, Count, Meter, Spinner, Stage, States, Window, type Act, type Layout, type Point } from './kit'
import { useTheme } from '@/lib/theme'
import './hero-demo.css'

// MarkForge's story, told with a cursor: a PDF sits beside the app window.
// The user drags it onto the dropzone; the bar fills while the size counts
// up, then the file distills and a structured reader opens. The cursor
// clicks a section in the contents and the body follows it. Then it loops.

type Ghost = { on: boolean; dropped: boolean; off: Point; at: Point }
type Phase = 'idle' | 'upload' | 'distill' | 'ready'
type S = { phase: Phase; mb: number; section: number; ghost: Ghost }

const FILE = 'attention.pdf'
const MB = 4.2
const ACCENT = '#007aff'

const SECTIONS = ['Abstract', 'Background', 'Method', 'Results', 'Conclusion']
const CLICKED = 3

const initial: S = { phase: 'idle', mb: 0, section: 0, ghost: { on: false, dropped: false, off: { x: 0, y: 0 }, at: { x: 0, y: 0 } } }
const poster: S = { phase: 'ready', mb: MB, section: CLICKED, ghost: initial.ghost }

// Past distills: real names, filler metadata
const PAST = [
  { name: 'survey-2024.pdf', mb: '2.1' },
  { name: 'lecture-07.pdf', mb: '1.4' },
  { name: 'review-draft.pdf', mb: '0.9' },
  { name: 'slides-week3.pdf', mb: '3.2' },
]

type Geo = { win: { x: number; y: number; w: number; h: number }; desk: { x: number; y: number } }
const GEO: Record<Layout, Geo> = {
  wide: { win: { x: 208, y: 36, w: 648, h: 440 }, desk: { x: 52, y: 150 } },
  compact: { win: { x: 20, y: 128, w: 368, h: 340 }, desk: { x: 148, y: 16 } },
}

async function script(a: Act<S>) {
  await a.wait(600)

  // 1. Pick the PDF up off the desktop
  a.mark('grab')
  const icon = a.rect('desk-icon')
  const file = a.rect('desk-file')
  const grab = { x: icon.x + icon.width / 2, y: icon.y + icon.height * 0.55 }
  await a.move(grab)
  await a.wait(240)
  const off = { x: grab.x - file.x, y: grab.y - file.y }

  // 2. Carry it into the dropzone; the zone lights up under it
  a.mark('drag')
  const zone = a.rect('drop')
  await a.drag({ x: zone.x + zone.width * 0.5, y: zone.y + zone.height * 0.5 }, (at) => {
    a.put({ ghost: { on: true, dropped: false, off, at } })
  }, { duration: 1200, cursor: 'preserve' })

  // 3. Drop: the bar fills while the size counts up
  a.mark('drop')
  await a.set((s) => ({ phase: 'upload', ghost: { ...s.ghost, dropped: true } }))
  await a.wait(400)
  for (const [mb, ms] of [[1.2, 550], [2.6, 550], [3.6, 550], [MB, 500]] as const) {
    await a.set({ mb })
    await a.wait(ms)
  }

  // 4. Distill: a short busy state, then the reader opens
  await a.set({ phase: 'distill' })
  await a.wait(1700)
  a.mark('ready')
  await a.set({ phase: 'ready' })
  await a.wait(900)

  // 5. Click a section in the contents; the body follows
  a.mark('toc')
  await a.click(`toc-${CLICKED}`)
  await a.set({ section: CLICKED })
  await a.wait(2600)

  // Reset for the next loop
  await a.snap({ phase: 'idle', mb: 0, section: 0, ghost: initial.ghost })
  await a.wait(400)
}

export function HeroDemo() {
  const { resolved } = useTheme()
  return (
    <Stage<S>
      width={880}
      height={440}
      compact={{ below: 620, width: 408, height: 448 }}
      initial={initial}
      poster={poster}
      script={script}
      theme={resolved}
      accent={ACCENT}
      cursor={{ at: { at: 'drop', x: 0.5, y: 0.5 } }}
      tokens={{ '--ss-radius-sm': '3px', '--ss-radius-md': '4px', '--ss-radius-lg': '6px', '--ss-radius-window': '10px' }}
      className="mfd"
    >
      {(s, _rect, layout) => {
        const g = GEO[layout]
        const lifted = s.ghost.on && !s.ghost.dropped
        return (
          <>
            <div className="mfd-desk" data-target="desk-file" data-lifted={lifted || undefined} style={{ left: g.desk.x, top: g.desk.y }}>
              <span data-target="desk-icon">
                <PdfIcon />
              </span>
              <span className="mfd-desk__name">{FILE}</span>
            </div>

            <Window
              className="mfd-window"
              style={{ left: g.win.x, top: g.win.y, width: g.win.w, height: g.win.h }}
              url="markforge.app"
              body={{ className: 'mfd-body', 'data-crop': true }}
            >
              <div className="mfd-app">
                {s.phase === 'ready' ? (
                  <Reader section={s.section} compact={layout === 'compact'} />
                ) : (
                  <>
                    <Collapse open={s.phase === 'idle'}>
                      <div className="mfd-zone" data-target="drop" data-drop>
                        <Upload size={18} strokeWidth={1.5} />
                        <span className="mfd-zone__title">Drop a PDF to distill</span>
                        <span className="mfd-zone__meta">PDF · up to 20 MB</span>
                      </div>
                    </Collapse>
                    <Collapse open={s.phase !== 'idle'}>
                      <UploadRow phase={s.phase} mb={s.mb} />
                    </Collapse>
                  </>
                )}
                <RecentList n={layout === 'compact' ? 2 : 4} />
              </div>
            </Window>

            <DragImage ghost={s.ghost}>
              <PdfIcon />
              <span className="mfd-drag__name">{FILE}</span>
            </DragImage>
          </>
        )
      }}
    </Stage>
  )
}

function UploadRow({ phase, mb }: { phase: Phase; mb: number }) {
  return (
    <div className="mfd-row" data-busy={phase !== 'upload' || undefined}>
      <span className="mfd-row__name">
        <PdfIcon small />
        <span>{FILE}</span>
      </span>
      <States
        value={phase === 'upload' ? 'up' : 'distill'}
        align="start"
        states={{
          up: <Meter className="mfd-track" value={mb / MB} />,
          distill: (
            <span className="mfd-distilling">
              <Spinner /> Distilling…
            </span>
          ),
        }}
      />
      <span className="mfd-row__size">
        <Count value={mb} duration={500} format={(n) => n.toFixed(1)} /> MB
      </span>
    </div>
  )
}

function RecentList({ n }: { n: number }) {
  return (
    <div className="mfd-recent">
      <span className="mfd-recent__head">Recent distills</span>
      {PAST.slice(0, n).map((f) => (
        <div key={f.name} className="mfd-recent__row">
          <span className="mfd-recent__name">
            <PdfIcon small />
            {f.name}
          </span>
          <span className="mfd-recent__meta">
            <Bar w={54} h={7} tone={2} />
            <span className="mfd-recent__size">{f.mb} MB</span>
          </span>
        </div>
      ))}
    </div>
  )
}

function Reader({ section, compact }: { section: number; compact: boolean }) {
  const title = SECTIONS[section]
  return (
    <div className="mfd-reader" data-compact={compact || undefined}>
      <div className="mfd-toc">
        <span className="mfd-toc__head">Contents</span>
        {SECTIONS.map((t, i) => (
          <span key={t} className="mfd-toc__row" data-target={`toc-${i}`} data-active={i === section || undefined}>
            {i + 1}. {t}
          </span>
        ))}
        <span className="mfd-ready">
          <span className="mfd-badge">● Ready</span>
        </span>
      </div>
      <div className="mfd-page">
        <div className="mfd-page__title">
          {section + 1} — {title}, distilled
        </div>
        <Bar w="92%" h={7} tone={3} />
        <Bar w="100%" h={7} tone={2} />
        <Bar w="96%" h={7} tone={2} />
        <Bar w="60%" h={7} tone={2} />
        <div className="mfd-callout">
          <span className="mfd-callout__label">Key idea →</span> attention replaces recurrence
        </div>
        <Bar w="88%" h={7} tone={2} />
        <Bar w="94%" h={7} tone={2} />
        <Bar w="46%" h={7} tone={2} />
        <Bar w="98%" h={7} tone={2} />
        <Bar w="90%" h={7} tone={2} />
        <Bar w="72%" h={7} tone={2} />
        <div className="mfd-callout mfd-callout--plain">
          <span className="mfd-callout__label">Definition →</span> softmax(QKᵀ/√dₖ)V
        </div>
        <Bar w="84%" h={7} tone={2} />
        <Bar w="52%" h={7} tone={2} />
      </div>
    </div>
  )
}

/** A page with a folded corner and a red PDF band. */
function PdfIcon({ small }: { small?: boolean }) {
  return (
    <span className="mfd-pdf" data-small={small || undefined}>
      <span className="mfd-pdf__band">{small ? null : 'PDF'}</span>
    </span>
  )
}

/** The drag image follows the cursor on the drag's frame callback, and
 *  lights whatever [data-drop] it is over. */
function DragImage({ ghost, children }: { ghost: Ghost; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const over = useRef<HTMLElement | null>(null)
  const following = ghost.on && !ghost.dropped
  const { x: ox, y: oy } = ghost.off
  const { x, y } = ghost.at
  useLayoutEffect(() => {
    const root = ref.current?.closest<HTMLElement>('.ss-stage')
    let next: HTMLElement | null = null
    if (following && root) {
      const box = root.getBoundingClientRect()
      const scale = box.width / root.offsetWidth || 1
      const hit = document.elementFromPoint(box.left + x * scale, box.top + y * scale)?.closest<HTMLElement>('[data-drop]') ?? null
      if (hit && root.contains(hit)) next = hit
    }
    if (next !== over.current) {
      over.current?.removeAttribute('data-over')
      next?.setAttribute('data-over', '')
      over.current = next
    }
  }, [following, x, y])
  useLayoutEffect(() => () => over.current?.removeAttribute('data-over'), [])
  return (
    <div ref={ref} className="mfd-drag" data-show={following || undefined} data-dropped={ghost.dropped || undefined} style={{ transform: `translate(${x - ox}px, ${y - oy}px)` }} aria-hidden>
      <div className="mfd-drag__inner" style={{ transformOrigin: `${ox}px ${oy}px` }}>
        {children}
      </div>
    </div>
  )
}
