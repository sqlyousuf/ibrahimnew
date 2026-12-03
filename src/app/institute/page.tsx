import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PageTransition from "@/components/motion/PageTransition";
import CinematicImage from "@/components/motion/CinematicImage";
import { StarGlyph } from "@/components/Ornament";
import { programs, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Institute",
  description:
    "Masjid Ibrahim Institute offers Quran Maktab, WISE Sunday School, YM Ibrahim, the Alimiyyah Program, and weekly Tafsir, Hadith, and Seerah series in Spring, Texas.",
};

function Detail({
  label,
  value,
  short = false,
}: {
  label: string;
  value: string;
  /** Short values (ages, tuition) pair up side by side on phones. */
  short?: boolean;
}) {
  return (
    // Stacks on phones (a fixed 96px label column left only ~190px for the
    // value at 375px) and becomes a two-column row from sm up.
    <div className={`sm:col-span-2 sm:flex sm:gap-4 ${short ? "" : "col-span-2"}`}>
      <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-gold-700 sm:w-24 sm:shrink-0 sm:pt-0.5">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm leading-relaxed text-navy-700 sm:mt-0 sm:flex-1">
        {value}
      </dd>
    </div>
  );
}

export default function InstitutePage() {
  return (
    <PageTransition>
      <PageHero
        arabic="المعهد"
        eyebrow="Masjid Ibrahim Institute"
        title="Nurturing Faith Through Education"
        description="Quran memorization, weekend school, youth mentorship, and classical Islamic studies for every stage of the journey."
        image="https://images.unsplash.com/photo-1703492897922-befb3b3d148c?auto=format&fit=crop&w=2000&q=80"
        imageAlt="An open Qur'an resting on a wooden stand"
        imagePosition="object-center"
      />

      <section className="container-page max-w-3xl pb-10 pt-14 text-center sm:pb-12 sm:pt-20 lg:pt-24">
        <Reveal>
          <p className="section-eyebrow justify-center">Our Programs</p>
          <h2 className="mt-3 font-display text-display-md font-semibold text-navy-900">
            Paths of Learning
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-navy-700">
            Whether your child is beginning to read the Qur&apos;an, your
            teenager is looking for brotherhood and purpose, or you want to
            study the deen more deeply yourself, the Masjid Ibrahim Institute
            has a program built for you.
          </p>
        </Reveal>
      </section>

      <section className="container-page max-w-6xl space-y-8 pb-16 sm:space-y-12 sm:pb-20 lg:space-y-16 lg:pb-28">
        {programs.map((program, i) => (
          <Reveal key={program.slug}>
            <article id={program.slug} className="scroll-mt-28 panel grid items-center overflow-hidden lg:grid-cols-2">
              <div
                className={`relative aspect-[16/10] w-full sm:aspect-[2/1] lg:aspect-auto lg:h-full lg:min-h-[24rem] ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <CinematicImage
                  src={program.image}
                  alt={`${program.name} at Masjid Ibrahim`}
                  speed={0.15}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/25 to-transparent lg:hidden"
                />
              </div>

              <div className="p-6 sm:p-8 lg:p-12">
                <p className="section-eyebrow">{program.subtitle}</p>
                <h3 className="mt-3 flex items-start gap-3 font-display text-display-sm font-semibold text-navy-900">
                  <StarGlyph className="mt-1 h-5 w-5 shrink-0 text-gold-500" />
                  <span>{program.name}</span>
                </h3>

                {program.description && (
                  <p className="mt-4 leading-relaxed text-navy-700">
                    {program.description}
                  </p>
                )}

                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-navy-900/[0.07] pt-5 sm:block sm:space-y-4">
                  <Detail label="Ages" value={program.audience} short={program.audience.length <= 28} />
                  {program.price && (
                    <Detail label="Tuition" value={program.price} short />
                  )}
                  <Detail label="Schedule" value={program.schedule} />
                  <Detail label="Location" value={program.location} />
                  {program.supervisors && (
                    <Detail
                      label="Teachers"
                      value={program.supervisors.join(", ")}
                    />
                  )}
                </dl>

                {/* One full-width primary action on phones, with the two
                    secondary actions sharing a compact row beneath it —
                    three stacked 52px pills made every card a long scroll. */}
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <a
                    href={program.enrollUrl ?? site.contact.phoneHref}
                    target={program.enrollUrl ? "_blank" : undefined}
                    rel={program.enrollUrl ? "noopener noreferrer" : undefined}
                    className="btn-primary"
                  >
                    {program.cta ?? "Contact Us"}
                  </a>
                  <div
                    className={`grid gap-2.5 sm:flex sm:gap-4 ${
                      program.flier ? "grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {program.flier && (
                      <a
                        href={program.flier.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-navy btn-compact sm:min-h-[3.25rem]"
                      >
                        View Flier
                      </a>
                    )}
                    <Link
                      href="/ask-imam"
                      className="btn-outline-navy btn-compact sm:min-h-[3.25rem]"
                    >
                      Ask a Question
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="section-tight relative overflow-hidden bg-cream-200">
        <div className="container-page relative max-w-4xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow justify-center">Additional Services</p>
            <h2 className="mt-3 font-display text-display-sm font-semibold text-navy-900">
              Beyond the Classroom
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 80} className="h-full">
                <div className="card h-full p-6 sm:p-7">
                  <StarGlyph className="h-5 w-5 text-gold-500" />
                  <h3 className="mt-3 font-display text-[1.5rem] font-semibold leading-tight text-navy-900">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-700">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {service.href && (
                      <Link
                        href={service.href}
                        className="link-underline inline-block text-sm font-semibold text-navy-900"
                      >
                        {service.slug === "nikah" ? "Requirements & fees" : "Learn more"} &rarr;
                      </Link>
                    )}
                    <a
                      href={site.contact.phoneHref}
                      className="link-underline inline-block text-sm font-semibold text-gold-700"
                    >
                      Call {site.contact.phone}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
