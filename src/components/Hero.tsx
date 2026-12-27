import { ArrowDown, CircleCheck, CircleX, Download as DownloadIcon, Undo2, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { prefersStill } from "../lib/motion.ts";
import type { Download } from "../lib/releases.ts";
import { Code, Line } from "./Code.tsx";
import { button } from "./ui.tsx";

const source = `class Player
{
    public string name = "Steve";
    public string? nickname = null;
}

string shout(Player player)
{
    return player.nickname.toUpperCase();
}

void main()
{
    println(shout(new Player()));
}`;
const PROBLEM = 8;
const mono = "font-mono text-[0.92em] text-white";

export function Hero({ download }: { download?: Download }) {
  return (
    <section id="top" className="wrap grid items-center gap-[clamp(40px,5vw,72px)] pt-[clamp(36px,9vh,110px)] pb-[clamp(20px,5vh,60px)] md:grid-cols-2">
      <div>
        <h1 className="display animate-focus text-[clamp(2.7rem,5vw,4.5rem)]">The language that sees null coming.</h1>
        <p className="mt-[26px] max-w-[26em] text-xl/[1.45] text-slate">Lynx compiles to native code. It reads like Java, is shaped like C#, and imports like JavaScript.</p>
        <div className="mt-[30px] flex flex-wrap gap-3">
          <a className={button("solid")} href={download?.asset.browser_download_url ?? "/download"}>
            <DownloadIcon />{download ? `Download for ${download.system}` : "Download Lynx"}
          </a>
          <a className={button()} href="#language"><ArrowDown />See the code</a>
        </div>
      </div>
      <Compiler />
    </section>
  );
}

/** The compiler finds a null, and one click fixes it. Messages and output are lynxc's own. */
function Compiler() {
  const [state, setState] = useState<"checking" | "error" | "fixed">("error");
  useEffect(() => {
    if (prefersStill()) return;
    setState("checking");
    const t = setTimeout(() => setState("error"), 1100);
    return () => clearTimeout(t);
  }, []);
  const line = state === "error"
    ? <><Line text="    return " /><span className="animate-underline bg-linear-to-r from-coral to-coral bg-[length:100%_2px] bg-bottom-left bg-no-repeat pb-[3px]">player.nickname</span><Line text=".toUpperCase();" /></>
    : state === "fixed"
      ? <><Line text="    return " /><span className="animate-mend rounded bg-eye/25 ring-3 ring-eye/25">(player.nickname <span className="tok-k">??</span> player.name)</span><Line text=".toUpperCase();" /></>
      : undefined;
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl bg-ink text-[#dfe3ee]">
      <Code src={source} replace={line ? { [PROBLEM]: line } : undefined} />
      <div aria-live="polite" className="grid min-h-44 items-center gap-x-5 gap-y-2 bg-coal px-6 py-4 text-base/[1.4] md:min-h-28 md:grid-cols-[1fr_auto]">
        {state === "checking" && <p>Checking</p>}
        {state === "error" && (
          <div className="animate-arrive">
            <p><CircleX className="mr-2 inline align-[-0.2em] text-coral" /><b className="font-[650] text-coral">Error E0136:</b> this value may be null: it is <code className={mono}>string?</code></p>
            <p className="mt-1 text-silver">Check it with <code className={mono}>!= null</code> first, or use <code className={mono}>?.</code>, <code className={mono}>??</code>, or <code className={mono}>!!</code></p>
          </div>
        )}
        {state === "fixed" && (
          <div className="animate-arrive">
            <p><CircleCheck className="mr-2 inline align-[-0.2em] text-eye" /><b className="font-[650]">It compiles.</b> Steve has no nickname, so his name is used.</p>
            <p className="mt-1 text-silver">Prints <code className={mono}>STEVE</code></p>
          </div>
        )}
        {state !== "checking" && (
          <button className={`${button("light")} justify-self-start`} onClick={() => setState(state === "error" ? "fixed" : "error")}>
            {state === "error" ? <><Wrench />Fix it</> : <><Undo2 />Undo</>}
          </button>
        )}
      </div>
    </div>
  );
}
