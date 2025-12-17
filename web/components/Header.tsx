import Link from "next/link";

export default function Header() {
  return (
    <header className="container py-10 flex justify-between">
      <span className="font-medium">Davi</span>

      <nav className="flex gap-6 text-sm">
        <Link href="#projects">Projects</Link>
        <Link href="https://github.com/davimf721" target="_blank">
          GitHub
        </Link>
        <Link href="https://linkedin.com/in/seu-perfil" target="_blank">
          LinkedIn
        </Link>
      </nav>
    </header>
  );
}
