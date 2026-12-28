import Link from "next/link";

const links = [
  { href: "/", rotulo: "Início" },
  { href: "/trilha", rotulo: "Trilha" },
  { href: "/conexoes", rotulo: "Conexões" },
  { href: "/glossario", rotulo: "Glossário" },
  { href: "/radar", rotulo: "Radar" },
  { href: "/recursos", rotulo: "Recursos" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-noite-700 bg-noite-900/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="text-lg font-black tracking-tight text-fenix-500">
          FÊNIX<span className="text-stone-100">46</span>
        </Link>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-stone-400 transition-colors hover:text-fenix-400"
            >
              {l.rotulo}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
