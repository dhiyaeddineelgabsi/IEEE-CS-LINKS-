import { useCallback, useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ArchiveCard from "../components/ArchiveCard";
import EventsArc from "../components/EventsArc";
import EventBeam from "../components/EventBeam";
import EventSpotlight from "../components/EventSpotlight";
import UpcomingEvent from "../components/UpcomingEvent";
import Seo from '../components/Seo'
import SectionTitle from "../components/SectionTitle";
import Tesseract from "../components/Tesseract";
import { eventYears, sortedEvents, type EventCategory } from "../data/events";
import { mandateStart } from "../data/site";
import { mandate } from "../data/team";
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

const field =
  "rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-cs-orange focus:outline-none";

/** Year the archive opens on; `?year=` (empty) shows every year. */
const DEFAULT_YEAR = "2018";

/** Archive cards shown at first, and added by each "show more". */
const PAGE = 16;

/** This mandate's events with a real photo (not a Meet capture), newest first: the arc's cards. */
const photoEvents = sortedEvents.filter((ev) => ev.date >= mandateStart && ev.image && !ev.imageIsScreenshot);

const yearsAsc = [...eventYears].reverse();
const perYear = Object.fromEntries(
  yearsAsc.map((y) => [y, sortedEvents.filter((ev) => ev.date.startsWith(y)).length]),
);

export default function Events() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const year = params.get("year") ?? DEFAULT_YEAR;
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

  // Picking the selected year again shows every year.
  const pickYear = useCallback(
    (y: string) => {
      const next = new URLSearchParams(params);
      if (y === DEFAULT_YEAR && y !== year) next.delete("year");
      else next.set("year", y && y !== year ? y : "");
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

  // "Show more" resets whenever the filters change.
  const filterKey = `${year}|${category}|${q}`;
  const [shown, setShown] = useState({ key: filterKey, n: PAGE });
  const visible = shown.key === filterKey ? shown.n : PAGE;

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <Seo title={t.events.title} description={t.meta.pages.events} path="/events" />

      <h1 className="pt-6 text-center font-display text-5xl font-extrabold tracking-tight text-fg sm:pt-10 sm:text-7xl">
        {t.events.title}
      </h1>

      <UpcomingEvent />

      {/* This mandate's events: the curved wall, with light falling from the centred card onto its details */}
      <section aria-labelledby="past-heading" className="flex flex-col gap-6">
        <SectionTitle id="past-heading" intro={t.events.pastIntro}>
          {t.events.past.replace("{year}", String(mandate))}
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

      {/* Archive: tesseract year picker, filter toolbar, then a grid of event cards */}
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

        {/* Filters: search, type and year in one row, like a toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t.events.search}
            placeholder={t.events.searchPlaceholder}
            className={`${field} min-w-0 flex-1`}
          />
          <div className="flex min-w-0 flex-wrap gap-3 sm:flex-nowrap">
            <select value={category} onChange={(e) => set("category", e.target.value)} aria-label={t.events.category} className={`${field} min-w-0 flex-1 sm:w-auto sm:flex-none`}>
              <option value="">{t.events.allTypes}</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {t.events.categories[c]}
                </option>
              ))}
            </select>
            <select value={year} onChange={(e) => pickYear(e.target.value)} aria-label={t.events.year} className={`${field} min-w-0 flex-1 sm:w-auto sm:flex-none`}>
              <option value="">{t.events.allYears}</option>
              {eventYears.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            {(year || category || query) && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setParams(new URLSearchParams({ year: "" }), { replace: true });
                }}
                className="shrink-0 rounded-full border border-cs-orange/70 px-4 py-2 text-sm font-semibold text-fg transition-colors hover:bg-cs-orange hover:text-slate-900"
              >
                {t.events.clear}
              </button>
            )}
          </div>
        </div>
        <p className="-mt-2 text-xs text-subtle" aria-live="polite">
          {filtered.length} {t.events.count}
          {year && ` · ${year}`}
        </p>

        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">{t.events.noResults}</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {filtered.slice(0, visible).map((ev) => (
              <li key={ev.slug}>
                <ArchiveCard event={ev} />
              </li>
            ))}
          </ul>
        )}

        {visible < filtered.length && (
          <button
            type="button"
            onClick={() => setShown({ key: filterKey, n: visible + PAGE })}
            className="mx-auto rounded-full border border-line px-6 py-2.5 font-display text-sm font-bold text-fg transition-colors hover:border-cs-orange hover:text-cs-orange"
          >
            {t.events.showMore} <span className="text-subtle">({filtered.length - visible})</span>
          </button>
        )}
      </section>
    </div>
  );
}
