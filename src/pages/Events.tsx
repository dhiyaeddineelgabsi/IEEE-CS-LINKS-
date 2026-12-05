import { useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EventRow from "../components/EventRow";
import EventsArc from "../components/EventsArc";
import EventBeam from "../components/EventBeam";
import EventSpotlight from "../components/EventSpotlight";
import UpcomingEvent from "../components/UpcomingEvent";
import Reveal from "../components/Reveal";
import Seo from '../components/Seo'
import SectionTitle from "../components/SectionTitle";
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
const maxPerYear = Math.max(...Object.values(perYear));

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

  const formats = new Set(sortedEvents.map((ev) => ev.category)).size;

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <Seo title={t.events.title} description={t.meta.pages.events} path="/events" />

      {/* Stage: a spotlight beam over the title, then the curved wall of photos */}
      <section aria-labelledby="events-title" className="relative flex flex-col gap-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-40 h-[42rem]">
          <div className="beam-sway absolute left-1/2 top-0 h-full w-[34rem]bg-[conic-gradient(from_160deg_at_50%_0%,transparent_0deg,rgba(250,164,26,0.28)_18deg,rgba(240,90,26,0.18)_30deg,transparent_42deg)] blur-md [clip-path:polygon(50%_0,100%_100%,0_100%)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        </div>

        <header className="relative flex flex-col items-center text-center">
          <h1 id="events-title" className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-fg sm:text-7xl">
            {t.events.title}
            <span className="mt-2 block bg-gradient-to-r from-cs-orange via-[#f5862a] to-[#f05a1a] bg-clip-text text-transparent">
              {t.events.span}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t.events.intro}</p>

          <div className="mt-8 flex w-full max-w-3xl items-end justify-between gap-6 text-left font-display text-sm font-bold uppercase leading-tight tracking-wide text-fg sm:text-base">
            <p>
              ENIT · Tunis
              <span className="block text-subtle">2018 — 2026</span>
            </p>
            <p className="text-right">
              {sortedEvents.length} {t.events.count}
              <span className="block">{eventYears.length} {t.events.years}</span>
              <span className="block">{formats} {t.events.formats}</span>
            </p>
          </div>
        </header>

      </section>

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

      {/* Archive: events per year as a bar chart that doubles as the year filter */}
      <section aria-labelledby="archive-heading" className="flex flex-col gap-6">
        <SectionTitle id="archive-heading" intro={t.events.archiveIntro}>
          {t.events.archive}
        </SectionTitle>

        <div role="group" aria-label={t.events.year} className="grid grid-cols-9 items-end gap-1.5 sm:gap-3">
          {yearsAsc.map((y) => {
            const on = year === y;
            return (
              <button
                key={y}
                type="button"
                aria-pressed={on}
                onClick={() => set("year", on ? "" : y)}
                className="group flex flex-col items-center gap-2"
              >
                <span className="font-mono text-[10px] text-subtle sm:text-xs">{perYear[y]}</span>
                <span className="flex h-32 w-full items-end sm:h-40">
                  <span
                    className={`w-full rounded-t-lg transition-all duration-300 ${
                      on
                        ? "bg-gradient-to-t from-[#f05a1a] to-cs-orange shadow-[0_0_24px_rgba(250,164,26,0.45)]"
                        : year
                          ? "bg-line group-hover:bg-cs-orange/50"
                          : "bg-gradient-to-t from-brand-solid/60 to-brand/80 group-hover:from-[#f05a1a] group-hover:to-cs-orange"
                    }`}
                    style={{ height: `${Math.max(8, (perYear[y] / maxPerYear) * 100)}%` }}
                  />
                </span>
                <span className={`font-display text-[11px] font-bold sm:text-sm ${on ? "text-cs-orange" : "text-fg"}`}>
                  <span className="sm:hidden">’{y.slice(2)}</span>
                  <span className="hidden sm:inline">{y}</span>
                </span>
              </button>
            );
          })}
        </div>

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
