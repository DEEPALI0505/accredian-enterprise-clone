export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 md:pt-24">
      <div className="container-page grid items-center gap-12 pb-16 md:grid-cols-[1.1fr_0.9fr] md:pb-24">
        <div>
          <p className="eyebrow mb-5">Enterprise upskilling, evidenced</p>
          <h1 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl">
            Upskill your workforce like it's a credential,{" "}
            <span className="italic text-primary">not a course.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted">
            Partner with IITs, IIMs, and global universities to build
            enterprise learning programs with live mentorship, measurable
            completion, and reportable ROI.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-primary-dark"
            >
              Request a proposal
            </a>
            <a
              href="#offerings"
              className="rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40"
            >
              See what's included
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 border-t border-line pt-6">
            <div>
              <p className="font-display text-2xl font-semibold">94%</p>
              <p className="text-xs text-muted">cohort completion</p>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <p className="font-display text-2xl font-semibold">500+</p>
              <p className="text-xs text-muted">industry mentors</p>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <p className="font-display text-2xl font-semibold">300+</p>
              <p className="text-xs text-muted">managers, 1 rollout</p>
            </div>
          </div>
        </div>

        {/* Signature element: a certificate seal, built from concentric
           rings + a rotating dashed ring, standing in for the accreditation
           theme rather than a generic dashboard screenshot. */}
        <div className="relative mx-auto flex h-72 w-72 items-center justify-center md:h-96 md:w-96">
          <div className="absolute inset-0 animate-[spin_40s_linear_infinite] rounded-full bg-seal-ring opacity-70" />
          <div className="absolute inset-6 rounded-full border border-ink/10 bg-paper" />
          <div className="absolute inset-14 rounded-full border-2 border-primary/20" />
          <div className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full bg-primary text-center text-paper shadow-xl md:h-56 md:w-56">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-light">
              Certified
            </span>
            <span className="mt-2 font-display text-3xl font-semibold md:text-4xl">
              A+
            </span>
            <span className="mt-2 max-w-[8rem] text-[11px] text-paper/70">
              Enterprise Learning Standard
            </span>
          </div>
        </div>
      </div>

      <div className="stitch-line w-full" />
    </section>
  );
}
