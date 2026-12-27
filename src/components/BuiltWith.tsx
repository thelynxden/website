import { BookOpen, GitCommitHorizontal } from "lucide-react";
import { button, GITHUB, Heading } from "./ui.tsx";

// Text only: Anthropic's trademark guidelines allow its logos only in materials it approved beforehand.
const roles = [
  ["The maintainer decides", "What Lynx should be, what comes next, and what ships."],
  ["Claude helps write", "The design, the compiler, the tools, the docs and this website."],
  ["Tests judge both", "Every change is checked on Windows, macOS and Linux before it counts as done."],
];
/** A real commit, as `git log` shows it. */
const COMMIT = "5da3e92";

export function BuiltWith() {
  return (
    <section id="built-with-ai" className="bg-snow py-[clamp(64px,8vw,110px)]">
      <div className="wrap grid items-center gap-x-16 gap-y-12 md:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <div>
          <Heading>Built with Claude Opus.</Heading>
          <p className="mt-5 max-w-[32em] text-xl/[1.45] text-slate">Lynx is written together with Claude Opus, AI models made by Anthropic. We say so openly, and the commits it helped with name the model.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={button("solid")} href={`${GITHUB}#built-with-ai`}><BookOpen />How we work</a>
            <a className={button()} href={`${GITHUB}/commits/main`}><GitCommitHorizontal />See the commits</a>
          </div>
        </div>
        <div className="grid gap-7">
          <figure className="min-w-0">
            <a href={`${GITHUB}/commit/${COMMIT}`} className="block rounded-[14px] bg-ink px-6 py-5 font-mono text-[14.5px]/[1.75] text-[#dfe3ee] hover:shadow-[0_0_0_3px_var(--color-eye)]">
              <span className="text-[#7cc8ff]">commit {COMMIT}</span>
              <span className="mt-2 block wrap-anywhere">Run tests from *_test.lynx files, and format nested lambdas in one pass</span>
              <span className="mt-3 block wrap-anywhere text-silver">Co-Authored-By: <b className="font-medium text-white">Claude Opus 5.6</b></span>
            </a>
            <figcaption className="mt-2 text-base text-slate">A commit in the Lynx repository</figcaption>
          </figure>
          <dl className="grid gap-4">
            {roles.map(([who, what]) => <div key={who}><dt className="font-[650]">{who}</dt><dd className="text-slate">{what}</dd></div>)}
          </dl>
        </div>
        <p className="text-base text-slate md:col-span-2">Lynx is an independent project. Anthropic doesn't sponsor or endorse it.</p>
      </div>
    </section>
  );
}
