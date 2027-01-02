export const site = {
  name: "Masjid Ibrahim",
  tagline: "A Place of Worship, Learning, and Community",
  url: "https://masjidibrahimspring.org",
  address: {
    line1: "5500 Farm to Market 2920",
    line2: "Spring, TX 77388, USA",
    full: "5500 Farm to Market 2920, Spring, TX 77388, USA",
    mapsQuery: "5500+FM+2920+Rd+Spring+TX+77388",
  },
  contact: {
    phone: "+1 (832) 743-8303",
    phoneHref: "tel:+18327438303",
    adminEmail: "admin@masjidibrahimspring.org",
    imamEmail: "imam@masjidibrahimspring.org",
  },
  /**
   * Ask the Imam (/ask-imam): the on-site form emails `email` (through the
   * ASK_EMAIL binding in worker/index.ts + wrangler.jsonc). The Google Form and
   * WhatsApp Community Q&A group are offered alongside it.
   */
  askImam: {
    email: "imam@masjidibrahimspring.org",
    formUrl: "https://forms.gle/fBuWff4Vq3Rae3pw6",
    whatsappUrl: "https://chat.whatsapp.com/Iy7djXatTmf54vDBdgu8w0",
  },
  donate: {
    /** The registered nonprofit that receives donations. */
    nonprofit: { name: "American Waqf Foundation", ein: "84-2645759" },
    url: "https://payments.madinaapps.com/masjidibrahimtx",
    /** The "Donate via Zeffy" button on the Donate page. */
    zeffyUrl:
      "https://www.zeffy.com/en-US/donation-form/masjid-ibrahim-construction-phase-3-community-hall-wudu-area-restrooms",
    zelle: "admin@kleinislamiccenter.org",
    campaign: {
      name: "Construction Phase 3",
      description: "Masjid Extension & Classrooms",
      // Homepage "Donate to Construction" buttons go to MadinaApps.
      url: "https://payments.madinaapps.com/masjidibrahimtx",
    },
  },
  assistance: {
    /** Zakat / Sadaqah financial assistance application (PDF). */
    formUrl: "/forms/financial-assistance-form.pdf",
    /** Where the "Financial Aid" menu links point (the card on /contact). */
    formPageHref: "/contact#financial-assistance",
    zipCodes: ["77379", "77388", "77389", "77373", "77386"],
    /** Where applicants email the completed form and documents. */
    email: "admin@masjidibrahimspring.org",
  },
  masjidal: {
    /**
     * Masjidal's public ID for this masjid — the same one its embeddable
     * widgets use. The Worker's fallback reads the widget with it.
     */
    masjidId: "adJqxqAk",
    /**
     * Masjidal frontend key (msj_pk_): public by design, it only works from
     * the domains allowed for it in the Masjidal portal (Integrations → API
     * Keys: masjidibrahimspring.org and americanwaqffoundation.org). The
     * browser calls the official
     * timings API with it — see src/lib/masjidal.ts.
     */
    frontendKey: "msj_pk_52SkPssvQqbPQNefEYbpVhogSD98mrwiQL4ucUA5et4",
  },
  social: {
    youtube: "https://youtube.com/@masjidibrahimspring?si=kQO_mJbvC_37BC9f",
    /** Live/past broadcast streams tab, used by the header's "Watch Live" button. */
    youtubeLive: "https://www.youtube.com/@MasjidIbrahimSpring/streams",
    facebook: "https://www.facebook.com/KICMASJID",
    instagram: "https://www.instagram.com/masjid.ibrahim.spring.tx?igsh=NW51anNuZGcwdG9v",
    /** The official Masjid Ibrahim WhatsApp community (the /connect page). */
    whatsapp: "https://chat.whatsapp.com/Iy7djXatTmf54vDBdgu8w0",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/about#leadership", label: "Our Leadership" },
  { href: "/prayer-times", label: "Salah Times" },
  { href: "/institute", label: "Institute" },
  { href: "/events", label: "This Week" },
  { href: "/ask-imam", label: "Ask Imam" },
  { href: "/nikah", label: "Nikah" },
  // Gallery hidden until there are real photos — the page still exists at
  // /gallery (noindex); re-add { href: "/gallery", label: "Gallery" } here.
  { href: "/contact", label: "Contact" },
  { href: "/contact#financial-assistance", label: "Financial Aid" }, // = site.assistance.formPageHref
];

export const leadership: {
  name: string;
  role: string;
  bio: string[];
  /** Portrait in /public/leadership; leave out for a monogram panel instead. */
  image?: string;
}[] = [
  {
    name: "Imam Yousuf Ahmed",
    role: "Resident Imam",
    bio: [
      "Imam Yousuf Ahmed is a passionate and community-driven leader who began his journey in Islamic education by memorizing the Qur'an under the guidance of Mawlana Kashif Ahmed (Imam of Irving Masjid). He went on to complete the 'Alimiyyah program at the Institute of Islamic Education (IIE), receiving comprehensive training in classical Islamic sciences.",
      "Deeply invested in teaching, mentorship, and youth engagement, Imam Yousuf has served as an Imam, Islamic educator, and youth coordinator, connecting Islamic teachings to modern-day realities through impactful talks and educational programs in the greater Houston area for the past 7 years.",
      "Originally from Karachi, Pakistan, Imam Yousuf brings not only a commitment to spiritual growth, but also a warm and relatable personality. He enjoys meaningful community interaction and finds joy in helping others grow through faith and connection.",
    ],
    image: "/leadership/yousuf-ahmed.jpg",
  },
  {
    name: "Dr. Mamdouh Moustafa Mahmoud",
    role: "Senior Imam · Head of AQI Department, HQA Spring",
    bio: [
      "Al-Azhar graduate with a Ph.D. in Islamic Studies, focused on marriage and divorce.",
      "Holds several ijazahs (certifications) in the Qira'at of the Qur'an, books of Hadith, and many other traditional Islamic sciences.",
      "Texas mediator/arbitrator and public speaker, bringing decades of scholarship to the community.",
    ],
    image: "/leadership/mamdouh-mahmoud.jpg",
  },
  {
    name: "Shaykh Hamza Mehter",
    role: "Resident Scholar",
    bio: [
      "Shaykh Hamza Mehter was born in New York and completed his Ḥifẓ in Toronto, Canada, in 2004 and his ʿĀlimiyyah studies at Darul Uloom Azaadville, South Africa, in 2011.",
      "He served for over a decade as Imam and Resident Scholar at Masjid Al-Rahman in Richmond, California, where he also founded Universal Mercy, an Islamic educational organization. He subsequently served as Assistant Imam at the Islamic Center of Eastside and as a senior lecturer at Darul Uloom Seattle in Washington.",
      "Shaykh Hamza is passionate about Islamic education, community development, and nurturing a meaningful connection with the Qurʾān and Sunnah among Muslims of all ages.",
    ],
    // No photo, by Shaykh Hamza's own preference — keep the monogram panel.
  },
];

export const programs = [
  {
    slug: "maktab",
    name: "Quran Maktab",
    subtitle: "Evening Qur'an Class · Qaida · Nazira · Part-Time Hifz",
    audience: "Boys and girls, ages 5 and up",
    schedule: "Monday to Thursday, 5:30 PM – 7:30 PM",
    // Structured recurrence for the This Week calendar (0=Sun..6=Sat) — keep
    // in sync with `schedule` above, which is the human-readable version
    // used on the Institute page. One entry per distinct time slot.
    calendar: [{ daysOfWeek: [1, 2, 3, 4], time: "5:30 PM – 7:30 PM" }],
    location: "5500 FM 2920 Rd, Spring, TX 77388",
    description:
      "Three tracks: Qaida (learning to read Arabic), Nazira (reading the Qur'an with surah memorization), and Part-Time Hifz (memorization of the Qur'an). All tracks include monthly du'a memorization and Islamic Studies sessions.",
    supervisors: ["Ustadh Shaykh Yousuf Ahmed", "Ustadha Sajida Lashkarwala"],
    price: "$75/month (Qaida & Nazira) · $90/month (Part-Time Hifz) · $15 registration",
    cta: "Enroll Now",
    enrollUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfsdSi_SULF16vhWa4NVXXOv-LTksnqVphvah0gdSWqCMQ2Xw/viewform?usp=send_form",
    flier: {
      src: "/fliers/maktab-evening-quran-class.jpg",
      alt: "Masjid Ibrahim flier: Maktab Evening Qur'an Class, under the supervision of Shaykh Yousuf Ahmed and Ustadhah Sajida Lashkarwala. Program tracks: Qaida, learning to read Arabic; Nazira, reading Qur'an with surah memorization; Part-Time Hifz, memorization of Qur'an. All tracks include monthly du'a memorization and Islamic Studies sessions. Ages 5 and up, boys and girls. 5:30 PM to 7:30 PM, Monday to Thursday. Fees: Qaida and Nazira $75, Part-Time Hifz $90, registration $15. www.masjidibrahimtx.org. Phone (832) 743-8303.",
    },
    image:
      "https://images.unsplash.com/photo-1703492897922-befb3b3d148c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "afterschool-quran",
    name: "Afterschool Quran Program",
    subtitle: "Quran Memorization (Hifz)",
    audience: "Boys and girls, ages 8 and up",
    schedule: "Monday to Thursday, 3:30 PM – 5:30 PM · Saturday, 10:00 AM – 2:00 PM",
    calendar: [
      { daysOfWeek: [1, 2, 3, 4], time: "3:30 PM – 5:30 PM" },
      { daysOfWeek: [6], time: "10:00 AM – 2:00 PM" },
    ],
    location: "5500 FM 2920 Rd, Spring, TX 77388",
    description:
      "Begin your Quran memorization journey with experienced teachers: build a strong connection with the Qur'an, strengthen concentration and discipline, and grow in piety, good manners, and Islamic values. Spots are limited.",
    supervisors: ["Experienced teachers"],
    price: "$100/month · early bird & sibling discounts available",
    cta: "Register Today",
    enrollUrl: "https://tinyurl.com/hifdhibrahim",
    flier: {
      src: "/fliers/afterschool-quran-program.jpg",
      alt: "Masjid Ibrahim flier: Afterschool Quran Program. Begin your Quran memorization journey starting August 12th and be counted among the best of people: \"The best among you (Muslims) are those who learn the Qur'an and teach it\", Sahih al-Bukhari. Monday to Thursday 3:30 PM to 5:30 PM, and Saturday 10:00 AM to 2:00 PM. Taught by experienced teachers. Boys and girls, 8 and up. Fee $100 a month; early bird and sibling discounts available. Memorize, focus, character, reward. Register today at tinyurl.com/hifdhibrahim (QR code included); spots are limited. 5500 FM 2920 Rd, Spring, TX 77388. masjidibrahimspring.org. (832) 743-8303.",
    },
    image: "/fliers/afterschool-quran-program.jpg",
  },
  {
    slug: "wise",
    name: "WISE Sunday School",
    subtitle: "Weekend Islamic School Education",
    audience: "Children ages 5–12",
    schedule: "Sundays, 11:00 AM – 2:00 PM",
    calendar: [{ daysOfWeek: [0], time: "11:00 AM – 2:00 PM" }],
    location: "Masjid Ibrahim, 5500 Farm to Market 2920, Spring, TX 77388",
    description:
      "To nurture a love for Islam while building foundational knowledge in Quran, Islamic Studies, and Arabic in an engaging and developmentally appropriate manner.",
    price: "$50/month",
    cta: "Enroll Now",
    enrollUrl:
      "https://docs.google.com/forms/u/0/d/1YiDp7cjhhnoAUcP---u3n8nc6A82e3j1JdjW-QypSCk/viewform?edit_requested=true",
    image:
      "https://images.unsplash.com/photo-1684335269060-55d7440b5d8c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "ym-ibrahim",
    name: "YM Ibrahim",
    subtitle: "Youth Ministry for Brothers 13–25",
    audience: "Brothers ages 13–25",
    schedule: "Every Saturday from 3:30 PM",
    calendar: [{ daysOfWeek: [6], time: "From 3:30 PM" }],
    location: "5500 FM 2920, Spring, TX 77388 · 11815 Adel Rd, Houston, TX 77067",
    description:
      "Activities, halaqa, and food. For up-to-date locations and timings, join the WhatsApp group.",
    price: "Free",
    cta: "Join WhatsApp Group",
    enrollUrl: "https://chat.whatsapp.com/KjXpwInKxQiH6Ha6Z2Vr3O",
    flier: {
      src: "/fliers/ym-ibrahim.jpg",
      alt: "YM Ibrahim flier: for brothers 13 to 25. Join us for activities, halaqa, and food every Saturday from 3:30 PM at 5500 FM 2920, Spring, TX 77388. Includes a QR code to join the WhatsApp group.",
    },
    // A minaret against the sky, not a photo of the brothers themselves —
    // keeps the card generic/Islamic rather than tied to specific faces.
    image:
      "https://images.unsplash.com/photo-1755518346374-8698aef237b8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "alimiyyah",
    name: "Alimiyyah Program",
    subtitle: "With Hidayah Academy",
    audience:
      "Working professionals, corporate and business managers, executives, and college/university students",
    schedule:
      "Tuesday & Thursday, 6:00 PM – 9:00 PM · Sunday, 9:00 AM – 12:00 PM",
    calendar: [
      { daysOfWeek: [2, 4], time: "6:00 PM – 9:00 PM" },
      { daysOfWeek: [0], time: "9:00 AM – 12:00 PM" },
    ],
    location: "5500 FM 2920, Spring, TX 77388",
    description:
      "A classical 'Alimiyyah curriculum in partnership with Hidayah Academy, under the supervision of Hazrat Molana Shaykh Azhar Iqbal (Db). New registrations are open — contact the Masjid Ibrahim admin for admission and details.",
    supervisors: [
      "Sh Dr. Mamdouh Mahmoud",
      "Shaykh Yousuf Ahmed",
      "Mufti Abdullah Sajid",
      "Shaykh Muhammad Umar",
      "Hafiz Hamza Kasim",
    ],
    cta: "Call for Admission",
    flier: {
      src: "/fliers/alimiyyah.jpg",
      alt: "Hidayah Academy and Masjid Ibrahim flier: new registrations open for the Alimiyyah Program, specially for working professionals, corporate and business managers, executives, and college/university students. Teachers: Sh Dr. Mamdouh Mahmoud, Shaykh Yousuf Ahmed, Mufti Abdullah Sajid, Shaykh Muhammad Umar, Hafiz Hamza Kasim. Under the supervision of Hazrat Molana Shaykh Azhar Iqbal (Db). Classes started August 2026, Tuesday and Thursday 6 to 9 PM and Sunday 9 AM to 12 noon. Admission: Masjid Ibrahim admin, +1 (832) 743-8303. www.hidayah.edu.pk. 5500 FM 2920, Spring, TX 77388.",
    },
    image:
      "https://images.unsplash.com/photo-1753947127898-a11f139e9a67?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "beyond-the-recitation",
    name: "Beyond the Recitation",
    subtitle: "Weekly Tafsir & Reflection",
    audience: "Everyone",
    schedule: "Every Sunday after Isha",
    calendar: [{ daysOfWeek: [0], time: "After Isha" }],
    location: "5500 FM 2920, Spring, TX 77388",
    description:
      "A weekly Tafsir and reflection series exploring familiar verses recited in our daily prayers, uncovering their meanings, lessons, and relevance to our lives.",
    supervisors: ["Shaykh Yousuf Ahmed"],
    price: "Free",
    flier: {
      src: "/fliers/beyond-the-recitation.jpg",
      alt: "Masjid Ibrahim flier: Beyond the Recitation, a weekly Tafsir and reflection series exploring familiar verses recited in our daily prayers, uncovering their meanings, lessons, and relevance to our lives. With Shaykh Yousuf Ahmed, every Sunday after Isha. 5500 FM 2920, Spring, TX 77388. 832-743-8303. masjidibrahimspring.org.",
    },
    image:
      "https://images.unsplash.com/photo-1703492897922-befb3b3d148c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "gardens-of-the-righteous",
    name: "Gardens of the Righteous",
    subtitle: "Riyadus-Saliheen Study Circle",
    audience: "Everyone",
    schedule: "Every Sunday after Fajr",
    calendar: [{ daysOfWeek: [0], time: "After Fajr" }],
    location: "5500 FM 2920, Spring, TX 77388",
    description:
      "Join us on a journey through Riyadus-Saliheen, Imam an-Nawawi's beloved collection of hadith, studied alongside Shaykh Muhammad ibn Salih al-Uthaymeen's explanation.",
    supervisors: ["Sh Dr. Mamdouh Mahmoud"],
    price: "Free",
    flier: {
      src: "/fliers/gardens-of-the-righteous.jpg",
      alt: "Masjid Ibrahim flier: Join us on a journey through the Gardens of the Righteous with Sheikh Mamdouh Mahmoud. Pictured: the Sheikh and the book Explanation of Riyadus-Saliheen, Volume 1, by Sheikh Muhammad bin Salih al-Uthaymeen. Riyadus-Saliheen every Sunday after Fajr. 5500 FM 2920, Spring, TX 77388.",
    },
    image:
      "https://images.unsplash.com/photo-1577561426384-62154a1e9457?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "life-of-the-prophet",
    name: "The Life of the Prophet ﷺ",
    subtitle: "Weekly Seerah Series",
    audience: "Everyone",
    schedule: "Every Friday after Isha",
    calendar: [{ daysOfWeek: [5], time: "After Isha" }],
    location: "5500 FM 2920, Spring, TX 77388",
    description:
      "Learn his life. Deepen your love. Follow his example. A weekly journey through the Seerah of the Prophet ﷺ.",
    supervisors: ["Shaykh Hamza Mehter"],
    price: "Free",
    flier: {
      src: "/fliers/life-of-the-prophet.jpg",
      alt: "Masjid Ibrahim flier: Weekly Seerah Series, The Life of the Prophet, peace be upon him, with Shaykh Hamza Mehter. Every Friday after Isha, starting October 16, 2026. Learn his life. Deepen your love. Follow his example. 5500 FM 2920, Spring, TX 77388. 832-743-8303. masjidibrahimspring.org.",
    },
    image:
      "https://images.unsplash.com/photo-1758618079913-b6b631637ad9?auto=format&fit=crop&w=1200&q=80",
  },
];

// Administrative services alongside the youth/education programs above.
export const services: { slug: string; href?: string; name: string; description: string }[] = [
  {
    slug: "nikah",
    href: "/nikah",
    name: "Nikah Service",
    description:
      "Islamic marriage ceremonies officiated by our imams, with guidance through the process from start to finish.",
  },
  {
    slug: "financial-aid",
    href: "/contact#financial-assistance",
    name: "Financial Aid Application",
    description:
      "Support for community members facing financial hardship. Reach out to the masjid office to start an application.",
  },
];

export const testimonials = [
  {
    name: "Ahmed S.",
    quote:
      "The Sunday School and youth classes have been a blessing for my children. They not only learn Quranic teachings but also develop strong moral values that guide them in their daily lives.",
  },
  {
    name: "Omar R.",
    quote:
      "Masjid Ibrahim has been more than just a place of worship for me and my family. The knowledgeable teachers and engaging programs have helped us grow spiritually and strengthen our connection with Islam.",
  },
  {
    name: "Muhammad H.",
    quote:
      "From daily prayers to community events, Masjid Ibrahim has provided a space where I truly feel at home. The sense of brotherhood and support here is unmatched.",
  },
];

export type Flier = {
  src: string;
  alt: string;
  /**
   * Homepage cards crop fliers to 2:3. Set "contain" on wider (e.g. 4:5)
   * fliers whose text would be cut off at the sides.
   */
  fit?: "contain";
};

type CalendarEventBase = {
  slug: string;
  title: string;
  /** e.g. "7:00 PM – 8:30 PM" or "After Maghrib". */
  time?: string;
  location?: string;
  description: string;
  /**
   * The poster/flier graphic itself, if there is one — most entries won't
   * have one. `alt` should describe the flier's content in words (screen
   * readers can't read text baked into an image); title/time/description
   * carry that information as real text regardless, so nothing here is
   * image-only.
   */
  flier?: Flier;
  /** Who it's for; shown under the flier on the homepage instead of the location. */
  audience?: string;
  /** Sign-up link. Visitors on phones can't scan a QR code on their own screen. */
  link?: { label: string; href: string };
};

/** Repeats every week on the given days. */
type RecurringCalendarEvent = CalendarEventBase & {
  recurrence: "weekly";
  /** 0 = Sunday .. 6 = Saturday. */
  daysOfWeek: number[];
  /** First and last dates (ISO, inclusive) of a limited-run series. */
  startDate?: string;
  endDate?: string;
};

/** A single, specific-date happening. */
type OneOffCalendarEvent = CalendarEventBase & {
  recurrence: "once";
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Last day (ISO, inclusive) of a multi-day event. */
  endDate?: string;
};

/**
 * "This Week at Masjid Ibrahim" — one-off and ad-hoc-recurring entries for
 * the calendar (see WeekCalendar.tsx). The Institute's core programs
 * (`programs`, above) also appear on the calendar
 * automatically via their own `calendar` field — this type doesn't cover
 * them.
 *
 * Unlike the rest of this file, entries of this type are **not** stored
 * here in code — they live in Workers KV, managed through the /admin
 * panel (see worker/index.ts and src/app/admin/). This type is
 * still the shared shape both sides agree on:
 *
 * - `slug` — unique, kebab-case.
 * - `time` — a free-text display string, written the way a visitor should
 *   read it, not a machine format.
 * - `recurrence: "once"` + `date` (ISO YYYY-MM-DD) for a specific-date
 *   happening — it only shows on the week containing that date, and drops
 *   off on its own afterward.
 * - `recurrence: "weekly"` + `daysOfWeek` for anything recurring that isn't
 *   already one of the core programs above.
 * - `flier`'s `alt` must describe the flier in words — never a filename or
 *   generic placeholder, since screen readers can't read text baked into
 *   the image. Most entries won't have a flier at all, and that's fine.
 */
export type CalendarEvent = RecurringCalendarEvent | OneOffCalendarEvent;

/**
 * Special events kept here in code (alongside the /admin entries in KV) so
 * a flier can ship with a normal commit. They show on the homepage flier
 * rail until their date passes and on "This Week" during their week. If
 * /admin has an entry with the same slug, the /admin one wins.
 */
export const featuredEvents: CalendarEvent[] = [
  {
    slug: "art-of-quranic-recitation-2026",
    recurrence: "once",
    date: "2026-12-03",
    title: "The Art of Quranic Recitation",
    time: "After Isha · 7:30 PM",
    location: "Masjid Ibrahim, 5500 FM 2920, Spring, TX 77388",
    description:
      "An evening of Quranic recitation with Shaykh Ibrahim Bakeer, hosted by Shaykh Mamdouh Mahmoud. Refreshments will be served.",
    flier: {
      src: "/fliers/art-of-quranic-recitation.jpg",
      alt: "Masjid Ibrahim and Hamd flier: The Art of Quranic Recitation with Shaykh Ibrahim Bakeer, hosted by Shaykh Mamdouh Mahmoud, with photos of both shaykhs. Thursday, December 3rd, after Isha at 7:30 PM. Refreshments will be served. Masjid Ibrahim, 5500 FM 2920, Spring, TX 77388. masjidibrahimspring.org.",
    },
  },
  {
    slug: "father-son-lock-in-2026",
    recurrence: "once",
    date: "2026-12-04",
    title: "Father-Son Masjid Lock-In & Sirah Competition",
    time: "Isha to Fajr · 7:30 PM – 7:30 AM",
    location: "5500 FM 2920, Spring, TX 77388",
    description:
      "A night of faith, brotherhood and connection, starting after Isha with a Community & Kids Sirah Competition. Talks for parents and kids, joint and individual sessions, fireside bonding, games and activities. Dinner and a live breakfast served. Boys ages 9 and up; father-son attendance preferred; adult supervision and registration required.",
    flier: {
      src: "/fliers/father-son-lock-in.jpg",
      alt: "Masjid Ibrahim flier: Father-Son Masjid Lock-In, a night of faith, brotherhood and connection. After Isha: Community and Kids Sirah Competition. Friday, December 4, 2026, Isha to Fajr, 7:30 PM to 7:30 AM. Talks for parents and kids, joint and individual sessions, fireside bonding, games and activities. Dinner and live breakfast will be served. Ages 9 and up, boys only. Father-son attendance preferred; adult supervision and registration required. 5500 FM 2920, Spring, TX 77388. masjidibrahimspring.org.",
    },
  },
  {
    slug: "educational-open-house-2026",
    recurrence: "once",
    date: "2026-12-11",
    title: "Educational Open House",
    time: "After Isha · 7:30 PM",
    location: "Masjid Ibrahim, 5500 FM 2920, Spring, TX 77388",
    description:
      "Learn about our Maktab, After-School Qur'an, Part-Time 'Alim Program, women's and girls' programming, and daily halaqat.",
    flier: {
      src: "/fliers/educational-open-house.jpg",
      alt: "Masjid Ibrahim flier: Educational Open House. A hub of 'ilm for Houston and beyond, insha'Allah. Friday, December 11, 2026, 7:30 PM (after Isha). Maktab, After-School Qur'an, Part-Time 'Alim Program, Women's and Girls' Programming, Daily Halaqat. Masjid Ibrahim, 5500 FM 2920, Spring, TX 77388.",
      fit: "contain",
    },
  },
  {
    slug: "ramadan-ready-2026",
    recurrence: "weekly",
    daysOfWeek: [0],
    // Eight Sundays: Dec 13 through Jan 31.
    startDate: "2026-12-13",
    endDate: "2027-01-31",
    title: "Ramadan Ready",
    time: "10:00 AM – 11:00 AM",
    location: "Flex Room, Masjid Ibrahim, Spring, TX",
    audience: "8-week program for girls ages 10–15",
    description:
      "An 8-week program for girls ages 10–15: Stories of Our Pious Mothers and Perfecting Our Salah. In the Flex Room.",
    link: {
      label: "Register",
      href: "https://docs.google.com/forms/d/e/1FAIpQLScbJGn131S5fE-naTwFHngzc-K0S0TWR1a8lpoRzgFe8KpIHw/viewform",
    },
    flier: {
      src: "/fliers/ramadan-ready.jpg",
      alt: "Masjid Ibrahim flier: Ramadan Ready, an 8-week program for girls ages 10 to 15. Stories of Our Pious Mothers. Perfecting Our Salah. Sundays, 10:00 to 11:00 AM, starting December 13, 2026, in the Flex Room at Masjid Ibrahim, Spring, TX. Includes a QR code to register.",
      fit: "contain",
    },
  },
  {
    slug: "winter-intensive-holding-firm-2026",
    recurrence: "once",
    date: "2026-12-18",
    endDate: "2026-12-20",
    title: "Winter Intensive: Holding Firm",
    time: "Friday through Sunday morning",
    location: "5500 FM 2920, Spring, TX 77388",
    audience: "Open to the whole community · Overnight i'tikaf for brothers 16+ (registration required)",
    description:
      "Protecting Our Faith in Times of Trial: lessons from the four stories of Surah al-Kahf. Open to the whole community. Overnight i'tikaf for brothers 16+, registration required; call the masjid for details.",
    flier: {
      src: "/fliers/winter-intensive-holding-firm.jpg",
      alt: "Masjid Ibrahim Winter Intensive flier: Holding Firm, Protecting Our Faith in Times of Trial. Lessons from the Four Stories of Surah al-Kahf. December 18 to 20, 2026, Friday through Sunday morning. Faith Under Pressure, Wealth and Materialism, Knowledge and Trust, Power and Responsibility. With Mufti Abdulmannan Mulla, Hafiz Hamza Kasim, Shaykh Yousuf Ahmed, Mufti Abdullah Sajid, Shaykh Mamdouh Mahmoud, and Shaykh Hamza Mehter. Open to the whole community. Overnight I'tikaf for brothers 16 and up; registration required for overnight I'tikaf. 5500 FM 2920, Spring, TX 77388. 832-743-8303. masjidibrahimspring.org.",
      fit: "contain",
    },
  },
  {
    slug: "winter-dawrah-2027",
    recurrence: "once",
    date: "2027-01-16",
    endDate: "2027-01-17",
    title: "Winter Dawrah",
    time: "Sat 4:00 – 7:30 PM · Sun 2:00 – 7:30 PM",
    location: "Masjid Ibrahim, 5500 FM 2920, Spring, TX 77388",
    audience: "Students of knowledge and the wider community · $15 early bird",
    description:
      "Explore the foundations of Tafsīr through Al-Manẓūmah al-Zamzamiyyah, a classical poem covering 55 disciplines of Qur’anic sciences, with Dr. Mamdouh Mahmoud, Senior Imam. Light snacks and dinner both days.",
    link: { label: "Register", href: "/dawrah" },
    flier: {
      src: "/fliers/winter-dawrah-2027.jpg",
      alt: "Winter Dawrah flier from Masjid Ibrahim, Hamd Institute and the Institute of Quranic Sciences and Leadership: a two-day intensive on the sciences of tafsir through the classical poem Al-Manzumah al-Zamzamiyyah, taught by Dr. Mamdouh Mahmoud. January 16th and 17th at Masjid Ibrahim, 5500 FM 2920, Spring, TX 77388. Light snacks and dinner served on both days. $15 early bird price. masjidibrahimspring.org/dawrah.",
      fit: "contain",
    },
  },
];

/**
 * Month-at-a-glance calendar fliers for the homepage rail, shown from
 * `from` through `until` (ISO dates, masjid time).
 */
export const monthlyFliers: {
  slug: string;
  title: string;
  tag: string;
  from: string;
  until: string;
  schedule?: string;
  detail?: string;
  flier: { src: string; alt: string };
}[] = [
  {
    slug: "december-2026-calendar",
    title: "December 2026 Programs & Events",
    tag: "December",
    from: "2026-11-20",
    until: "2026-12-31",
    schedule: "Weekly programs, daily reminders & special events",
    detail: "Daily reminders Mon–Thu after Isha (7:30 PM)",
    flier: {
      src: "/fliers/december-2026-calendar.jpg",
      alt: "Masjid Ibrahim Upcoming Programs and Events, December 2026 calendar. Weekly programs: every Friday, Life of the Nabi with Shaykh Hamza Mehter, 7:30 PM; every Sunday after Fajr, Gardens of the Righteous with Shaykh Mamdouh Mahmoud, 6:05 AM; every Sunday after Isha, Beyond the Recitation with Shaykh Yousuf Ahmed, 7:30 PM. Daily reminders after Isha (7:30 PM): Monday, Question of the Week with Shaykh Yousuf Ahmed; Tuesday, Adab al Mufrad with Shaykh Hamza Mehter; Wednesday, Stories of the Sahaba with Hafiz Hamza Kasim; Thursday, Gems from the Quran with Shaykh Mamdouh Mahmoud. Special events: December 3, The Art of Quranic Recitation with Shaykh Ibrahim Bakeer, after Isha 7:30 PM; December 4, Sirah Kahoot Competition for the community and for kids, after Isha 7:30 PM; December 4, Masjid Ibrahim Annual Father Son Lock In, Isha 8:30 PM to Ishraq; December 11, Open House, educational offerings at Masjid Ibrahim, after Isha 7:30 PM; December 18 to 20, Winter Intensive, Holding Firm: Protecting our Faith in Times of Trial. @masjidibrahimspring on YouTube, Facebook and Instagram.",
    },
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1577561426384-62154a1e9457?auto=format&fit=crop&w=1200&q=80",
    alt: "Mosque interior with warm arches",
  },
  {
    src: "https://images.unsplash.com/photo-1742148534796-70b39f29bff6?auto=format&fit=crop&w=1200&q=80",
    alt: "Minaret silhouette at sunset",
  },
  {
    src: "https://images.unsplash.com/photo-1758618079913-b6b631637ad9?auto=format&fit=crop&w=1200&q=80",
    alt: "Mosque dome and minaret against the sky",
  },
  {
    src: "https://images.unsplash.com/photo-1761640864240-f793d7ec8348?auto=format&fit=crop&w=1200&q=80",
    alt: "Congregants praying together",
  },
  {
    src: "https://images.unsplash.com/photo-1703492897922-befb3b3d148c?auto=format&fit=crop&w=1200&q=80",
    alt: "Open Quran close up",
  },
  {
    src: "https://images.unsplash.com/photo-1755518346374-8698aef237b8?auto=format&fit=crop&w=1200&q=80",
    alt: "Mosque minaret against a pale sky",
  },
  {
    src: "https://images.unsplash.com/photo-1684335269060-55d7440b5d8c?auto=format&fit=crop&w=1200&q=80",
    alt: "Child studying and writing",
  },
  {
    src: "https://images.unsplash.com/photo-1753947127898-a11f139e9a67?auto=format&fit=crop&w=1200&q=80",
    alt: "Gilded columns and arches receding through a mosque colonnade",
  },
];
