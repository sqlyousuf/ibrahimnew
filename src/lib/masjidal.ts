/**
 * Client for the masjid's live Salah (Adhan) and Iqamah times, whose source
 * of record is Masjidal.
 *
 * 1. Masjidal's official timings API (api.masjidal.com/timings), called
 *    straight from the browser with the masjid's frontend key. The key is
 *    public by design and only answers for the domains allowed for it in the
 *    Masjidal portal (masjidibrahimspring.org, americanwaqffoundation.org).
 * 2. If that fails (an outage, or the site opened on a domain the key
 *    doesn't allow, such as localhost), the
 *    Worker's /api/prayer-times, which reads Masjidal's embeddable widget
 *    (see worker/index.ts).
 *
 * Masjidal retired the keyless masjidal.com/api/v1/time/range feed the site
 * used before.
 */

import { site } from "./site";

const MASJIDAL_TIMINGS_URL = "https://api.masjidal.com/timings";
const FALLBACK_URL = "/api/prayer-times";

export type MasjidalDayTimings = {
  date: string;
  hijri_date: string;
  hijri_month: string;
  salah: {
    fajr: string;
    sunrise: string;
    zuhr: string;
    asr: string;
    maghrib: string;
    isha: string;
  };
  iqamah: {
    fajr: string;
    zuhr: string;
    asr: string;
    maghrib: string;
    isha: string;
    jummah1: string;
    jummah2: string;
    jummah3: string;
  };
};

type RangeResponse = {
  status?: string;
  data?: {
    salah?: Array<Record<string, string>>;
    iqamah?: Array<Record<string, string>>;
  };
};

/**
 * The feed writes "6:22AM" (and occasionally "1:30 PM"); the rest of the
 * site expects "6:22 AM". Non-times ("N/A", "") pass through untouched.
 */
function normalizeTime(value: string | undefined): string {
  const time = (value ?? "").trim();
  const match = time.match(/^(\d{1,2}:\d{2})\s*(AM|PM)$/i);
  return match ? `${match[1]} ${match[2].toUpperCase()}` : time;
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** "Friday, Jan 1, 2027" or "2027-01-01" -> "2027-01-01". Null if unparseable. */
function toDateKey(value: string | undefined): string | null {
  const text = (value ?? "").trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(text)) return text.slice(0, 10);
  const m = text.match(/([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/);
  const month = m ? MONTHS.indexOf(m[1].toLowerCase()) : -1;
  if (!m || month < 0) return null;
  return `${m[3]}-${String(month + 1).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

type OfficialResponse = {
  data?: {
    timings?: Array<{
      date?: string;
      hijri_date?: string;
      hijri_month?: string;
      salah?: Record<string, string>;
      iqamah?: Record<string, string>;
    }>;
  };
};

/** Masjidal's official timings API, with the frontend key. */
async function fetchOfficial(
  startDateKey: string,
  endDateKey: string,
): Promise<MasjidalDayTimings[] | null> {
  const res = await fetch(
    `${MASJIDAL_TIMINGS_URL}?start_date=${startDateKey}&end_date=${endDateKey}`,
    {
      headers: {
        Accept: "application/vnd.masjidal.com.v1+json",
        "x-api-key": site.masjidal.frontendKey,
      },
    },
  );
  if (!res.ok) return null;

  const body: OfficialResponse = await res.json();
  const days = (body.data?.timings ?? []).flatMap((day) => {
    const date = toDateKey(day.date);
    const s = day.salah ?? {};
    const iq = day.iqamah ?? {};
    if (!date || !s.fajr || !s.isha) return [];
    return [
      {
        date,
        hijri_date: day.hijri_date ?? "",
        hijri_month: day.hijri_month ?? "",
        salah: {
          fajr: normalizeTime(s.fajr),
          sunrise: normalizeTime(s.sunrise),
          zuhr: normalizeTime(s.zuhr),
          asr: normalizeTime(s.asr),
          maghrib: normalizeTime(s.maghrib),
          isha: normalizeTime(s.isha),
        },
        iqamah: {
          fajr: normalizeTime(iq.fajr),
          zuhr: normalizeTime(iq.zuhr),
          asr: normalizeTime(iq.asr),
          maghrib: normalizeTime(iq.maghrib),
          isha: normalizeTime(iq.isha),
          jummah1: normalizeTime(iq.jummah1),
          jummah2: normalizeTime(iq.jummah2),
          jummah3: normalizeTime(iq.jummah3),
        },
      },
    ];
  });
  // The board reads day 0 as today, so the range must start on it.
  return days[0]?.date === startDateKey ? days : null;
}

/**
 * Timings for a date range (inclusive), one entry per day in order: the
 * official API first, then the Worker's widget-based fallback. Returns null
 * only if both fail, rather than throwing, so an outage degrades to "times
 * unavailable" instead of a broken page.
 */
export async function fetchMasjidalRange(
  startDateKey: string,
  endDateKey: string,
): Promise<MasjidalDayTimings[] | null> {
  try {
    const official = await fetchOfficial(startDateKey, endDateKey);
    if (official) return official;
  } catch {
    // Fall through to the Worker.
  }
  return fetchFallback(startDateKey, endDateKey);
}

/** The Worker's /api/prayer-times (Masjidal's widget, re-served as JSON). */
async function fetchFallback(
  startDateKey: string,
  endDateKey: string,
): Promise<MasjidalDayTimings[] | null> {
  try {
    const res = await fetch(FALLBACK_URL);
    if (!res.ok) return null;

    const body: RangeResponse = await res.json();
    const salah = body.data?.salah;
    const iqamah = body.data?.iqamah;
    if (body.status !== "success" || !salah?.length || salah.length !== iqamah?.length) {
      return null;
    }

    // Keep only the requested range, matched by date, so a response cached
    // across midnight can't shift the days by one.
    const start = salah.findIndex((day) => day.date === startDateKey);
    if (start < 0) return null;
    const indexes = salah
      .map((_, i) => i)
      .filter((i) => i >= start && (salah[i].date ?? "") <= endDateKey);

    return indexes.map((i) => {
      const day = salah[i];
      const iq = iqamah[i];
      return {
        date: day.date,
        hijri_date: day.hijri_date,
        hijri_month: day.hijri_month,
        salah: {
          fajr: normalizeTime(day.fajr),
          sunrise: normalizeTime(day.sunrise),
          zuhr: normalizeTime(day.zuhr),
          asr: normalizeTime(day.asr),
          maghrib: normalizeTime(day.maghrib),
          isha: normalizeTime(day.isha),
        },
        iqamah: {
          fajr: normalizeTime(iq.fajr),
          zuhr: normalizeTime(iq.zuhr),
          asr: normalizeTime(iq.asr),
          maghrib: normalizeTime(iq.maghrib),
          isha: normalizeTime(iq.isha),
          jummah1: normalizeTime(iq.jummah1),
          jummah2: normalizeTime(iq.jummah2),
          jummah3: normalizeTime(iq.jummah3),
        },
      };
    });
  } catch {
    return null;
  }
}
