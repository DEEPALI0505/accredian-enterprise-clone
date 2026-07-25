import { process } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ink py-20 text-paper md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-light">
            The rollout
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            A fixed sequence, from scoping call to reported ROI.
          </h2>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {process.map((item, index) => (
            <li key={item.step} className="relative pl-2">
              <div className="flex items-center gap-3">
                <span className="font-display text-3xl font-semibold text-accent-light">
                  {item.step}
                </span>
                {index < process.length - 1 && (
                  <span className="hidden h-px flex-1 bg-paper/20 md:block" />
                )}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/60">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
