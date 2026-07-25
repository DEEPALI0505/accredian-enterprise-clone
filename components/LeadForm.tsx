"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      teamSize: (form.elements.namedItem("teamSize") as HTMLSelectElement)
        .value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please retry.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-support/30 bg-support/10 p-8 text-center">
        <p className="font-display text-xl font-semibold text-ink">
          Thanks — we've got it.
        </p>
        <p className="mt-2 text-sm text-muted">
          A member of the enterprise team will follow up within one business
          day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-primary underline underline-offset-4"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Full name
          </label>
          <input
            id="name"
            name="name"
            required
            type="text"
            placeholder="Jordan Rivera"
            className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Work email
          </label>
          <input
            id="email"
            name="email"
            required
            type="email"
            placeholder="jordan@company.com"
            className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-sm font-medium"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            required
            type="text"
            placeholder="Company name"
            className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>
        <div>
          <label
            htmlFor="teamSize"
            className="mb-1.5 block text-sm font-medium"
          >
            Team size to upskill
          </label>
          <select
            id="teamSize"
            name="teamSize"
            className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-primary"
          >
            <option>1–20</option>
            <option>21–100</option>
            <option>101–500</option>
            <option>500+</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          What are you trying to solve?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about the skill gap, timeline, or team you're planning for."
          className="w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm outline-none focus:border-primary"
        />
      </div>

      {status === "error" && (
        <p className="text-sm font-medium text-red-600">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-primary-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Sending…" : "Request a proposal"}
      </button>
    </form>
  );
}
