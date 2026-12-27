import { useEffect, useState } from "react";
import { Benchmarks } from "./components/Benchmarks.tsx";
import { Den } from "./components/Den.tsx";
import { Download, type ReleaseState } from "./components/Download.tsx";
import { Hero } from "./components/Hero.tsx";
import { Nav } from "./components/Nav.tsx";
import { SelfHosting } from "./components/SelfHosting.tsx";
import { Tour } from "./components/Tour.tsx";
import { Brand, GITHUB, link } from "./components/ui.tsx";
import { best, downloads, latest, visitor } from "./lib/releases.ts";

export function App() {
  const [state, setState] = useState<ReleaseState>("loading");
  useEffect(() => {
    let gone = false;
    Promise.all([latest(), visitor()])
      .then(([release, who]) => { if (!gone) setState(release ? { release, files: downloads(release), visitor: who } : "none"); })
      .catch(() => { if (!gone) setState("failed"); });
    return () => { gone = true; };
  }, []);
  return (
    <>
      <a href="#main" className="absolute -left-[999px] z-20 bg-snow px-3.5 py-2 focus:top-4 focus:left-4">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero download={typeof state === "object" ? best(state.files, state.visitor) : undefined} />
        <Tour />
        <Benchmarks />
        <Den />
        <SelfHosting />
        <Download state={state} />
      </main>
      <footer className="bg-ink py-11 text-snow">
        <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-[18px]">
          <Brand label="Back to top" />
          <p className="flex-[1_1_320px] text-base text-silver">Free and open source under MIT or Apache 2.0. <a className={link} href={`${GITHUB}#built-with-ai`}>Built with AI</a>, and open about it.</p>
          <nav aria-label="Footer" className="flex gap-6">
            {[["Source", ""], ["Issues", "/issues"], ["Roadmap", "/blob/main/docs/TASKS.md"]].map(([text, path]) => <a key={text} href={GITHUB + path} className="underline-offset-[0.2em] hover:underline">{text}</a>)}
          </nav>
        </div>
      </footer>
    </>
  );
}
