import { CircleDot, House, Map as MapIcon, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Discord, Github } from "./components/brands.tsx";
import { Benchmarks } from "./components/Benchmarks.tsx";
import { BuiltWith } from "./components/BuiltWith.tsx";
import { Den } from "./components/Den.tsx";
import { Download, type ReleaseState } from "./components/Download.tsx";
import { DownloadPage } from "./components/DownloadPage.tsx";
import { Hero } from "./components/Hero.tsx";
import { Nav } from "./components/Nav.tsx";
import { ProjectFile } from "./components/ProjectFile.tsx";
import { SelfHosting } from "./components/SelfHosting.tsx";
import { Tour } from "./components/Tour.tsx";
import { Brand, button, DISCORD, GITHUB, link, withIcon } from "./components/ui.tsx";
import { best, downloads, latest, visitor } from "./lib/releases.ts";

/** The page at an address of this site; `null` when there is none. */
export type PageName = "home" | "download" | null;

export function App({ page }: { page: PageName }) {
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
        {page === "home" && (
          <>
            <Hero download={typeof state === "object" ? best(state.files, state.visitor) : undefined} />
            <Tour />
            <Benchmarks />
            <Den />
            <ProjectFile />
            <SelfHosting />
            <BuiltWith />
            <Download state={state} />
          </>
        )}
        {page === "download" && <DownloadPage state={state} />}
        {page === null && (
          <div className="wrap py-[clamp(80px,16vh,180px)]">
            <h1 className="display text-[clamp(2.7rem,5vw,4.5rem)]">There is no page here.</h1>
            <p className="mt-6 mb-8 text-xl text-slate">The address may be mistyped, or the page has moved.</p>
            <a className={button("solid")} href="/"><House />Go to the start page</a>
          </div>
        )}
      </main>
      <footer className="bg-ink py-11 text-snow">
        <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-[18px]">
          <Brand label="Lynx home" />
          <p className="flex-[1_1_320px] text-base text-silver">Free and open source under MIT or Apache 2.0. <a className={link} href="/#built-with-ai">Built with AI</a>, and open about it.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {([["Source", GITHUB, Github], ["Discord", DISCORD, Discord], ["Issues", `${GITHUB}/issues`, CircleDot], ["Roadmap", `${GITHUB}/blob/main/docs/TASKS.md`, MapIcon], ["Code signing policy", "/download#code-signing", ShieldCheck]] as const).map(([text, href, Icon]) => <a key={text} href={href} className={`${withIcon} underline-offset-[0.2em] hover:underline`}><Icon />{text}</a>)}
          </nav>
        </div>
      </footer>
    </>
  );
}
