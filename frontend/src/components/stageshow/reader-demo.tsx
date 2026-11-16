import { Bar, Stage, States, Window, type Act, type Layout } from './kit'
import { useTheme } from '@/lib/theme'
import './reader-demo.css'

// The reading experience, played on hover: the cursor clicks through the
// contents and the page follows it. Settles back to the first section when
// the pointer leaves.

type S = { section: number }

const SECTIONS = [
  { t: 'Abstract', callout: 'Attention is not an add-on; it is the architecture.' },
  { t: 'Background', callout: 'RNNs read in sequence — attention reads in parallel.' },
  { t: 'Method', callout: 'Scaled dot-product: softmax(QKᵀ/√dₖ)V' },
  { t: 'Experiments', callout: 'BLEU +2.0 over prior SOTA, at ¼ the training compute.' },
  { t: 'Conclusion', callout: 'Drop recurrence. Scale attention.' },
]

// Per-section body bar widths, so the page visibly changes with the click
const BARS: string[][] = [
  ['92%', '100%', '96%', '60%', '88%', '46%'],
  ['84%', '98%', '72%', '100%', '90%'],
  ['76%', '96%', '52%', '82%', '94%', '38%'],
  ['64%', '92%', '100%', '58%', '86%', '94%', '44%'],
  ['80%', '96%', '88%', '42%'],
]

const initial: S = { section: 0 }

async function script(a: Act<S>) {
  await a.wait(500)
  await a.click('toc-1')
  await a.set({ section: 1 })
  await a.wait(1600)
  await a.click('toc-3')
  await a.set({ section: 3 })
  await a.wait(1600)
}

export function ReaderDemo() {
  const { resolved } = useTheme()
  return (
    <Stage<S>
      width={720}
      height={400}
      compact={{ below: 600, width: 380, height: 430 }}
      initial={initial}
      poster={initial}
      script={script}
      play="hover"
      theme={resolved}
      accent="#007aff"
      cursor={{ ripple: true, at: { at: 'toc-0', x: 0.5, y: 0.5 } }}
      tokens={{ '--ss-radius-sm': '3px', '--ss-radius-md': '4px', '--ss-radius-lg': '6px', '--ss-radius-window': '10px' }}
      className="rfx"
    >
      {(s, _rect, layout) =>
        layout === 'wide' ? (
          <Window
            className="rfx-window"
            style={{ left: 0, top: 0, width: 720, height: 400 }}
            url="markforge.app — reader"
            body={{ className: 'rfx-body', 'data-crop': true }}
          >
            <div className="rfx-app">
              <Toc section={s.section} />
              <Page section={s.section} />
            </div>
          </Window>
        ) : (
          <Window
            className="rfx-window"
            style={{ left: 0, top: 0, width: 380, height: 430 }}
            url="markforge.app — reader"
            body={{ className: 'rfx-body', 'data-crop': true }}
          >
            <div className="rfx-app rfx-app--stack">
              <Toc section={s.section} chips />
              <Page section={s.section} />
            </div>
          </Window>
        )
      }
    </Stage>
  )
}

function Toc({ section, chips }: { section: number; chips?: boolean }) {
  return (
    <div className={chips ? 'rfx-toc rfx-toc--chips' : 'rfx-toc'}>
      {!chips && <span className="rfx-toc__head">Contents</span>}
      {SECTIONS.map((sec, i) => (
        <span
          key={sec.t}
          className="rfx-toc__row"
          data-target={`toc-${i}`}
          data-active={i === section || undefined}
        >
          {i + 1}. {sec.t}
        </span>
      ))}
      {!chips && <span className="rfx-toc__meta">12 sections · 2 tables · 3 figures</span>}
    </div>
  )
}

function Page({ section }: { section: number }) {
  const sec = SECTIONS[section]
  return (
    <div className="rfx-page">
      <States
        value={String(section)}
        align="start"
        className="rfx-title"
        states={Object.fromEntries(SECTIONS.map((sec, i) => [String(i), <span key={i}>{i + 1} — {sec.t}, distilled</span>]))}
      />
      {BARS[section].map((w, i) => (
        <Bar key={`${section}-${i}`} w={w} h={7} tone={i === 0 ? 3 : 2} />
      ))}
      <States
        value={String(section)}
        align="start"
        className="rfx-callout"
        states={Object.fromEntries(SECTIONS.map((sec, i) => [String(i), <span key={i}><b>Key idea →</b> {sec.callout}</span>]))}
      />
      <div className="rfx-takeaways">
        <span className="rfx-takeaways__head">Takeaways</span>
        <Bar w="86%" h={7} tone={2} />
        <Bar w="74%" h={7} tone={2} />
        <Bar w="92%" h={7} tone={2} />
        <Bar w="58%" h={7} tone={2} />
      </div>
      <span className="rfx-foot">Source preserved — no hallucination, just restructuring.</span>
    </div>
  )
}
