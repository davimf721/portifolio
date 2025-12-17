export default function Contact() {
  return (
    <section id="contact" className="section text-center">
      <h2>Vamos conversar?</h2>
      <p className="text-neutral-700">
        Me encontre no LinkedIn ou veja mais no GitHub.
      </p>

      <div className="mt-4 flex justify-center gap-6">
        <a href="https://github.com/davimf721" className="btn btn-primary">
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/seu-perfil"
          className="btn btn-primary"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
