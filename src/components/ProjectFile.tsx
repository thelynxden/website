import { Code } from "./Code.tsx";
import { DOCS, Heading, link } from "./ui.tsx";

/** Den runs this file as it is: the build writes src/greeting.lynx first. */
const file = `import * as Files from "lynx:filesystem";

project {
    name = "hello"
    version = "0.1.0"
}

dependencies {
    text = "0.1.0"
}

task writeGreeting {
    before = build
    outputs = ["src/greeting.lynx"]

    run {
        // From here on, it's ordinary Lynx.
        string code = "export final string GREETING = \\"Hello!\\";";
        Files.write("src/greeting.lynx", code + "\\n");
    }
}

profile release {
    compiler.optimization = release
}`;

export function ProjectFile() {
  return (
    <section id="project-file" className="wrap grid items-center gap-14 pb-[clamp(80px,11vw,150px)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <Heading>One file builds it.</Heading>
        <p className="mt-[22px] max-w-[34em] text-slate">A project starts with a name and a version. Add packages, profiles and tasks when you need them. Tasks are written in Lynx, so there is no second language to learn.</p>
        <p className="mt-5 max-w-[34em] text-slate">Mistype a setting, and Den names the line and what you probably meant.</p>
        <p className="mt-5"><a className={link} href={`${DOCS}/project-file`}>How the project file works</a></p>
      </div>
      <figure className="on-light min-w-0 overflow-hidden rounded-[14px] bg-snow">
        <figcaption className="px-[18px] pt-5 font-mono text-[15px] text-slate md:px-6">project.lynxb</figcaption>
        <Code src={file} build />
      </figure>
    </section>
  );
}
