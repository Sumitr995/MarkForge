import { SectionLabel } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { GraduationCap, FlaskConical, Briefcase } from "lucide-react";
import { WhoPhone } from "@/components/stageshow/who-phone";

const GROUPS = [
  { icon: GraduationCap, t: "Students", d: "Turn chapters and lecture PDFs into revision-ready notes with contents and definitions." },
  { icon: FlaskConical, t: "Researchers", d: "Skim papers faster — key ideas, tables, and takeaways in one clean page." },
  { icon: Briefcase, t: "Professionals", d: "Make reports and docs readable. Copy, share, or export in one click." },
];

export function Who() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 sm:px-6 py-12 sm:py-16">
      <SectionLabel kicker="Who it's for">Built for readers.</SectionLabel>

      <div className="mt-6 grid lg:grid-cols-[0.95fr_1.05fr] gap-4 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="overflow-hidden rounded-[10px] border border-hairline"
        >
          <WhoPhone />
        </motion.div>

        <div className="flex flex-col gap-4">
          {GROUPS.map((g, i) => (
            <motion.div
              key={g.t}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.4, delay: 0.12 + i * 0.11, ease: "easeOut" }}
              className="flex-1 rounded-[4px] border border-hairline bg-canvas p-5 hover:bg-surface-soft transition-colors"
            >
              <div className="flex items-center gap-2">
                <g.icon size={16} className="text-accent" />
                <div className="font-mono text-[13px] font-bold text-ink">{g.t}</div>
              </div>
              <p className="mt-1.5 font-mono text-[12px] leading-5 text-body">{g.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
