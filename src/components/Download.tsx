import { BookOpen, Check, Copy, Download as DownloadIcon, FileCode, FileDown, FileText, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { best, RELEASES, type Download as File, type Release, type Visitor } from "../lib/releases.ts";
import { Apple, Github, Linux, Windows } from "./brands.tsx";
import { button, DOCS, GITHUB, Heading, link, withIcon } from "./ui.tsx";

const MARKS: Record<string, () => React.JSX.Element> = { Windows, macOS: Apple, Linux };
/** A system's name with its mark. */
export function System({ name }: { name: string }) {
  const Mark = MARKS[name];
  return <span className={withIcon}>{Mark && <Mark />}{name}</span>;
}

export type ReleaseState = "loading" | "none" | "failed" | { release: Release; files: File[]; visitor: Visitor };

export const steps: [string, string][] = [
  ["Get the source", "git clone --recursive https://github.com/thelynxden/lynx"],
  ["Go into the folder", "cd lynx"],
  ["Run your first program", "cargo run -p lynxc --no-default-features -- run docs/examples/01-hello-world.lynx"],
];

export function Download({ state }: { state: ReleaseState }) {
  return (
    <section id="download" className="wrap grid gap-14 pt-[clamp(80px,11vw,150px)] pb-[clamp(80px,11vw,150px)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <Heading>Download Lynx.</Heading>
        <div aria-live="polite" className="mt-6 grid justify-items-start gap-[18px] [&>p]:max-w-[30em] [&>p]:text-slate"><Latest state={state} /></div>
      </div>
      <div>
        <h3 className="text-2xl font-[650] tracking-[-0.02em] [font-stretch:116%]">Build it from source</h3>
        <p className="mt-1.5 mb-5 text-slate">You need Git, Rust and a C compiler: Clang, GCC or MSVC.</p>
        <ol className="grid gap-3.5">{steps.map(([title, command]) => <Step key={title} title={title} command={command} />)}</ol>
        <ul className="mt-6 flex flex-wrap gap-x-[26px] gap-y-2 font-semibold">
          <li><a className={`${link} ${withIcon}`} href="/download"><FileDown />Install guide and code signing</a></li>
          <li><a className={`${link} ${withIcon}`} href={DOCS}><BookOpen />Read the docs</a></li>
          <li><a className={`${link} ${withIcon}`} href={`${GITHUB}/tree/main/docs/examples`}><FileCode />Browse the examples</a></li>
          <li><a className={`${link} ${withIcon}`} href={`${GITHUB}/tree/main/editors/vscode`}><Github />Get the VS Code extension</a></li>
        </ul>
      </div>
    </section>
  );
}

export function Latest({ state }: { state: ReleaseState }) {
  if (state === "loading") return <p>Looking for the newest release.</p>;
  if (state === "none") return <><p>The first release isn't out yet. Until it is, you can build Lynx from source in three commands.</p><a className={button()} href={GITHUB}><Github />Watch the repository</a></>;
  if (state === "failed") return <><p>GitHub didn't answer, so the newest version can't be shown here.</p><a className={button("solid")} href={RELEASES}><Github />Open the releases page</a></>;
  const { release, files, visitor } = state, mine = best(files, visitor), version = release.tag_name.replace(/^v/, "");
  const sums = release.assets.find(a => a.name === "SHA256SUMS");
  return (
    <>
      {mine
        ? <><a className={button("solid", "lg")} href={mine.asset.browser_download_url}><DownloadIcon />Download for {mine.system}</a><p>Lynx {version}, {mine.kind}, {Math.max(1, Math.round(mine.asset.size / 1e6))} MB. Includes the compiler and Den.</p></>
        : <p>Lynx {version} is out. Pick the file for your computer.</p>}
      <ul className="w-full">
        {[...new Set(files.map(f => f.system))].map(system => (
          <li key={system} className="grid grid-cols-[112px_1fr] gap-3 border-t-[1.5px] border-silver py-3">
            <strong><System name={system} /></strong>
            <div className="flex flex-wrap gap-x-[18px] gap-y-1">{files.filter(f => f.system === system).map(f => <a key={f.kind} className={link} href={f.asset.browser_download_url}>{f.kind}</a>)}</div>
          </li>
        ))}
      </ul>
      <p><a className={`${link} ${withIcon}`} href={release.html_url}><FileText />Release notes</a>{sums && <> and <a className={`${link} ${withIcon}`} href={sums.browser_download_url}><ShieldCheck />checksums</a></>}</p>
    </>
  );
}

export function Step({ title, command }: { title: string; command: string }) {
  const [label, setLabel] = useState("Copy");
  async function copy() {
    try { await navigator.clipboard.writeText(command); setLabel("Copied"); }
    catch { setLabel("Copy failed"); }
    setTimeout(() => setLabel("Copy"), 1600);
  }
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 rounded-[14px] bg-snow px-[22px] py-[18px]">
      <div>
        <h4 className="text-[1.15rem] font-[650]">{title}</h4>
        <code className="mt-1 block font-mono text-[15px]/[1.6] wrap-anywhere">{command}</code>
      </div>
      <button aria-label={`${label}: ${title}`} onClick={copy} className="inline-flex min-w-[84px] items-center justify-center gap-1.5 rounded-lg bg-frost px-3.5 py-2 text-base font-semibold hover:bg-ink hover:text-snow">{label === "Copy" ? <Copy /> : label === "Copied" ? <Check /> : <X />}{label}</button>
    </li>
  );
}
