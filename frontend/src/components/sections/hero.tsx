import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { HeroDemo } from "@/components/stageshow/hero-demo";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 sm:px-6 pt-10 sm:pt-16 pb-12">
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 rounded-[4px] border border-hairline bg-surface-card px-3 py-1.5 font-mono text-[12px]">
          <Badge>New</Badge>
          <span className="text-ink">Public beta — free during MVP</span>
          <span className="hidden sm:inline text-mute">· 3 free distills / day</span>
        </div>
      </div>

      <div className="mt-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl font-mono text-[28px] sm:text-[38px] font-bold leading-[1.25] tracking-tight text-ink"
        >
          PDFs, distilled
          <br />
          into knowledge.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto mt-4 max-w-xl font-mono text-[14px] leading-6 text-body"
        >
          Dense PDF in. Structured doc out. TOC, callouts, tables — ready to read.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link to="/app">
            <Button variant="primary" size="lg" className="min-w-[184px]">Distill a PDF — free →</Button>
          </Link>
          <a href="#pipeline" className="font-mono text-[13px] text-mute hover:text-ink underline underline-offset-4">
            See how it works
          </a>
        </motion.div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-mute">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success animate-pulse" /> Live</span>
          <span>·</span><span>No sign-up to try</span>
          <span>·</span><span>Deletes after processing</span>
          <span>·</span><span>PDF · 20 MB max</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.22 }}
        className="mt-10 overflow-hidden rounded-[10px] border border-hairline"
      >
        <HeroDemo />
      </motion.div>

      <div className="mx-auto mt-6 text-center">
        <Link to="/docs" className="font-mono text-[11px] text-mute hover:text-ink underline underline-offset-4">
          Developer? → API docs
        </Link>
      </div>
    </section>
  );
}
