import { Blocks, Cpu, Package, Plug, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";
import { SIGNED } from "../data/signing.ts";
import { Latest, Step, steps, System, type ReleaseState } from "./Download.tsx";
import { button, DOCS, EXTENSION, GITHUB, link } from "./ui.tsx";

const PEOPLE = "https://github.com/orgs/thelynxden/people";
const mono = "rounded-[5px] bg-snow/70 px-1.5 py-0.5 font-mono text-[0.9em]";

const systems = [
  {
    name: "Windows", needs: "Windows 10 or 11, x64 or ARM64",
    install: <>Run the <code className={mono}>.exe</code> setup. It installs for you alone or for everyone, and adds Lynx to your <code className={mono}>Path</code>.</>,
    linker: <>Build Tools for Visual Studio with the "Desktop development with C++" workload, or Clang.</>,
    remove: <>Settings, Apps, Installed apps, Lynx.</>,
  },
  {
    name: "macOS", needs: "Apple silicon or Intel",
    install: <>Open the <code className={mono}>.pkg</code>. It installs to <code className={mono}>/usr/local/lynx</code>.</>,
    linker: <>Xcode Command Line Tools: <code className={mono}>xcode-select --install</code></>,
    remove: <><code className={mono}>sudo /usr/local/lynx/uninstall.sh</code></>,
  },
  {
    name: "Linux", needs: "x64 or ARM64, with glibc 2.35 or newer",
    install: <>Install the <code className={mono}>.deb</code> or <code className={mono}>.rpm</code> with your package manager, or unpack the <code className={mono}>.tar.gz</code> and run <code className={mono}>./install.sh</code>.</>,
    linker: <>GCC or Clang. The packages install one if it is missing.</>,
    remove: <>Remove the <code className={mono}>lynx</code> package, or run <code className={mono}>./install.sh --uninstall</code>.</>,
  },
];

export function DownloadPage({ state }: { state: ReleaseState }) {
  return (
    <div className="wrap pt-[clamp(36px,8vh,90px)] pb-[clamp(80px,10vw,130px)]">
      <div className="grid gap-x-14 gap-y-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h1 className="display animate-focus text-[clamp(2.7rem,5vw,4.5rem)]">Download Lynx.</h1>
          <p className="mt-6 text-xl/[1.45] text-slate">One download has everything: the compiler, the package manager, the standard library and editor support.</p>
        </div>
        <div aria-live="polite" className="grid content-start justify-items-start gap-[18px] rounded-2xl bg-snow p-[clamp(22px,3vw,36px)] [&>p]:max-w-[34em] [&>p]:text-slate"><Latest state={state} /></div>
      </div>

      <Section title="What you get">
        <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {[
            [<Cpu key="c" />, "lynxc", "The compiler. Turns Lynx programs into native executables."],
            [<Package key="d" />, "den", "The package manager and build tool. Creates projects, builds them, runs their tests and fetches their dependencies."],
            [<RefreshCw key="u" />, "lynxup", "The updater. lynxup update installs the newest Lynx the way you installed this one."],
            [<Plug key="l" />, "lynx-lsp", "The language server. Gives editors errors, completion and navigation, as in the VS Code extension."],
          ].map(([icon, name, text]) => <div key={name as string}><dt className="flex items-center gap-2 font-mono text-[1.15rem] font-medium">{icon}{name}</dt><dd className="mt-1 text-slate">{text}</dd></div>)}
        </dl>
      </Section>

      <Section title="Install and remove">
        <div className="grid gap-5 md:grid-cols-3">
          {systems.map(s => (
            <section key={s.name} className="rounded-[14px] bg-snow p-6">
              <h3 className="text-[1.35rem] font-[650]"><System name={s.name} /></h3>
              <p className="text-base text-slate">{s.needs}</p>
              {([["Install", s.install], ["To link programs", s.linker], ["Remove", s.remove]] as [string, ReactNode][]).map(([title, text]) => (
                <div key={title} className="mt-4"><h4 className="font-semibold">{title}</h4><p className="text-base text-slate [&_code]:bg-frost [&_code]:wrap-anywhere">{text}</p></div>
              ))}
            </section>
          ))}
        </div>
      </Section>

      <Section title="Set up your editor">
        <p>The VS Code extension shows errors as you type, completes names, formats files, and runs and debugs programs. In VS Code, search for <strong className="text-ink">Lynxlang Den Tools</strong>, or run this:</p>
        <ol className="max-w-[820px] text-ink"><Step title="Install the extension" command="code --install-extension thelynxden.lynxlang" /></ol>
        <p><a className={button()} href={EXTENSION}><Blocks />Open it in the Marketplace</a></p>
      </Section>

      <Section title="Check your download">
        <p>Every release has a <code className={mono}>SHA256SUMS</code> file. Compare its line for your file with what your computer says:</p>
        <ul className="grid gap-2">
          <li><System name="Windows" />: <code className={mono}>certutil -hashfile FILE SHA256</code></li>
          <li><System name="macOS" />: <code className={mono}>shasum -a 256 FILE</code></li>
          <li><System name="Linux" />: <code className={mono}>sha256sum FILE</code></li>
        </ul>
      </Section>

      <Section title="Build it from source">
        <p>You need Git, Rust and a C compiler: Clang, GCC or MSVC. The <a className={link} href={`${DOCS}/install`}>install guide</a> has the details.</p>
        <ol className="grid max-w-[820px] gap-3.5 text-ink">{steps.map(([title, command]) => <Step key={title} title={title} command={command} />)}</ol>
      </Section>

      <Section title="Code signing policy" id="code-signing">
        {SIGNED
          ? <p>Free code signing provided by <a className={link} href="https://about.signpath.io">SignPath.io</a>, certificate by <a className={link} href="https://signpath.org">SignPath Foundation</a>.</p>
          : <p>Lynx is preparing to apply for free code signing provided by <a className={link} href="https://about.signpath.io">SignPath.io</a>, with a certificate by <a className={link} href="https://signpath.org">SignPath Foundation</a>. <strong className="text-ink">Releases are not signed yet</strong>, so Windows may warn you before it runs the setup.</p>}
        <p>It covers the Windows programs and installers of the whole project: the Lynx compiler and language server, and Den. They are built from <a className={link} href={GITHUB}>the public source</a> by GitHub Actions, never on a personal computer.</p>
        <ul className="grid gap-2">
          <li>Committers and reviewers: <a className={link} href={PEOPLE}>members of The Lynx Den</a></li>
          <li>Approvers, who approve every signing request by hand: <a className={link} href={`${PEOPLE}?query=role%3Aowner`}>owners of The Lynx Den</a></li>
        </ul>
        <h3 className="mt-4 text-[1.25rem] font-[650] text-ink">Privacy</h3>
        <p>This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.</p>
        <p>The compiler does not use the network. Den does only to fetch the packages your project depends on or to publish yours, and it contacts only the registry or Git repository you chose.</p>
      </Section>
    </div>
  );
}

function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-[clamp(56px,7vw,96px)] grid gap-4 [&>ol]:mt-2 [&>p]:max-w-[42em] [&>p]:text-slate [&>ul]:text-slate">
      <h2 className="display mb-2 text-[clamp(1.8rem,3vw,2.6rem)]">{title}</h2>
      {children}
    </section>
  );
}
