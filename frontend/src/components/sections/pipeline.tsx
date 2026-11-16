import { SectionLabel } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PipelineDiagram } from "@/components/stageshow/pipeline-diagram";

const STEPS = [
  { n: "01", title: "Upload your PDF", desc: "Drop a PDF up to 20 MB. No sign-up needed." },
  { n: "02", title: "We distill it", desc: "Your document is read and restructured for clarity." },
  { n: "03", title: "Read and share", desc: "Contents, tables, and highlights. Copy, download, or share." },
];

export function Pipeline() {
  return (
    <section id="pipeline" className="mx-auto max-w-[1100px] px-4 sm:px-6 py-12 sm:py-16 scroll-mt-20">
      <SectionLabel kicker="How it works">Three steps. Done in seconds.</SectionLabel>

      <div className="grid sm:grid-cols-3 gap-4">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.4, delay: i * 0.11, ease: "easeOut" }}
            className="rounded-[4px] border border-hairline bg-canvas p-5 hover:bg-surface-soft transition-colors"
          >
            <div className="font-mono text-[11px] font-bold text-mute">{s.n}</div>
            <div className="mt-1 font-mono text-[14px] font-bold text-ink">{s.title}</div>
            <div className="mt-1 font-mono text-[12px] leading-5 text-body">{s.desc}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        className="mt-4 overflow-hidden rounded-[10px] border border-hairline"
      >
        <PipelineDiagram />
      </motion.div>

      <div className="mt-6 text-center">
        <Link to="/app" className="inline-flex rounded-[4px] bg-ink px-5 py-2.5 font-mono text-[13px] font-medium text-canvas">
          Try it now — free →
        </Link>
        <div className="mt-2 font-mono text-[11px] text-mute">
          <Link to="/docs" className="underline underline-offset-4 hover:text-ink">How it works in detail →</Link>
        </div>
      </div>
    </section>
  );
}
