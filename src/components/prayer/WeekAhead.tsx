"use client";

import { usePrayerData } from "@/lib/liveData";

/** Drops the AM/PM suffix (used on phones, where every column is tight). */
function short(time: string): string {
  return time.replace(/\s?[AP]M$/i, "");
}

/** Published time, or null for Masjidal's "" / "N/A" placeholders. */
function published(time: string | undefined): string | null {
  return time && time !== "N/A" ? time : null;
}

/** One time, written short on phones and in full from sm up. */
function Time({ value }: { value: string }) {
  return (
    <>
      <span className="sm:hidden">{short(value)}</span>
      <span className="hidden sm:inline">{value}</span>
    </>
  );
}

/**
 * Iqamah (jamaat) and Adhan times for the six days after today, from the
 * same Masjidal response as the board above. Renders nothing until the data is in (it's
 * below the fold, so there's nothing to hold space for).
 */
export default function WeekAhead() {
  const data = usePrayerData();
  const week = data?.week ?? [];
  if (week.length === 0) {
    // Holds the top of the Salah Times page while Masjidal loads.
    return <div aria-hidden="true" className="min-h-[28rem]" />;
  }

  return (
    <section id="week" className="scroll-mt-28">
      <p className="section-eyebrow flex justify-center">Jamaat Times</p>
      {/* The Salah Times page has no banner, so this is its page title. */}
      <h1 className="mt-3 text-center font-display text-display-sm font-semibold text-navy-900">
        This Week&apos;s Salah Times
      </h1>
      <p className="measure mx-auto mt-3 text-center text-sm leading-relaxed text-navy-700/90">
        Jamaat (iqamah) times for today and the next six days, with the
        adhan time underneath.
      </p>
      <p className="mt-3 flex items-center justify-center gap-4 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-navy-500">
        <span className="flex items-center gap-1.5">
          <span className="text-sm font-bold normal-case tracking-normal text-navy-900">6:00</span>
          Iqamah
        </span>
        <span className="flex items-center gap-1.5">
          <span className="text-xs normal-case tracking-normal text-navy-500">5:45</span>
          Adhan
        </span>
      </p>

      {/* Fits a 375px phone with all five salah visible, so nobody has to
          discover a sideways swipe. On phones the AM/PM suffix is dropped
          (Fajr is always morning, the rest afternoon/evening) and the day
          stacks over its date; from sm up the full strings return. */}
      <div className="mt-6 overflow-hidden rounded-[1.375rem] bg-cream-50 shadow-soft ring-1 ring-gold-700/10">
        <table className="w-full table-fixed text-left text-[0.8125rem] sm:table-auto sm:text-sm">
          <caption className="sr-only">
            Iqamah (jamaat) and adhan times for the coming week
          </caption>
          <thead className="bg-cream-100">
            <tr className="border-b border-navy-900/[0.07]">
              {["Day", "Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].map(
                (heading, i) => (
                  <th
                    key={heading}
                    scope="col"
                    className={`whitespace-nowrap py-3 text-[0.5625rem] font-semibold uppercase tracking-[0.08em] text-navy-500 sm:px-4 sm:text-[0.625rem] sm:tracking-[0.14em] ${
                      i === 0 ? "w-[22%] pl-3 pr-1 sm:w-auto" : "px-1 text-center sm:text-left"
                    }`}
                  >
                    {heading === "Maghrib" ? (
                      <>
                        <span aria-hidden="true" className="sm:hidden">Mgrb</span>
                        <span className="sr-only sm:not-sr-only">Maghrib</span>
                      </>
                    ) : (
                      heading
                    )}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-900/[0.06]">
            {week.map((day) => {
              const [weekday, date] = day.label.split(", ");
              return (
                <tr
                  key={day.key}
                  aria-current={day.isToday ? "date" : undefined}
                  className={day.isToday ? "bg-gold-100/60" : undefined}
                >
                  <th
                    scope="row"
                    className="py-2.5 pl-3 pr-1 font-semibold leading-tight text-navy-900 sm:whitespace-nowrap sm:px-4 sm:py-3"
                  >
                    {day.isToday && (
                      <span className="mb-0.5 block text-[0.5625rem] font-semibold uppercase tracking-[0.12em] text-gold-700">
                        Today
                      </span>
                    )}
                    <span className="sm:hidden">
                      {weekday}
                      <span className="block text-[0.6875rem] font-medium text-navy-500">
                        {date}
                      </span>
                    </span>
                    <span className="hidden sm:inline">{day.label}</span>
                  </th>
                  {day.times ? (
                    (
                      [
                        ["fajr", "fajr"],
                        ["dhuhr", "dhuhr"],
                        ["asr", "asr"],
                        ["maghrib", "maghrib"],
                        ["isha", "isha"],
                      ] as const
                    ).map(([adhanKey, iqamahKey]) => {
                      const adhan = day.times![adhanKey];
                      const iqamah = published(day.iqamah?.[iqamahKey]);
                      // Fridays: Dhuhr is replaced by Jumu'ah.
                      const jummah =
                        adhanKey === "dhuhr" && day.weekday === 5 ? day.iqamah?.jummah ?? [] : [];
                      return (
                        <td
                          key={adhanKey}
                          className="whitespace-nowrap px-1 py-2.5 text-center tabular-nums sm:px-4 sm:py-3 sm:text-left"
                        >
                          {jummah.length > 0 ? (
                            <>
                              <span className="block text-[0.5625rem] font-semibold uppercase tracking-[0.08em] text-gold-700">
                                Jumu&apos;ah
                              </span>
                              {jummah.map((t) => (
                                <span key={t} className="block font-bold leading-tight text-navy-900">
                                  <Time value={t} />
                                </span>
                              ))}
                            </>
                          ) : (
                            <>
                              <span className="block font-bold leading-tight text-navy-900">
                                {iqamah ? <Time value={iqamah} /> : <span aria-label="not published">&mdash;</span>}
                              </span>
                              <span className="mt-0.5 block text-[0.6875rem] leading-tight text-navy-500 sm:text-xs">
                                <span className="sr-only">Adhan </span>
                                <Time value={adhan} />
                              </span>
                            </>
                          )}
                        </td>
                      );
                    })
                  ) : (
                    <td colSpan={5} className="px-4 py-3 text-navy-500">
                      &mdash;
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
