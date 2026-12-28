import type { Metadata } from "next";

// Short link: masjidibrahimspring.org/dawrah → the JotForm registration form.
// A page (not a bare 302) so link previews on WhatsApp, iMessage etc. show
// this title instead of JotForm's; people are sent on immediately by the
// meta refresh, with a button as a fallback.
const FORM_URL = "https://pci.jotform.com/form/263606712697062";
const TITLE = "Winter Dawrah 2027 Registration Form";

export const metadata: Metadata = {
  title: TITLE,
  description: "Register for the Masjid Ibrahim Winter Dawrah 2027.",
  robots: { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: "Register for the Masjid Ibrahim Winter Dawrah 2027.",
  },
};

export default function DawrahRedirect() {
  return (
    <section className="section container-page max-w-xl text-center">
      <meta httpEquiv="refresh" content={`0;url=${FORM_URL}`} />
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
        Masjid Ibrahim
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-navy-900 sm:text-4xl">
        {TITLE}
      </h1>
      <p className="mt-4 text-navy-700">Taking you to the registration form&hellip;</p>
      <a href={FORM_URL} className="btn-primary mt-6 w-full sm:w-auto">
        Open the registration form
      </a>
    </section>
  );
}
