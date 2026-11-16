import { SectionLabel } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ReaderDemo } from "@/components/stageshow/reader-demo";

export function Showcase() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 sm:px-6 py-12 sm:py-16 scroll-mt-20">
      <SectionLabel kicker="03 — Reading experience">A page you want to revise, not just scroll.</SectionLabel>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
        <div className="rounded-[10px] border border-hairline bg-canvas overflow-hidden">
          <ReaderDemo />
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-[4px] border border-ink bg-surface-dark text-on-dark p-5">
            <div className="font-mono text-[11px] tracking-widest uppercase text-on-dark-mute">Before → After</div>
            <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-[11px]">
              <div className="rounded-[4px] bg-white/5 p-2 border border-white/10 overflow-hidden">
                <img
                  src="/assets/before.png"
                  alt="Before — dense PDF"
                  className="h-[86px] w-full object-cover rounded-[4px] opacity-90"
                  loading="lazy"
                />
                <div className="mt-2 text-ash">Before — dense PDF</div>
                <div className="mt-1 leading-4 text-on-dark-mute line-clamp-2">42 pages, unstructured — hard to revise.</div>
              </div>
              <div className="rounded-[4px] bg-white p-2 text-ink overflow-hidden">
                <img
                  src="/assets/after-1.png"
                  alt="After — distilled"
                  className="h-[86px] w-full object-cover rounded-[4px]"
                  loading="lazy"
                />
                <div className="mt-2 text-mute">After — distilled</div>
                <div className="mt-1 leading-4 font-medium line-clamp-2">12 sections, TOC + callouts — ready to read.</div>
              </div>
            </div>
            <Link to="/app" className="mt-4 block">
              <Button variant="primary" className="w-full bg-canvas text-ink hover:bg-white">
                Try with your PDF →
              </Button>
            </Link>
            <div className="mt-2 text-center font-mono text-[10px] text-on-dark-mute">Free during beta · 3 / day · no card</div>
          </div>

          <div className="rounded-[4px] border border-hairline bg-canvas p-4">
            <div className="font-mono text-[11px] font-bold tracking-wide uppercase text-ink">What you get today</div>
            <ul className="mt-2 space-y-1.5 font-mono text-[12px] text-body">
              <li className="flex gap-2"><span className="text-success">[✓]</span> TOC with anchor links & active highlight</li>
              <li className="flex gap-2"><span className="text-success">[✓]</span> Definition & callout cards</li>
              <li className="flex gap-2"><span className="text-success">[✓]</span> Tables + code blocks preserved</li>
              <li className="flex gap-2"><span className="text-success">[✓]</span> Copy & Markdown export</li>
              <li className="flex gap-2"><span className="text-ash">[→]</span> <span className="text-mute">Mermaid, image viewer & PDF export — coming next</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
