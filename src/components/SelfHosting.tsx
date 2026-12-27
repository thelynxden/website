import { useRef, type CSSProperties } from "react";
import { useRise } from "../lib/motion.ts";
import { SectionHead } from "./ui.tsx";

const stages = [
  ["Stage 1", "Built by the Rust compiler from Lynx source."],
  ["Stage 2", "Built by stage 1. Both must print the same output, byte for byte."],
  ["Stage 3", "Built by stage 2, and has to match it again."],
];

export function SelfHosting() {
  const list = useRef<HTMLOListElement>(null);
  useRise(list, 0.85, 0.4);
  return (
    <section className="wrap pb-[clamp(80px,11vw,150px)]">
      <SectionHead title="Lynx compiles Lynx.">The everyday compiler is written in Rust. A second one is written in Lynx, and CI makes it build itself on Windows, macOS and Linux.</SectionHead>
      <ol ref={list} className="grid gap-7 md:grid-cols-3 md:gap-0">
        {stages.map(([name, text], i) => (
          <li key={name} style={{ "--i": i } as CSSProperties} className="stage relative pl-24 md:pr-10 md:pl-0">
            {i < 2 && <i aria-hidden className="stage-line absolute top-[82px] -bottom-5 left-[34px] w-1 rounded-sm bg-eye md:top-9 md:right-4 md:bottom-auto md:left-22 md:h-1 md:w-auto" />}
            <img src="/mark.png" alt="" width="72" height="74" className="absolute top-0 left-0 md:static md:mb-[18px]" />
            <h3 className="text-[1.15rem] font-[650]">{name}</h3>
            <p className="max-w-[19em] text-slate">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
