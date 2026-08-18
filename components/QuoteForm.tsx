"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";
import { projectTypes, site } from "@/lib/site";

const MAX_NAME = 80;
const MAX_EMAIL = 120;
const MAX_PHONE = 32;
const MAX_MESSAGE = 1200;

export function QuoteForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const project = String(data.get("project") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message || message.length > MAX_MESSAGE) {
      return;
    }

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Project: ${project}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Quote request — ${project || site.name}`,
    )}&body=${encodeURIComponent(body)}`;

    setOpened(true);
  }

  if (opened) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/3 p-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
          Quote request
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-white">
          Finish in your email app
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-400">
          A draft to {site.email} should be open. Send it from there — nothing
          was submitted on this page. If nothing opened, call or email us
          directly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a href={site.phoneHref} className="text-accent hover:text-white">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="text-accent hover:text-white">
            {site.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-white/10 bg-white/3 p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required maxLength={MAX_NAME} />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          maxLength={MAX_EMAIL}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone" name="phone" type="tel" maxLength={MAX_PHONE} />
        <label className="block">
          <span className="mb-2 block text-xs tracking-wide text-zinc-400 uppercase">
            Project
          </span>
          <select
            name="project"
            className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white outline-none focus:border-accent"
            defaultValue="Full vehicle wrap"
          >
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-xs tracking-wide text-zinc-400 uppercase">
          Tell us about the job
        </span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={MAX_MESSAGE}
          className="w-full resize-y rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white outline-none focus:border-accent"
          placeholder="Vehicle type, quantity, timeline, photos if you have them..."
        />
      </label>
      <Button type="submit">
        Open email draft
        <span aria-hidden>→</span>
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  maxLength,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs tracking-wide text-zinc-400 uppercase">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white outline-none focus:border-accent"
      />
    </label>
  );
}
