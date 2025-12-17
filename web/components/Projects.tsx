import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="text-center">Meus Projetos</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            className="card"
          >
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-neutral-600">{p.description}</p>
            <div className="mt-3 text-sm text-neutral-500">
              {p.stack.join(" · ")}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
