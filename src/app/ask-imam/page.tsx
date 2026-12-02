import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PageTransition from "@/components/motion/PageTransition";
import { StarGlyph } from "@/components/Ornament";
import { site } from "@/lib/site";
import AskImamForm from "./AskImamForm";

export const metadata: Metadata = {
  title: "Ask the Imam",
  description:
    "Send a question to the Imam of Masjid Ibrahim in Spring, Texas — about worship, Islamic rulings, family, or our programs.",
};

export default function AskImamPage() {
  return (
    <PageTransition>
      <PageHero
        arabic="اسأل الإمام"
        eyebrow="Ask the Imam"
        title="Have a question?"
        description="Ask about salah, Islamic rulings, marriage and family, or our programs. Your question is sent privately and answered by email."
        image="https://images.unsplash.com/photo-1758618079913-b6b631637ad9?auto=format&fit=crop&w=2000&q=80"
        imageAlt="The dome and minaret of Masjid Ibrahim"
        imagePosition="object-center"
      />

      <section className="section container-page">
        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <AskImamForm />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-2">
            <div className="card-dark p-5 sm:p-7">
              <p className="section-eyebrow text-gold-300 before:bg-gold-400">
                Good to Know
              </p>
              <h2 className="mt-2 flex items-start gap-2.5 font-display text-[1.5rem] font-semibold leading-tight text-white sm:text-[1.75rem]">
                <StarGlyph className="mt-1 h-4 w-4 shrink-0 text-gold-300" />
                <span>Prefer to talk in person?</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream-100/80">
                You&rsquo;re welcome to speak with the Imam after any salah, or
                call the masjid office at{" "}
                <a href={site.contact.phoneHref} className="font-semibold text-gold-200 underline">
                  {site.contact.phone}
                </a>
                . For urgent matters, please call rather than use this form.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
