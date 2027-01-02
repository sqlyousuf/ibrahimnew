import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PageTransition from "@/components/motion/PageTransition";
import { StarGlyph } from "@/components/Ornament";
import { site } from "@/lib/site";

// Short link: masjidibrahimspring.org/dawrah. Details are from the
// registration form itself; registration and payment happen on JotForm.
const FORM_URL = "https://pci.jotform.com/form/263606712697062";
const TITLE = "Winter Dawrah 2027 Registration Form";
const DESCRIPTION =
  "A two-day intensive at Masjid Ibrahim, January 16–17, 2027, studying Al-Manẓūmah al-Zamzamiyyah, a classical poem on the foundations of the Qur’anic sciences.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
};

const cardTitle =
  "mt-2 font-display text-[1.5rem] font-semibold leading-tight text-navy-900 sm:text-[1.75rem]";

function RegisterButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary w-full sm:w-auto ${className}`}
    >
      Register Now
    </a>
  );
}

const facts = [
  { label: "Dates", value: "Jan 16–17", note: "Saturday & Sunday, 2027" },
  { label: "Registration", value: "$15", note: "Early bird price, paid online when you register." },
];

const schedule = [
  ["Saturday, January 16", "4:00 PM – 7:30 PM"],
  ["Sunday, January 17", "2:00 PM – 7:30 PM"],
];

export default function DawrahPage() {
  return (
    <PageTransition>
      <PageHero
        arabic="الدورة"
        eyebrow="Winter Dawrah 2027"
        title="Foundations of the Qur’anic Sciences"
        description="A two-day intensive studying Al-Manẓūmah al-Zamzamiyyah. Registration is open."
        image="https://images.unsplash.com/photo-1703492897922-befb3b3d148c?auto=format&fit=crop&w=2000&q=80"
        imageAlt="An open Qur'an resting on a wooden stand"
        imagePosition="object-center"
      />

      <section className="section container-page max-w-5xl">
        {/* ------------------------------------------------ Key facts */}
        <Reveal className="grid gap-3 sm:grid-cols-2 sm:gap-5">
          {facts.map((f) => (
            <div key={f.label} className="card-dark px-5 py-4 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                {f.label}
              </p>
              <p className="mt-1 font-display text-[1.625rem] font-semibold leading-tight text-white sm:mt-2 sm:text-[1.75rem]">
                {f.value}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-cream-100/80">{f.note}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-6 text-center lg:mt-8">
          <RegisterButton />
        </Reveal>

        <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
          {/* ---------------------------------------------- About */}
          <Reveal className="card p-5 sm:p-7">
            <p className="section-eyebrow">The Text</p>
            <h2 className={cardTitle}>Al-Manẓūmah al-Zamzamiyyah</h2>
            <p className="mt-1 font-arabic text-xl text-gold-700" lang="ar" dir="rtl">
              الْمَنْظُومَةُ الزَّمْزَمِيَّةُ
            </p>
            <p className="mt-4 leading-relaxed text-navy-700">
              Explore the foundations of Tafs&#299;r through a classical poem
              covering 55 disciplines of Qur&rsquo;anic sciences. Through
              structured lessons and Q&amp;A sessions, the program aims to
              deepen your understanding of the Qur&rsquo;an.
            </p>
            <p className="mt-3 leading-relaxed text-navy-700">
              Taught by <strong className="text-navy-900">Dr. Mamdouh Mahmoud</strong>,
              Senior Imam. Open to students of knowledge and the wider community.
              Light snacks and dinner served both days.
            </p>
          </Reveal>

          {/* ---------------------------------------------- Schedule */}
          <Reveal delay={80} className="card p-5 sm:p-7">
            <p className="section-eyebrow">When &amp; Where</p>
            <h2 className={cardTitle}>Schedule</h2>
            <dl className="mt-4 divide-y divide-navy-900/10 text-navy-700">
              {schedule.map(([day, time]) => (
                <div key={day} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="leading-snug">{day}</dt>
                  <dd className="shrink-0 text-right font-semibold text-navy-900">{time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 rounded-xl bg-cream-100 p-4 text-sm leading-relaxed text-navy-700">
              <strong className="text-navy-900">Masjid Ibrahim</strong>
              <br />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${site.address.mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-gold-500/50 underline-offset-2 hover:text-gold-700"
              >
                {site.address.line1}, {site.address.line2}
              </a>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-navy-500">
              Attending one day only, or visiting from out of town and need
              accommodation? Let us know on the registration form.
            </p>
          </Reveal>
        </div>

        {/* ------------------------------------------------ Flier */}
        <Reveal className="mt-6 lg:mt-8">
          <Image
            src="/fliers/winter-dawrah-2027.jpg"
            alt="Winter Dawrah flier: a two-day intensive on Al-Manzumah al-Zamzamiyyah with Dr. Mamdouh Mahmoud, January 16th and 17th at Masjid Ibrahim, 5500 FM 2920, Spring, TX 77388. Light snacks and dinner both days. $15 early bird price."
            width={1200}
            height={1500}
            sizes="(min-width: 640px) 28rem, 100vw"
            className="mx-auto h-auto w-full max-w-md rounded-2xl shadow-soft"
          />
        </Reveal>

        {/* ------------------------------------------------ Register */}
        <Reveal className="mt-6 lg:mt-8">
          <div className="card-dark p-6 text-center sm:p-9">
            <StarGlyph className="mx-auto h-6 w-6 text-gold-300" />
            <h2 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight text-white sm:text-[2rem]">
              Reserve your seat
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-cream-100/80 sm:text-base">
              Early bird registration is $15 and takes a couple of minutes. Questions? Call
              the masjid office.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <RegisterButton />
              <a href={site.contact.phoneHref} className="btn-outline w-full sm:w-auto">
                Call {site.contact.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
