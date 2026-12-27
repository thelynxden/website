import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { samples } from "../data/samples.ts";
import { onScroll, PINNED } from "../lib/motion.ts";
import { Code } from "./Code.tsx";
import { SectionHead } from "./ui.tsx";

export function Tour() {
  const [at, setAt] = useState(0);
  const track = useRef<HTMLDivElement>(null), grid = useRef<HTMLDivElement>(null), tabs = useRef<HTMLDivElement>(null);

  // While the tour is pinned, the scroll position decides which sample shows
  useEffect(() => {
    const pinned = matchMedia(PINNED);
    return onScroll(() => {
      if (!pinned.matches || !track.current || !grid.current) return;
      const gone = grid.current.getBoundingClientRect().top - track.current.getBoundingClientRect().top;
      const room = track.current.offsetHeight - grid.current.offsetHeight;
      if (room > 0) setAt(Math.min(samples.length - 1, Math.floor(Math.max(0, gone) / room * samples.length)));
    });
  }, []);

  function choose(i: number) {
    setAt(i);
    if (!matchMedia(PINNED).matches || !track.current || !grid.current) return;
    const top = track.current.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(grid.current).top);
    scrollTo({ top: top + (track.current.offsetHeight - grid.current.offsetHeight) * (i + 0.5) / samples.length, behavior: "instant" });
  }
  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + samples.length) % samples.length;
    (tabs.current?.children[next] as HTMLElement).focus({ preventScroll: true });
    choose(next);
  }
  const sample = samples[at]!;
  return (
    <section id="language" className="wrap py-[clamp(80px,11vw,150px)]">
      <SectionHead title="You can already read this.">Braces, types first, classes where you expect them. Then the parts you wished your language had.</SectionHead>
      <div ref={track} className="pin:h-[calc(620px+5*48vh)]">
        <div ref={grid} className="grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] pin:sticky pin:top-[max(80px,calc(50vh-280px))]">
          <div ref={tabs} role="tablist" aria-label="Language features" aria-orientation="vertical" onKeyDown={onKeyDown} className="flex flex-col gap-1">
            {samples.map((s, i) => (
              <button key={s.name} role="tab" id={`tour-${i}`} aria-controls="tour-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => choose(i)}
                className="group border-l-4 border-silver py-[11px] pl-[22px] text-left transition-colors hover:border-slate aria-selected:border-eye">
                <strong className="block text-[1.2rem] font-[650]">{s.name}</strong>
                <span className="grid grid-rows-[0fr] text-base/[1.45] text-slate transition-[grid-template-rows] duration-350 ease-out group-aria-selected:grid-rows-[1fr]">
                  <span className="invisible overflow-hidden group-aria-selected:visible">{s.text}</span>
                </span>
              </button>
            ))}
          </div>
          <div role="tabpanel" id="tour-panel" aria-labelledby={`tour-${at}`} className="on-light flex min-w-0 flex-col overflow-hidden rounded-[14px] bg-snow md:h-[620px]">
            <Code key={at} src={sample.src} wipe className="flex-1" />
            <div className="flex gap-5 bg-ink px-6 py-4 text-white">
              <span className="text-silver">Prints</span>
              <pre className="overflow-x-auto font-mono text-[15px]/[1.75]">{sample.out}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
