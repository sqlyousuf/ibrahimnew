/**
 * Builds the "This Week at Masjid Ibrahim" calendar: the Institute's
 * recurring programs (static, from site.ts) plus one-off/ad-hoc entries
 * managed through the /admin panel (stored in Workers KV, served by
 * worker/index.ts at /api/events), merged onto the next 7 days starting today — not a
 * fixed Sunday-Saturday week, which would show already-past days once the
 * week is partway through.
 *
 * Dates are stepped from the masjid's own calendar day (`getMasjidDateKey`,
 * already used by the prayer-times week-ahead logic) rather than the
 * server's or visitor's timezone, so "today" and "the next 7 days" always
 * match Spring, TX regardless of where this runs or who's viewing it.
 */

import { getMasjidDateKey } from "@/lib/prayerTimes";
import { featuredEvents, monthlyFliers, programs } from "@/lib/site";
import type { CalendarEvent, Flier } from "@/lib/site";

export type CalendarDisplayEntry = {
  key: string;
  title: string;
  time?: string;
  location?: string;
  description: string;
  flier?: Flier;
  link?: { label: string; href: string };
  kind: "program" | "event";
  /** Where "more info" should point, if anywhere. */
  href?: string;
};

export type CalendarDay = {
  /** YYYY-MM-DD at the masjid. */
  dateKey: string;
  /** e.g. "Friday" */
  weekdayLabel: string;
  /** e.g. "Sep" */
  monthLabel: string;
  /** e.g. "12" */
  dayNumber: string;
  isToday: boolean;
  entries: CalendarDisplayEntry[];
};

const DAY_MS = 86_400_000;

/** /admin (KV) entries plus the code-managed `featuredEvents`; KV wins on slug clashes. */
function withFeatured(calendarEvents: CalendarEvent[]): CalendarEvent[] {
  const slugs = new Set(calendarEvents.map((e) => e.slug));
  return [...calendarEvents, ...featuredEvents.filter((e) => !slugs.has(e.slug))];
}

export type ShowcaseFlier = {
  key: string;
  title: string;
  /** Short pill above the title: a date for one-off events, else "Weekly". */
  tag: string;
  /** e.g. "Every Sunday after Isha" or "7:00 PM". */
  schedule?: string;
  /** Second caption line, e.g. who it's for. */
  detail?: string;
  flier: Flier;
  link?: { label: string; href: string };
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function weeklyLabel(days: number[]): string {
  return days.length === 7 ? "Daily" : `Every ${days.map((d) => WEEKDAYS[d]).join(", ")}`;
}

/** "2026-12-18" -> "Fri, Dec 18" */
function shortDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Whether an event takes place on the given masjid date. */
function occursOn(event: CalendarEvent, dateKey: string, weekday: number): boolean {
  if (event.recurrence === "once") {
    return event.date <= dateKey && dateKey <= (event.endDate ?? event.date);
  }
  return (
    event.daysOfWeek.includes(weekday) &&
    (!event.startDate || event.startDate <= dateKey) &&
    (!event.endDate || dateKey <= event.endDate)
  );
}

/**
 * Everything with a flier, for the homepage flier rail (FlierShowcase.tsx):
 * upcoming one-off events and series that haven't started yet first (soonest
 * first — they're time-sensitive),
 * then the Institute programs, then admin-added weekly entries. Pass
 * `calendarEvents = []` before the live list has loaded to get just the
 * programs, which are static and safe to prerender.
 */
export function getFlierShowcase(
  calendarEvents: CalendarEvent[],
  referenceDate: Date = new Date(),
): ShowcaseFlier[] {
  const todayKey = getMasjidDateKey(referenceDate);
  const withFlier = withFeatured(calendarEvents).filter((e) => e.flier?.src);

  const upcoming = withFlier
    .flatMap((e): { start: string; item: ShowcaseFlier }[] => {
      const base = {
        key: `event-${e.slug}`,
        title: e.title,
        detail: e.audience ?? e.location,
        flier: e.flier!,
        link: e.link,
      };
      if (e.recurrence === "once") {
        if ((e.endDate ?? e.date) < todayKey) return [];
        const tag = e.endDate
          ? `${shortDate(e.date)} – ${shortDate(e.endDate)}`
          : shortDate(e.date);
        return [{ start: e.date, item: { ...base, tag, schedule: e.time } }];
      }
      if (!e.startDate || e.startDate < todayKey) return [];
      return [
        {
          start: e.startDate,
          item: {
            ...base,
            tag: `Starts ${shortDate(e.startDate)}`,
            schedule: [weeklyLabel(e.daysOfWeek), e.time].filter(Boolean).join(" · "),
          },
        },
      ];
    })
    .sort((a, b) => a.start.localeCompare(b.start))
    .map(({ item }) => item);

  const programFliers = programs.flatMap((p): ShowcaseFlier[] =>
    p.flier
      ? [
          {
            key: `program-${p.slug}`,
            title: p.name,
            tag: "Weekly",
            schedule: p.schedule,
            detail: p.audience,
            flier: p.flier,
          },
        ]
      : [],
  );

  const weekly = withFlier.flatMap((e): ShowcaseFlier[] =>
    e.recurrence === "weekly" &&
    (!e.startDate || e.startDate < todayKey) &&
    (!e.endDate || todayKey <= e.endDate)
      ? [
          {
            key: `event-${e.slug}`,
            title: e.title,
            tag: "Weekly",
            schedule: [weeklyLabel(e.daysOfWeek), e.time].filter(Boolean).join(" · "),
            detail: e.audience ?? e.location,
            flier: e.flier!,
            link: e.link,
          },
        ]
      : [],
  );

  const monthly = monthlyFliers
    .filter((m) => m.from <= todayKey && todayKey <= m.until)
    .map((m): ShowcaseFlier => ({
      key: `monthly-${m.slug}`,
      title: m.title,
      tag: m.tag,
      schedule: m.schedule,
      detail: m.detail,
      flier: m.flier,
    }));

  return [...upcoming, ...monthly, ...programFliers, ...weekly];
}

export function getWeekCalendar(
  calendarEvents: CalendarEvent[],
  referenceDate: Date = new Date(),
): CalendarDay[] {
  const todayKey = getMasjidDateKey(referenceDate);
  const [y, m, d] = todayKey.split("-").map(Number);
  const todayUTC = Date.UTC(y, m - 1, d);

  return Array.from({ length: 7 }, (_, i) => {
    const current = new Date(todayUTC + i * DAY_MS);
    const weekday = current.getUTCDay();
    const dateKey = [
      current.getUTCFullYear(),
      String(current.getUTCMonth() + 1).padStart(2, "0"),
      String(current.getUTCDate()).padStart(2, "0"),
    ].join("-");

    const entries: CalendarDisplayEntry[] = [];

    for (const program of programs) {
      const session = program.calendar.find((slot) => slot.daysOfWeek.includes(weekday));
      if (!session) continue;
      entries.push({
        key: `program-${program.slug}`,
        title: program.name,
        time: session.time,
        location: program.location,
        description: program.subtitle,
        flier: program.flier,
        kind: "program",
        href: `/institute#${program.slug}`,
      });
    }

    for (const event of withFeatured(calendarEvents)) {
      if (!occursOn(event, dateKey, weekday)) continue;
      entries.push({
        key: `event-${event.slug}`,
        title: event.title,
        time: event.time,
        location: event.location,
        description: event.description,
        flier: event.flier,
        link: event.link,
        kind: "event",
      });
    }

    return {
      dateKey,
      weekdayLabel: new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        timeZone: "UTC",
      }).format(current),
      monthLabel: new Intl.DateTimeFormat("en-US", {
        month: "short",
        timeZone: "UTC",
      }).format(current),
      dayNumber: String(current.getUTCDate()),
      isToday: dateKey === todayKey,
      entries,
    };
  });
}
