import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section id="outcomes" className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow mb-4">Outcomes, not vanity metrics</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Numbers L&amp;D leaders actually report upward.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-paper p-8">
              <p className="font-display text-4xl font-semibold text-primary">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
