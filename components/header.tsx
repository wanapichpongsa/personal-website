import Link from "next/link";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/wana-pichpongsa/" },
  { label: "GitHub", href: "https://github.com/wanapichpongsa" },
];

export function Header({ name, tagline }: { name: string; tagline: string }) {
  return (
    <header className="animate-rise px-5">
      <h1 className="text-xl font-medium tracking-tight">
        <Link href="/" className="transition-colors hover:text-muted">
          {name}
        </Link>
      </h1>
      <p className="mt-1 text-xl text-muted">{tagline}</p>
      <nav aria-label="Contact" className="mt-2 flex gap-4 text-lg">
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-muted"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
