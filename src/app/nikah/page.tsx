import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PageTransition from "@/components/motion/PageTransition";
import { StarGlyph } from "@/components/Ornament";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nikah Services",
  description:
    "Requirements, fees and guidelines for a Nikah at Masjid Ibrahim in Spring, Texas — documents, Wali, witnesses, and how to book.",
};

// Content from the masjid's "Requirements for Nikah" sheet. Fees and
// conditions are kept word-for-word in meaning; only spelling is tidied.

const documents: ReactNode[] = [
  <>
    A copy of the <strong>court-issued Marriage License</strong> (front and
    back). The license must be at least <strong>72 hours old</strong> before the
    date of the Nikah, and the <strong>original</strong> is required on the day
    of the Nikah.
  </>,
  <>
    <strong>Valid photo IDs</strong> (e.g. driver&rsquo;s license) for the
    groom, the bride, <strong>two male witnesses</strong> (from either side) and
    the <strong>Wali</strong>.
  </>,
  <>
    If the Nikah is <strong>not performed by one of the masjid Imams</strong>, a
    copy of the driver&rsquo;s license or another photo ID of the person
    performing it.
  </>,
];

const guidelines: ReactNode[] = [
  <>No decorations or special arrangements are allowed in the masjid.</>,
  <>
    We keep segregation between men and women; the partition will not be
    removed.
  </>,
  <>Mixed-group video and photography is not allowed inside the masjid.</>,
  <>
    No food or drink is allowed inside the masjid except water bottles.
    Refreshments can be served outside.
  </>,
];

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-navy-700">
          <StarGlyph className="mt-1.5 h-3.5 w-3.5 shrink-0 text-gold-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Email that can wrap after the "@" instead of mid-word on phones. */
function Email({ address }: { address: string }) {
  const [user, domain] = address.split("@");
  return (
    <>
      {user}@<wbr />
      {domain}
    </>
  );
}

const cardTitle =
  "mt-2 font-display text-[1.5rem] font-semibold leading-tight text-navy-900 sm:text-[1.75rem]";

export default function NikahPage() {
  const email = site.contact.adminEmail;
  return (
    <PageTransition>
      <PageHero
        arabic="النكاح"
        eyebrow="Nikah Services"
        title="Getting married at Masjid Ibrahim"
        description="Our Imams are honored to officiate your Nikah. Here is everything you need to prepare."
        image="https://images.unsplash.com/photo-1758618079913-b6b631637ad9?auto=format&fit=crop&w=2000&q=80"
        imageAlt="The dome and minaret of Masjid Ibrahim"
        imagePosition="object-center"
      />

      <section className="section container-page max-w-5xl">
        {/* ------------------------------------------------ Key facts */}
        <Reveal className="grid gap-3 sm:grid-cols-3 sm:gap-5">
          <div className="card-dark px-5 py-4 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              Deadline
            </p>
            <p className="mt-1 font-display text-[1.625rem] font-semibold leading-tight text-white sm:mt-2 sm:text-[1.75rem]">
              7 days before
            </p>
            <p className="mt-1 text-sm leading-relaxed text-cream-100/80">
              All documents and the Nikah fee are due 7 days before the Nikah.
            </p>
          </div>
          <div className="card-dark px-5 py-4 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              Nikah Fee
            </p>
            <p className="mt-1 font-display text-[1.625rem] font-semibold leading-tight text-white sm:mt-2 sm:text-[1.75rem]">
              $300
            </p>
            <p className="mt-1 text-sm leading-relaxed text-cream-100/80">
              At Masjid Ibrahim. Elsewhere, the fee depends on distance.
            </p>
          </div>
          <div className="card-dark px-5 py-4 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              Recommended Times
            </p>
            <p className="mt-1 font-display text-[1.625rem] font-semibold leading-tight text-white sm:mt-2 sm:text-[1.75rem]">
              2:30 PM
            </p>
            <p className="mt-1 text-sm leading-relaxed text-cream-100/80">
              After Dhuhr, or on Fridays at 3:30 PM.
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
          {/* ---------------------------------------------- Documents */}
          <Reveal className="card p-5 sm:p-7">
            <p className="section-eyebrow">Step 1</p>
            <h2 className={cardTitle}>Required Documents</h2>
            <List items={documents} />
            <p className="mt-5 rounded-xl bg-cream-100 p-4 text-sm leading-relaxed text-navy-700">
              <strong className="text-navy-900">Sending documents:</strong>{" "}
              email them to{" "}
              <a
                href={`mailto:${email}?subject=Nikah%20Documents`}
                className="font-semibold text-navy-900 underline decoration-gold-500/50 underline-offset-2 hover:text-gold-700"
              >
                <Email address={email} />
              </a>{" "}
              or bring them in person.
            </p>
          </Reveal>

          {/* ---------------------------------------------- Wali */}
          <Reveal delay={80} className="card p-5 sm:p-7">
            <p className="section-eyebrow">The Wali</p>
            <h2 className={cardTitle}>Who Can Be the Wali</h2>
            <List
              items={[
                <>
                  The Wali should be the <strong>father of the bride</strong>.
                </>,
                <>
                  If the father is not available, a <strong>written approval</strong>{" "}
                  from the father, with a copy of his ID, is required.
                </>,
                <>
                  If the father is deceased, a <strong>close male relative</strong> of
                  the bride.
                </>,
              ]}
            />
          </Reveal>

          {/* ---------------------------------------------- Fees */}
          <Reveal className="card p-5 sm:p-7">
            <p className="section-eyebrow">Step 2</p>
            <h2 className={cardTitle}>Fees &amp; Payment</h2>
            <dl className="mt-4 divide-y divide-navy-900/10 text-navy-700">
              {[
                ["Nikah at Masjid Ibrahim", "$300"],
                ["Nikah at another location (by our Imam)", "Depends on distance"],
                ["Cleaning: more than 20 people with refreshments", "+ $75"],
                ["Cleaning: more than 100 people (two helpers)", "+ $150"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="leading-snug">{label}</dt>
                  <dd className="shrink-0 text-right font-semibold text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs leading-relaxed text-navy-500">
              Cleaning fees are paid along with the Nikah fee.
            </p>
            <p className="mt-5 rounded-xl bg-cream-100 p-4 text-sm leading-relaxed text-navy-700">
              <strong className="text-navy-900">Pay by Zelle</strong> to{" "}
              <span className="font-semibold text-navy-900">
                <Email address={site.donate.zelle} />
              </span>.
              In the memo, write <strong className="text-navy-900">&ldquo;Nikah &ndash; Groom&rsquo;s name&rdquo;</strong>.
            </p>
          </Reveal>

          {/* ---------------------------------------------- Guidelines */}
          <Reveal delay={80} className="card p-5 sm:p-7">
            <p className="section-eyebrow">In the Masjid</p>
            <h2 className={cardTitle}>Masjid Guidelines</h2>
            <List items={guidelines} />
          </Reveal>
        </div>

        {/* ------------------------------------------------ Questions */}
        <Reveal className="mt-6 lg:mt-8">
          <div className="card-dark p-6 text-center sm:p-9">
            <StarGlyph className="mx-auto h-6 w-6 text-gold-300" />
            <h2 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight text-white sm:text-[2rem]">
              Questions about your Nikah?
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-cream-100/80 sm:text-base">
              We&rsquo;re happy to help you plan. Call or email the masjid office.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={site.contact.phoneHref} className="btn-primary w-full sm:w-auto">
                Call {site.contact.phone}
              </a>
              <a
                href={`mailto:${email}?subject=Nikah%20Question`}
                className="btn-outline w-full sm:w-auto"
              >
                Email Us
              </a>
            </div>
            <p className="mt-4 text-sm text-cream-100/70">
              <Email address={email} />
            </p>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
