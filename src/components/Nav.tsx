import { useEffect, useRef } from "react";
import { Download } from "lucide-react";
import { clamp, onScroll } from "../lib/motion.ts";
import { Discord, Github } from "./brands.tsx";
import { Brand, button, DISCORD, DOCS, GITHUB, withIcon } from "./ui.tsx";

const links = [["Language", "/#language"], ["Benchmarks", "/#speed"], ["Den", "/#den"], ["Docs", DOCS], ["Discord", DISCORD], ["GitHub", GITHUB]];

export function Nav() {
  const progress = useRef<HTMLElement>(null);
  useEffect(() => onScroll(() => {
    const room = document.documentElement.scrollHeight - innerHeight;
    progress.current!.style.transform = `scaleX(${room > 0 ? clamp(scrollY / room) : 0})`;
  }), []);
  return (
    <header className="sticky top-0 z-10 bg-frost">
      <div className="wrap flex items-center gap-8 py-3.5">
        <Brand label="Lynx home" />
        <nav aria-label="Main" className="ml-auto hidden gap-4 md:flex min-[60rem]:gap-7">
          {links.map(([text, href]) => <a key={text} href={href} className={`${withIcon} underline-offset-[0.2em] hover:underline`}>{href === GITHUB && <Github />}{href === DISCORD && <Discord />}{text}</a>)}
        </nav>
        <a className={`${button("outline", "sm")} ml-auto md:ml-0`} href="/download"><Download />Download</a>
      </div>
      <i ref={progress} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-eye" style={{ transform: "scaleX(0)" }} />
    </header>
  );
}
