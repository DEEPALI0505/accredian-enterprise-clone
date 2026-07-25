import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="stories" className="bg-ink/[0.02] py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow mb-4">From L&amp;D leaders and CHROs</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Told in their own words.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-8"
            >
              <blockquote className="font-display text-lg italic leading-relaxed text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4 text-sm">
                <span className="block font-semibold text-ink">{t.name}</span>
                <span className="text-muted">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
