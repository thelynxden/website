import { useEffect, useRef, useState } from "react";
import { onSeen, prefersStill } from "../lib/motion.ts";
import { Heading } from "./ui.tsx";

/** What each command really printed. */
const commands: [string, string][] = [
  ["den new hello", "Created application `hello`"],
  ["den run", "Compiling hello 0.1.0 (debug)\nFinished build/hello.exe\nHello, Lynx!"],
  ["den test", "Running 1 test of hello\nPASS greetsByName\n1 tests, 1 passed, 0 failed"],
  ["den build --release", "Compiling hello 0.1.0 (release)\nFinished build/hello.exe"],
];

export function Den() {
  const terminal = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(1);
  const [typed, setTyped] = useState(Infinity);
  const [playing, setPlaying] = useState(false);
  const [command, output] = commands[at]!;

  useEffect(() => {
    if (prefersStill()) return;
    return onSeen(terminal.current!, 0.6, () => { setAt(0); setTyped(0); setPlaying(true); });
  }, []);
  // Types the command, then moves on through the first three unless the visitor takes over
  useEffect(() => {
    if (typed < command.length) {
      const t = setTimeout(() => setTyped(typed + 1), 32);
      return () => clearTimeout(t);
    }
    if (playing && at < 2) {
      const t = setTimeout(() => { setAt(at + 1); setTyped(0); }, 1500);
      return () => clearTimeout(t);
    }
  }, [typed, at, playing, command]);

  return (
    <section id="den" className="wrap grid items-center gap-14 py-[clamp(80px,11vw,150px)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <Heading>Den does the rest.</Heading>
        <p className="mt-[22px] mb-7 max-w-[34em] text-slate">One tool creates your project, builds it, runs its tests and manages its packages. It ships with Lynx, so there is nothing to choose or configure first.</p>
        <div role="group" aria-label="Den commands" className="flex flex-wrap gap-2.5">
          {commands.map(([c], i) => (
            <button key={c} aria-pressed={i === at} onClick={() => { setPlaying(false); setAt(i); setTyped(prefersStill() ? Infinity : 0); }}
              className="rounded-[10px] bg-snow px-4 py-2.5 font-mono text-base font-medium hover:shadow-[inset_0_0_0_1.5px_var(--color-slate)] aria-pressed:bg-ink aria-pressed:text-snow">{c}</button>
          ))}
        </div>
      </div>
      <div ref={terminal} className="min-h-[260px] rounded-[14px] bg-ink p-[30px] text-[#dfe3ee]">
        <pre className="font-mono text-[clamp(15px,1.4vw,18px)]/[1.8] whitespace-pre-wrap"><b className="font-medium text-[#7cc8ff]">$</b> {command.slice(0, typed)}{typed >= command.length && `\n${output}`}</pre>
      </div>
    </section>
  );
}
