import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import EventsArc from "../components/EventsArc";
import EventBeam from "../components/EventBeam";
import EventSpotlight from "../components/EventSpotlight";
import UpcomingEvent from "../components/UpcomingEvent";
import Seo from "../components/Seo";
import SectionTitle from "../components/SectionTitle";
import { sortedEvents } from "../data/events";
import { mandateStart } from "../data/site";
import { mandate } from "../data/team";
import { useI18n } from "../i18n";

/** This mandate's events with a real photo (not a Meet capture), newest first: the arc's cards. */
const photoEvents = sortedEvents.filter((ev) => ev.date >= mandateStart && ev.image && !ev.imageIsScreenshot);

/** Events page: the slogan, the upcoming event, this mandate's events, then a way into the archive page. */
export default function Events() {
  const { t, path } = useI18n();
  const [pick, setPick] = useState(0);

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <Seo title={t.events.title} description={t.meta.pages.events} path="/events" />

      <header className="flex flex-col items-center gap-3 pt-6 text-center sm:pt-10">
        <h1 className="font-display text-5xl font-extrabold tracking-tight text-fg sm:text-7xl">{t.events.title}</h1>
        <p className="bg-gradient-to-r from-cs-orange via-[#f5862a] to-[#f05a1a] bg-clip-text font-display text-xl font-bold tracking-tight text-transparent sm:text-2xl">
          {t.events.slogan}
        </p>
      </header>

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

      <Link
        to={path("/events/archive")}
        className="group mx-auto inline-flex items-center gap-2 rounded-full border border-cs-orange/70 px-6 py-3 font-display text-sm font-bold text-fg transition-colors hover:bg-cs-orange hover:text-slate-900"
      >
        {t.events.archiveCta}
        <FaArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
