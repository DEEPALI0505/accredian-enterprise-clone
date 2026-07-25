import { offerings } from "@/lib/data";

function OfferingCard({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-line bg-paper p-7 transition-colors hover:border-primary/40">
      <span className="font-mono text-xs text-accent-dark">{id}</span>
      <h3 className="mt-4 font-display text-xl font-semibold text-ink">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
    </div>
  );
}

export default function Offerings() {
  return (
    <section id="offerings" className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow mb-4">From curriculum to analytics</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Everything an L&amp;D team needs, in one operating system.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item) => (
            <OfferingCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
