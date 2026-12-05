import { useCallback, useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EventRow from "../components/EventRow";
import EventsArc from "../components/EventsArc";
import EventBeam from "../components/EventBeam";
import EventSpotlight from "../components/EventSpotlight";
import UpcomingEvent from "../components/UpcomingEvent";
import Reveal from "../components/Reveal";
import Seo from '../components/Seo'
import SectionTitle from "../components/SectionTitle";
import Tesseract from "../components/Tesseract";
import { eventYears, sortedEvents, type EventCategory } from "../data/events";
import { useI18n } from "../i18n";

const categories: EventCategory[] = [
  "flagship",
  "competition",
  "bootcamp",
  "workshop",
  "collaboration",
  "outreach",
  "external",
];

const chip = (active: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
    active
      ? "border-cs-orange bg-cs-orange text-slate-900"
      : "border-line bg-surface text-muted hover:border-cs-orange hover:text-fg"
  }`;

/** Events with a real photo (not a Meet capture), newest first: the arc's cards. */
const photoEvents = sortedEvents.filter((ev) => ev.image && !ev.imageIsScreenshot);

const yearsAsc = [...eventYears].reverse();
const perYear = Object.fromEntries(
  yearsAsc.map((y) => [y, sortedEvents.filter((ev) => ev.date.startsWith(y)).length]),
);

export default function Events() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const year = params.get("year") ?? "";
  const category = params.get("category") ?? "";
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());
  const [pick, setPick] = useState(0);

  const set = (key: "year" | "category", value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  // Picking the selected year again clears the filter.
  const pickYear = useCallback(
    (y: string) => {
      const next = new URLSearchParams(params);
      if (y && y !== year) next.set("year", y);
      else next.delete("year");
      setParams(next, { replace: true });
    },
    [params, year, setParams],
  );

  const filtered = useMemo(
    () =>
      sortedEvents.filter(
        (ev) =>
          (!year || ev.date.startsWith(year)) &&
          (!category || ev.category === category) &&
          (!q || `${ev.title} ${ev.location ?? ""}`.toLowerCase().includes(q)),
      ),
    [year, category, q],
  );

  const byYear = useMemo(() => {
    const groups = new Map<string, typeof filtered>();
    for (const ev of filtered) {
      const y = ev.date.slice(0, 4);
      groups.set(y, [...(groups.get(y) ?? []), ev]);
    }
    return [...groups.entries()];
  }, [filtered]);

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <Seo title={t.events.title} description={t.meta.pages.events} path="/events" />

      <h1 className="pt-6 text-center font-display text-5xl font-extrabold tracking-tight text-fg sm:pt-10 sm:text-7xl">
        {t.events.title}
      </h1>

      <UpcomingEvent />

      {/* Past events: the curved wall, with light falling from the centred card onto its details */}
      <section aria-labelledby="past-heading" className="flex flex-col gap-6">
        <SectionTitle id="past-heading" intro={t.events.pastIntro}>
          {t.events.past}
        </SectionTitle>
        <p className="-mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-subtle">{t.events.browse}</p>
        <EventBeam pick={photoEvents[pick].slug}>
          <EventsArc
            items={photoEvents}
            index={pick}
            onChange={setPick}
            onOpen={() => document.getElementById("event-spotlight")?.scrollIntoView({ behavior: "smooth", block: "start" })}
          />
        </EventBeam>
        <div id="event-spotlight" className="relative z-10 -mt-6 scroll-mt-24">
          <EventSpotlight key={photoEvents[pick].slug} event={photoEvents[pick]} />
        </div>
      </section>

      {/* Archive: a tesseract where every beam is a year, doubling as the year filter */}
      <section aria-labelledby="archive-heading" className="flex flex-col gap-6">
        <SectionTitle id="archive-heading" intro={t.events.archiveIntro}>
          {t.events.archive}
        </SectionTitle>

        <Tesseract
          years={yearsAsc}
          counts={perYear}
          selected={year}
          onSelect={pickYear}
          labelledBy="archive-heading"
          framed={false}
          hint={null}
        />

        <div className="flex flex-col gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t.events.search}
            placeholder={t.events.searchPlaceholder}
            className="w-full rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-cs-orange focus:outline-none"
          />
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.events.category}>
            <button type="button" aria-pressed={!category} onClick={() => set("category", "")} className={chip(!category)}>
              {t.events.all}
            </button>
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => set("category", c)} className={chip(category === c)}>
                {t.events.categories[c]}
              </button>
            ))}
          </div>
          <p className="text-xs text-subtle" aria-live="polite">
            {filtered.length} {t.events.count}
            {year && ` · ${year}`}
          </p>
        </div>

        {byYear.length === 0 && <p className="text-center text-sm text-muted">{t.events.noResults}</p>}

        {byYear.map(([y, list]) => (
          <Reveal key={y}>
            <section aria-labelledby={`year-${y}`} className="grid gap-4 md:grid-cols-[8rem_1fr]">
              <h3
                id={`year-${y}`}
                className="font-display text-4xl font-extrabold tracking-tight text-fg/15 md:sticky md:top-28 md:self-start md:text-5xl dark:text-white/20"
              >
                {y}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {list.map((ev) => (
                  <li key={ev.slug}>
                    <EventRow event={ev} />
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
