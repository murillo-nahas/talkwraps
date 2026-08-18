import type { Metadata } from "next";
import { ContactList } from "@/components/ContactList";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a free wrap quote in Jacksonville, FL. Call, email, or send a project brief.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you want on the road."
        description="Send a brief, a few photos, and a timeline. We will come back with a quote — no pressure, no runaround."
      />

      <PageShell className="grid gap-8 pb-8 lg:grid-cols-[0.8fr_1.2fr]">
        <ContactList title="TalkWraps" variant="stack" />
        <QuoteForm />
      </PageShell>
    </>
  );
}
