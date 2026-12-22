import type { Metadata } from "next";
import { UserCheck, ListChecks, Mail } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Coral Blue Data about B2B data, data services, or a custom project.",
};

export default async function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Less chasing. More closing."
        description="Right-fit accounts, current contacts, and records your team doesn't have to double-check, more time selling, less time sorting."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section bg-mist-50">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-xl font-semibold text-ink-900">Reach us</h2>
            <ul className="mt-6 space-y-5 text-sm">
              <ContactRow icon={UserCheck} label="How we respond">
                <span className="text-ink-800">
                  A specialist reviews every enquiry personally — no auto-reply, no sales queue. You&apos;ll hear back
                  within two business days, by email.
                </span>
              </ContactRow>
              <ContactRow icon={ListChecks} label="What to include">
                <span className="text-ink-800">
                  The more specific you are about the industries, roles, and volume you&apos;re targeting, the faster we
                  can tell you what&apos;s realistic.
                </span>
              </ContactRow>
              <ContactRow icon={Mail} label="Not ready for a form?">
                <span className="text-ink-800">
                  You&apos;d rather write directly to{" "}
                  <a href="mailto:support@coralbluedata.com" className="text-coral-700 hover:underline">
                    support@coralbluedata.com
                  </a>
                </span>
              </ContactRow>
            </ul>
          </div>

          <div className="rounded-3xl border border-mist-200 bg-white p-7 shadow-card md:p-10">
            <h2 className="text-xl font-semibold text-ink-900">Send an enquiry</h2>
            <p className="mt-2 text-sm text-mist-600">Fields marked * are required.</p>
            <div className="mt-6">
              <EnquiryForm source="contact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink-900 text-coral-400">
        <Icon className="h-4 w-4" />
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-wider text-mist-500">{label}</span>
        <span className="mt-0.5 block">{children}</span>
      </span>
    </li>
  );
}
