import { useCallback, useDeferredValue, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import ArchiveCard from "../components/ArchiveCard";
import Seo from "../components/Seo";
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

const field =
  "rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-cs-orange focus:outline-none";

/** Year the archive opens on; `?year=` (empty) shows every year. */
const DEFAULT_YEAR = "2018";

/** Archive cards shown at first, and added by each "show more". */
const PAGE = 16;

const yearsAsc = [...eventYears].reverse();
const perYear = Object.fromEntries(
  yearsAsc.map((y) => [y, sortedEvents.filter((ev) => ev.date.startsWith(y)).length]),
);

/** Every event since 2018: tesseract year picker, filter toolbar, then a grid of flip cards. */
export default function EventsArchive() {
  const { t, path } = useI18n();
  const [params, setParams] = useSearchParams();
  const year = params.get("year") ?? DEFAULT_YEAR;
  const category = params.get("category") ?? "";
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());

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
    <div className="flex flex-col gap-8 sm:gap-10">
      <Seo title={t.events.archive} description={t.meta.pages.archive} path="/events/archive" />

      <Link
        to={path("/events")}
        className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted shadow-sm transition-all duration-200 hover:border-brand hover:text-brand"
      >
        <FaArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
        {t.events.back}
      </Link>

      <header className="flex flex-col items-center gap-3 text-center">
        <h1 id="archive-heading" className="font-display text-5xl font-extrabold tracking-tight text-fg sm:text-7xl">
          {t.events.archive}
        </h1>
        <p className="max-w-xl text-base text-muted">{t.events.archiveIntro}</p>
      </header>

    <section aria-labelledby="archive-heading" className="flex flex-col gap-6">

      <Tesseract
        years={yearsAsc}
        counts={perYear}
        selected={year}
        onSelect={pickYear}
        labelledBy="archive-heading"
        framed={false}
        hint={null}
      />

      {/* Filters: search, type and year in one row, like a toolbar (phones: two selects per line, "clear" below) */}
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
          <select value={category} onChange={(e) => set("category", e.target.value)} aria-label={t.events.category} className={`${field} min-w-0 flex-1 basis-[40%] sm:w-auto sm:flex-none sm:basis-auto`}>
            <option value="">{t.events.allTypes}</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {t.events.categories[c]}
              </option>
            ))}
          </select>
          <select value={year} onChange={(e) => pickYear(e.target.value)} aria-label={t.events.year} className={`${field} min-w-0 flex-1 basis-[40%] sm:w-auto sm:flex-none sm:basis-auto`}>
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
              className="shrink-0 basis-full rounded-full border border-cs-orange/70 px-4 py-2 text-sm sm:basis-auto font-semibold text-fg transition-colors hover:bg-cs-orange hover:text-slate-900"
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
