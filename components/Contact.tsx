import LeadForm from "./LeadForm";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container-page grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow mb-4">Let's talk</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Tell us about the team you're planning to upskill.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Share a few details and our enterprise team will follow up with a
            proposal scoped to your goals — no generic catalogue, no
            obligation.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-paper p-6 shadow-sm md:p-10">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
