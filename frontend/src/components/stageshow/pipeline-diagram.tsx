import { Connector, Stage, type Act, type Layout, type Rect } from './kit'
import { useTheme } from '@/lib/theme'
import './pipeline-diagram.css'

// Why it works: the pipeline as a picture. Nodes in, lines draw between
// them with their labels, once, as the section scrolls in.

type S = { on: boolean }
const initial: S = { on: false }
const poster: S = { on: true }

async function script(a: Act<S>) {
  await a.wait(500)
  await a.set({ on: true })
}

const NODES = [
  { id: 'n-pdf', t: 'PDF', sub: 'your file' },
  { id: 'n-md', t: 'Markdown', sub: 'clean text' },
  { id: 'n-doc', t: 'Your doc', sub: 'structured' },
]

function seg(from: Rect | null, to: Rect | null, col: boolean) {
  if (!from || !to) return null
  return col
    ? { from: { x: from.x + from.width / 2, y: from.y + from.height }, to: { x: to.x + to.width / 2, y: to.y } }
    : { from: { x: from.x + from.width, y: from.y + from.height / 2 }, to: { x: to.x, y: to.y + to.height / 2 } }
}

export function PipelineDiagram() {
  const { resolved } = useTheme()
  return (
    <Stage<S>
      width={780}
      height={200}
      compact={{ below: 560, width: 340, height: 400 }}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      theme={resolved}
      accent="#007aff"
      tokens={{ '--ss-radius-sm': '3px', '--ss-radius-md': '4px', '--ss-radius-lg': '6px' }}
      className="plz"
    >
      {(s, rect, layout) => {
        const col = layout === 'compact'
        const [a, b, c] = NODES.map((n) => rect(n.id))
        const seg1 = seg(a, b, col)
        const seg2 = seg(b, c, col)
        return (
          <>
            <div className="plz-nodes" data-col={col || undefined}>
              {NODES.map((n) => (
                <span key={n.id} className="plz-node" data-target={n.id}>
                  <b>{n.t}</b>
                  <span className="plz-node__sub">{n.sub}</span>
                </span>
              ))}
            </div>
            {seg1 && <Connector {...seg1} show={s.on} arrow label="extract text" className="plz-line" />}
            {seg2 && <Connector {...seg2} show={s.on} arrow label="add structure" className="plz-line" />}
          </>
        )
      }}
    </Stage>
  )
}
