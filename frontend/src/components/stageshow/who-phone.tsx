import { Bar, Phone, Stage, States, type Act, type Layout } from './kit'
import { useTheme } from '@/lib/theme'
import './who-phone.css'

// Who it's for: the distilled doc on a phone, played on hover. A touch
// cursor taps through the section chips and the page follows; it settles
// back to the first section when the pointer leaves.

type S = { section: number }

const SECTIONS = [
  { t: 'Abstract', callout: 'Attention replaces recurrence.' },
  { t: 'Background', callout: 'RNNs read in sequence — attention in parallel.' },
  { t: 'Method', callout: 'softmax(QKᵀ/√dₖ)V, scaled.' },
  { t: 'Experiments', callout: 'BLEU +2.0 at ¼ the training compute.' },
  { t: 'Conclusion', callout: 'Drop recurrence. Scale attention.' },
]

const BARS: string[][] = [
  ['92%', '100%', '96%', '60%'],
  ['84%', '98%', '72%', '90%'],
  ['76%', '96%', '52%', '82%'],
  ['64%', '92%', '58%', '86%'],
  ['80%', '96%', '88%', '42%'],
]

const initial: S = { section: 0 }

async function script(a: Act<S>) {
  await a.wait(600)
  await a.click('sec-1')
  await a.set({ section: 1 })
  await a.wait(1500)
  await a.click('sec-3')
  await a.set({ section: 3 })
  await a.wait(1600)
}

export function WhoPhone() {
  const { resolved } = useTheme()
  return (
    <Stage<S>
      width={460}
      height={440}
      compact={{ below: 540, width: 350, height: 440 }}
      initial={initial}
      poster={initial}
      script={script}
      play="hover"
      theme={resolved}
      accent="#007aff"
      cursor={{ style: 'touch', ripple: true, at: { at: 'sec-0', x: 0.5, y: 0.5 } }}
      tokens={{ '--ss-radius-sm': '3px', '--ss-radius-md': '4px', '--ss-radius-lg': '6px' }}
      className="whz"
    >
      {(s, _rect, layout) => {
        const wide = layout === 'wide'
        return (
          <Phone
            width={wide ? 340 : 316}
            frame="soft"
            dark={resolved === 'dark'}
            className="whz-phone"
            style={{ left: wide ? 60 : 17, top: 20 }}
          >
            <div className="whz-screen">
              <span className="whz-file">attention.pdf</span>
              <div className="whz-chips">
                {SECTIONS.map((sec, i) => (
                  <span
                    key={sec.t}
                    className="whz-chip"
                    data-target={`sec-${i}`}
                    data-active={i === s.section || undefined}
                  >
                    {i + 1}. {sec.t}
                  </span>
                ))}
              </div>
              <States
                value={String(s.section)}
                align="start"
                className="whz-title"
                states={Object.fromEntries(SECTIONS.map((sec, i) => [String(i), <span key={i}>{i + 1} — {sec.t}</span>]))}
              />
              {BARS[s.section].map((w, i) => (
                <Bar key={`${s.section}-${i}`} w={w} h={7} tone={i === 0 ? 3 : 2} />
              ))}
              <States
                value={String(s.section)}
                align="start"
                className="whz-callout"
                states={Object.fromEntries(SECTIONS.map((sec, i) => [String(i), <span key={i}><b>Key idea →</b> {sec.callout}</span>]))}
              />
              <div className="whz-takeaways">
                <span className="whz-takeaways__head">Takeaways</span>
                <Bar w="84%" h={7} tone={2} />
                <Bar w="62%" h={7} tone={2} />
                <Bar w="90%" h={7} tone={2} />
                <Bar w="48%" h={7} tone={2} />
              </div>
              <span className="whz-foot">Source preserved — no hallucination, just restructuring.</span>
            </div>
          </Phone>
        )
      }}
    </Stage>
  )
}
