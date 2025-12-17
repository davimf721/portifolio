import { FaJava, FaRust, FaReact } from "react-icons/fa";
import { SiNextdotjs, SiTypescript } from "react-icons/si";

export default function Skills() {
  return (
    <section id="skills" className="section text-center">
      <h2>Skills</h2>
      <div className="flex justify-center gap-8 text-4xl text-neutral-700">
        <FaJava title="Java" />
        <FaRust title="Rust" />
        <SiNextdotjs title="Next.js" />
        <SiTypescript title="TypeScript" />
        <FaReact title="React" />
      </div>
    </section>
  );
}
