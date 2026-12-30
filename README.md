# lynxlang.dev

The website of the [Lynx programming language](https://github.com/thelynxden/lynx), built with Vite, React, TypeScript and Tailwind CSS.

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # writes dist/, with the page prerendered
```

Every push to `main` is checked, built and published to <https://lynxlang.dev> by `.github/workflows/deploy.yml`.

- **Download button**: reads the newest full release of `thelynxden/lynx` from GitHub when the page opens. Publishing a release is enough; the site needs no change.
- **Benchmarks**: `src/data/benchmarks.ts` holds the numbers of five CI runs and says how to update them.
- **Code samples**: `src/data/samples.ts`. Run a sample with `lynxc` before changing its output.
- **Project file**: `src/components/ProjectFile.tsx`. Build a project with it before changing it.
- **Code signing**: when SignPath Foundation has accepted Lynx and the first signed release is out, set `SIGNED` in `src/data/signing.ts` to `true`.
