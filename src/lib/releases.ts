export interface Asset { name: string; size: number; browser_download_url: string }
export interface Release { tag_name: string; html_url: string; assets: Asset[] }
export type System = "Windows" | "macOS" | "Linux";
export type Arch = "x64" | "arm";
export interface Visitor { system: System | null; arch: Arch }
export interface Download { system: System; arch: Arch; kind: string; asset: Asset }

export const RELEASES = "https://github.com/thelynxden/lynx/releases";

// The names that the lynx repository's installers/ scripts give their files, best choice first
const FILES: [System, Arch, RegExp, string][] = [
  ["Windows", "x64", /-windows-x64-setup\.exe$/, "x64 installer"],
  ["Windows", "arm", /-windows-arm64-setup\.exe$/, "ARM64 installer"],
  ["macOS", "arm", /-macos-arm64\.pkg$/, "Apple silicon"],
  ["macOS", "x64", /-macos-x86_64\.pkg$/, "Intel"],
  ["Linux", "x64", /[_.](amd64|x86_64)\.deb$/, "x64 .deb"],
  ["Linux", "x64", /[_.](amd64|x86_64)\.rpm$/, "x64 .rpm"],
  ["Linux", "x64", /-x86_64-unknown-linux-gnu\.tar\.gz$/, "x64 .tar.gz"],
  ["Linux", "arm", /[_.](arm64|aarch64)\.deb$/, "ARM64 .deb"],
  ["Linux", "arm", /[_.](arm64|aarch64)\.rpm$/, "ARM64 .rpm"],
  ["Linux", "arm", /-aarch64-unknown-linux-gnu\.tar\.gz$/, "ARM64 .tar.gz"],
];

export function downloads(release: Release): Download[] {
  return FILES.flatMap(([system, arch, pattern, kind]) => {
    const asset = release.assets.find(a => pattern.test(a.name));
    return asset ? [{ system, arch, kind, asset }] : [];
  });
}

export const best = (files: Download[], v: Visitor) => files.find(f => f.system === v.system && f.arch === v.arch);

/** `hint` is the browser's own architecture report, which Safari and Firefox don't give. */
export function identify(userAgent: string, hint?: string): Visitor {
  const system = /Android|iPhone|iPad/.test(userAgent) ? null
    : /Windows/.test(userAgent) ? "Windows"
    : /Mac/.test(userAgent) ? "macOS"
    : /Linux/.test(userAgent) ? "Linux" : null;
  if (hint) return { system, arch: hint === "arm" ? "arm" : "x64" };
  // Without a hint, a Mac is most likely Apple silicon: Intel Macs are no longer sold
  return { system, arch: system === "macOS" || /aarch64|arm64/i.test(userAgent) ? "arm" : "x64" };
}

interface UAData { getHighEntropyValues?(hints: string[]): Promise<{ architecture?: string }> }
export async function visitor(): Promise<Visitor> {
  const data = (navigator as Navigator & { userAgentData?: UAData }).userAgentData;
  const hint = await data?.getHighEntropyValues?.(["architecture"]).catch(() => undefined);
  return identify(navigator.userAgent, hint?.architecture);
}

/** The newest full release, or null when there is none. Prereleases don't count. */
export async function latest(): Promise<Release | null> {
  const r = await fetch("https://api.github.com/repos/thelynxden/lynx/releases/latest", { headers: { Accept: "application/vnd.github+json" } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  return r.json();
}
