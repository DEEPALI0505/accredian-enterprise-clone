import { partnerMarks } from "@/lib/data";

export default function LogosStrip() {
  return (
    <section className="border-b border-line bg-ink/[0.02] py-10">
      <div className="container-page">
        <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-muted">
          Curriculum co-designed with
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {partnerMarks.map((mark) => (
            <li
              key={mark}
              className="font-display text-lg font-medium text-ink/50"
            >
              {mark}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
