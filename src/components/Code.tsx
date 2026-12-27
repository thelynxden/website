import type { CSSProperties, ReactNode } from "react";

const TOKEN = /(\/\/.*)|("(?:[^"\\]|\\.)*")|\b(class|struct|enum|import|from|public|private|return|switch|case|new|async|await|if|else|void|null|var|final|extends)\b|\b(string|integer|double|boolean|[A-Z][a-z]\w*|T)\b|\b(\d[\d.]*)\b|\b([a-z]\w*)(?=\()/g;

/** One line of Lynx, coloured. */
export function Line({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const m of text.matchAll(TOKEN)) {
    parts.push(text.slice(at, m.index), <span key={m.index} className={`tok-${"csktnf"[m.slice(1).findIndex(Boolean)]}`}>{m[0]}</span>);
    at = m.index + m[0].length;
  }
  return <>{parts}{text.slice(at)}</>;
}

interface Props { src: string; className?: string; wipe?: boolean; replace?: Record<number, ReactNode> }
export function Code({ src, className = "", wipe, replace }: Props) {
  return (
    <pre className={`overflow-x-auto py-6 font-mono text-[13px]/[1.65] md:text-[15px]/[1.65] ${className}`} tabIndex={0}>
      <code>
        {src.split("\n").map((line, i) => (
          <span key={i} className={`block min-h-[1.65em] w-max min-w-full px-[18px] md:px-6 ${wipe ? "animate-wipe" : ""}`} style={wipe ? { animationDelay: `${i * 12}ms` } as CSSProperties : undefined}>
            {replace?.[i] ?? <Line text={line} />}
          </span>
        ))}
      </code>
    </pre>
  );
}
