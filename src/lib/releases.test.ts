import assert from "node:assert/strict";
import { test } from "node:test";
import { best, downloads, identify, type Release } from "./releases.ts";

const names = [
  "SHA256SUMS", "lynx-0.1.0-x86_64-pc-windows-msvc.zip", "lynx-0.1.0-windows-arm64-setup.exe", "lynx-0.1.0-windows-x64-setup.exe",
  "lynx-0.1.0-macos-x86_64.pkg", "lynx-0.1.0-macos-arm64.pkg", "lynx-0.1.0-1-x86_64.pkg.tar.zst", "lynx_0.1.0_arm64.deb", "lynx_0.1.0_amd64.deb",
  "lynx-0.1.0-1.x86_64.rpm", "lynx-0.1.0-x86_64-unknown-linux-gnu.tar.gz", "lynx-0.1.0-aarch64-apple-darwin.tar.gz",
];
const release: Release = { tag_name: "v0.1.0", html_url: "", assets: names.map(name => ({ name, size: 1, browser_download_url: name })) };
const pick = (ua: string, hint?: string) => best(downloads(release), identify(ua, hint))?.asset.name;

test("each system gets its own installer", () => {
  assert.equal(pick("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140", "x86"), "lynx-0.1.0-windows-x64-setup.exe");
  assert.equal(pick("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140", "arm"), "lynx-0.1.0-windows-arm64-setup.exe");
  assert.equal(pick("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605"), "lynx-0.1.0-macos-arm64.pkg");
  assert.equal(pick("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/140", "x86"), "lynx-0.1.0-macos-x86_64.pkg");
  assert.equal(pick("Mozilla/5.0 (X11; Linux x86_64) Firefox/140"), "lynx_0.1.0_amd64.deb");
  assert.equal(pick("Mozilla/5.0 (X11; Linux aarch64) Firefox/140"), "lynx_0.1.0_arm64.deb");
});
test("phones get no suggestion", () => {
  assert.equal(pick("Mozilla/5.0 (Linux; Android 16) Chrome/140 Mobile"), undefined);
  assert.equal(pick("Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) Safari"), undefined);
});
test("files a release doesn't have are left out", () => {
  assert.deepEqual(downloads({ ...release, assets: release.assets.slice(0, 2) }), []);
});
