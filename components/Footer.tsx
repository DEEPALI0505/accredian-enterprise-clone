import { footerColumns } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <span className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-accent text-xs font-mono font-semibold">
              AE
            </span>
            <span className="font-display text-lg font-semibold">
              Accredian Enterprise
            </span>
          </span>
          <p className="mt-4 max-w-xs text-sm text-paper/60">
            A partial clone built for a Full Stack Developer Intern
            assignment. Not affiliated with Accredian.
          </p>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#top"
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-paper/10 py-6">
        <p className="container-page text-xs text-paper/40">
          © {new Date().getFullYear()} Accredian Enterprise clone — built for
          an internship assignment.
        </p>
      </div>
    </footer>
  );
}
