import { useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EventRow from "../components/EventRow";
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
      ? "border-brand-solid bg-brand-solid text-white"
      : "border-line bg-surface text-muted hover:border-brand hover:text-brand"
  }`;

export default function Events() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const year = params.get("year") ?? "";
  const category = params.get("category") ?? "";
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());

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

  return (
    <div className="flex flex-col gap-8">
      <Seo title={t.events.title} description={t.meta.pages.events} path="/events" />
      <header className="flex flex-col items-center text-center">
        <h1 className="font-display text-3xl font-extrabold text-fg sm:text-4xl">
          {t.events.title}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          {t.events.intro}
        </p>
      </header>

      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t.events.search}
          placeholder={t.events.searchPlaceholder}
          className="w-full rounded-full border border-line bg-surface-2 px-4 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-brand focus:outline-none"
        />
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={t.events.category}
        >
          <button
            type="button"
            aria-pressed={!category}
            onClick={() => set("category", "")}
            className={chip(!category)}
          >
            {t.events.all}
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => set("category", c)}
              className={chip(category === c)}
            >
              {t.events.categories[c]}
            </button>
          ))}
        </div>
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={t.events.year}
        >
          <button
            type="button"
            aria-pressed={!year}
            onClick={() => set("year", "")}
            className={chip(!year)}
          >
            {t.events.all}
          </button>
          {eventYears.map((y) => (
            <button
              key={y}
              type="button"
              aria-pressed={year === y}
              onClick={() => set("year", y)}
              className={chip(year === y)}
            >
              {y}{" "}
              <span className="text-xs opacity-70">
                {sortedEvents.filter((ev) => ev.date.startsWith(y)).length}
              </span>
            </button>
          ))}
        </div>
        <p className="text-xs text-subtle" aria-live="polite">
          {filtered.length} {t.events.count}
        </p>
      </div>

      {byYear.length === 0 && (
        <p className="text-center text-sm text-muted">{t.events.noResults}</p>
      )}

      {byYear.map(([y, list]) => (
        <Reveal key={y}>
          <section
            aria-labelledby={`year-${y}`}
            className="flex flex-col gap-3"
          >
            <SectionTitle id={`year-${y}`}>{y}</SectionTitle>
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
    </div>
  );
}
