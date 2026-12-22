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
    "Send a question to the Imam of Masjid Ibrahim in Spring, Texas, and join our Ask the Imam WhatsApp group.",
};

export default function AskImamPage() {
  return (
    <PageTransition>
      <PageHero
        arabic="اسأل الإمام"
        eyebrow="Ask the Imam"
        title="Have a question?"
        description="Ask about salah, Islamic rulings, marriage and family, or anything else on your mind. Your question goes straight to the Imam."
        image="https://images.unsplash.com/photo-1758618079913-b6b631637ad9?auto=format&fit=crop&w=2000&q=80"
        imageAlt="The dome and minaret of Masjid Ibrahim"
        imagePosition="object-center"
      />

      <section className="section container-page">
        {/* Phones: the form comes first, other options below. Desktop: side by side. */}
        <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-3">
            <AskImamForm />
          </div>

          <Reveal delay={80} className="lg:col-span-2">
            <div className="card-dark p-5 sm:p-7">
              <p className="section-eyebrow text-gold-300 before:bg-gold-400">
                Other Ways
              </p>
              <h2 className="mt-2 flex items-start gap-2.5 font-display text-[1.5rem] font-semibold leading-tight text-white sm:text-[1.75rem]">
                <StarGlyph className="mt-1 h-4 w-4 shrink-0 text-gold-300" />
                <span>Join the Q&amp;A group</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream-100/80">
                The Imam also answers questions in the Q&amp;A group of our
                WhatsApp Community.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={site.askImam.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  Join the WhatsApp Group
                </a>
                <a
                  href={site.askImam.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full"
                >
                  Use the Google Form Instead
                </a>
              </div>

              <div className="mt-6 border-t border-gold-300/15 pt-5">
                <p className="text-sm leading-relaxed text-cream-100/80">
                  Prefer to talk in person? Speak with the Imam after any salah,
                  or call the masjid.
                </p>
                <a href={site.contact.phoneHref} className="btn-outline mt-3 w-full">
                  Call {site.contact.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
