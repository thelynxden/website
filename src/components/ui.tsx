import { useRef, type ComponentProps, type ReactNode } from "react";
import { useRise } from "../lib/motion.ts";

const looks = {
  outline: "shadow-[inset_0_0_0_1.5px_var(--color-ink)] hover:bg-ink hover:text-snow",
  solid: "bg-ink text-snow hover:bg-eye-deep",
  onInk: "shadow-[inset_0_0_0_1.5px_var(--color-silver)] hover:bg-snow hover:text-ink",
  light: "bg-snow text-ink hover:bg-eye",
};
const sizes = { sm: "px-4 py-1.5 text-base", md: "px-[22px] py-3", lg: "px-7 py-4 text-[1.2rem]" };
export function button(look: keyof typeof looks = "outline", size: keyof typeof sizes = "md") {
  return `inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-semibold no-underline transition-colors ${looks[look]} ${sizes[size]}`;
}

/** A link or label with an icon in front of it. */
export const withIcon = "inline-flex items-center gap-1.5 align-bottom";
export const link = "underline underline-offset-[0.2em]";
export const GITHUB = "https://github.com/thelynxden/lynx";
export const DISCORD = "https://discord.lynxlang.dev";
export const EXTENSION = "https://marketplace.visualstudio.com/items?itemName=thelynxden.lynxlang";
export const DOCS = "https://docs.lynxlang.dev";

/** A heading that comes into focus as it scrolls into view. */
export function Heading(props: ComponentProps<"h2">) {
  const ref = useRef<HTMLHeadingElement>(null);
  useRise(ref, 0.98, 0.66);
  return <h2 ref={ref} {...props} className="display sharpen text-[clamp(2.1rem,4.2vw,3.6rem)]" />;
}

export function SectionHead({ title, children, onInk }: { title: string; children: ReactNode; onInk?: boolean }) {
  return (
    <div className="mb-13 grid items-end gap-x-12 gap-y-5 md:grid-cols-[7fr_5fr]">
      <Heading>{title}</Heading>
      <p className={`max-w-[34em] ${onInk ? "text-silver" : "text-slate"}`}>{children}</p>
    </div>
  );
}

export function Brand({ label }: { label: string }) {
  return (
    <a href="/" aria-label={label} className="inline-flex shrink-0 items-center gap-2.5 text-[1.3rem] font-[750] tracking-[-0.03em] no-underline [font-stretch:116%]">
      <img src="/mark.png" alt="" width="34" height="35" />Lynx
    </a>
  );
}
