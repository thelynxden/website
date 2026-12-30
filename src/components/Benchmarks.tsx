import { useEffect, useRef, useState, type CSSProperties } from "react";
import { COMMITS, LANGUAGES, races } from "../data/benchmarks.ts";
import { onSeen, prefersStill, useRise } from "../lib/motion.ts";
import { button, GITHUB, link, SectionHead } from "./ui.tsx";

const mono = "font-mono text-[0.92em] text-white";

export function Benchmarks() {
  const section = useRef<HTMLElement>(null), charts = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  useRise(section, 1, 0.35);
  return (
    <section id="speed" ref={section} className="widen bg-ink py-[clamp(80px,10vw,130px)] text-snow">
      <div className="wrap">
        <SectionHead title="Measured against C, Rust, Go and Java." onInk>
          The same nine programs in five languages, timed on every commit. Lynx is level with C at arithmetic, and ahead of it when a program creates many small objects. It is behind at growing lists and at large heaps that keep changing, and you should know that before you pick it.
        </SectionHead>
        <div ref={charts} className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] gap-x-16 gap-y-14">
          {races.map(r => <Race key={r.name} race={r} round={round} />)}
        </div>
        <div className="mt-12 flex flex-col items-start gap-7 md:flex-row md:items-center">
          <button className={button("onInk")} onClick={() => { setRound(round + 1); charts.current?.scrollIntoView(); }}>Run them again</button>
          <p className="max-w-[46em] text-base text-silver">Milliseconds, shorter is faster. Each chart has its own scale. Bars are the median of five CI runs, the thin line is the fastest to the slowest, and the animation plays at one-eighth speed.</p>
        </div>
        <div className="mt-10 grid gap-3.5">
          <details>
            <summary className="w-fit font-semibold">How it is measured</summary>
            <ul className="mt-3.5 mb-2.5 grid max-w-[46em] list-disc gap-2 pl-5 text-base text-silver">
              <li>Lynx is built with <code className={mono}>lynxc build --release</code> and the LLVM backend, C with <code className={mono}>-O2</code>, Rust with <code className={mono}>opt-level=3</code>, Go with <code className={mono}>go build</code>, and Java runs on JDK 21.</li>
              <li>Each CI run starts every program seven times and keeps the fastest. The time includes starting the process, so Java's includes starting the JVM.</li>
              <li>The runs are Linux x64 CI jobs for commits {COMMITS.map((c, i) => <span key={c}>{i > 0 && (i === COMMITS.length - 1 ? " and " : ", ")}<a className={link} href={`${GITHUB}/commit/${c}`}>{c.slice(0, 7)}</a></span>)}, 30 December 2026. CI machines are shared, so times move between runs.</li>
              <li>The C and Rust programs allocate each object with the system's allocator and free it. Lynx's garbage collector does that work in bulk, which is why it is ahead with small objects. A C program with an allocator of its own could be faster than all of these.</li>
              <li>The time is what a clock shows. The garbage collectors of Lynx, Go and Java can use other processor cores meanwhile.</li>
              <li>Maps are each language's standard hash map. C has none, so its map is written for this program. Rust's default also protects against keys chosen to slow it down, which takes time.</li>
              <li>These are small programs. They don't measure memory use, compile time or a large application.</li>
              <li>Run them yourself with <code className={mono}>cargo xtask bench --compare</code>, or <a className={link} href={`${GITHUB}/tree/main/tests/bench`}>read the programs</a>.</li>
            </ul>
          </details>
          <details>
            <summary className="w-fit font-semibold">All the numbers</summary>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="All benchmark numbers">
              <table className="mt-4 w-full min-w-[1000px] text-right text-base tabular-nums [&_td]:border-b [&_td]:border-[#2a2d3a] [&_td]:px-3 [&_td]:py-2 [&_th]:border-b [&_th]:border-[#2a2d3a] [&_th]:px-3 [&_th]:py-2 [&_th]:font-normal [&_th:first-child]:text-left">
                <thead className="text-silver"><tr><th scope="col">Median (range), ms</th>{LANGUAGES.map(l => <th key={l} scope="col">{l}</th>)}</tr></thead>
                <tbody>{races.map(r => <tr key={r.name}><th scope="row">{r.name}</th>{r.stats.map((s, i) => <td key={i}>{s.median.toFixed(1)} ({s.low.toFixed(1)} to {s.high.toFixed(1)})</td>)}</tr>)}</tbody>
              </table>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function Race({ race, round }: { race: typeof races[number]; round: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState("");
  useEffect(() => {
    if (prefersStill()) return;
    setState("race-wait");
    return onSeen(ref.current!, 0.5, () => setState("race-go"));
  }, [round]);
  const max = Math.max(...race.stats.map(s => s.high)), share = (v: number) => `${(v / max * 100).toFixed(2)}%`;
  return (
    <article>
      <h3 className="text-[1.35rem] font-[650]">{race.name}: {race.versusC}</h3>
      <p className="mb-4 text-base text-silver">{race.what}</p>
      <div ref={ref} className={`grid gap-2 ${state}`}>
        {race.stats.map((s, i) => (
          <div key={i} title={`${LANGUAGES[i]}: median ${s.median} ms, from ${s.low} to ${s.high} ms`} className={`grid grid-cols-[48px_1fr] items-center gap-3 text-base/[1.3] ${i ? "" : "font-bold"}`}>
            <span>{LANGUAGES[i]}</span>
            <div className="relative mr-16 h-[22px]" style={{ "--d": `${s.median * 8}ms` } as CSSProperties}>
              <div className={`bar absolute inset-y-0 left-0 origin-left rounded-r ${i ? "bg-steel" : "bg-eye"}`} style={{ width: share(s.median) }} />
              <i aria-hidden className="after-bar absolute top-1/2 -mt-px h-0.5 min-w-0.5 bg-white shadow-[0_0_0_1px_var(--color-ink)]" style={{ left: share(s.low), width: share(s.high - s.low) }} />
              <span className="after-bar absolute top-0 ml-2.5 whitespace-nowrap tabular-nums" style={{ left: share(s.high) }}>{s.median.toFixed(1)}</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
