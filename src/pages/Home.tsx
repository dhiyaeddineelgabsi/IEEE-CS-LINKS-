import Reveal from "../components/Reveal";
import Hero from "../components/Hero";
import Pillars from "../components/Pillars";
import NextEvent from "../components/NextEvent";
import { Highlights, LatestEvents } from "../components/EventsShowcase";
import ProjectsPreview from "../components/ProjectsPreview";
import Affiliations from "../components/Affiliations";
import WorkshopsPreview from "../components/WorkshopsPreview";
import SectionTitle from "../components/SectionTitle";
import SocialCard from "../components/SocialCard";
import { socialLinks } from "../data/links";
import { useI18n } from "../i18n";

export default function Home() {
  const { t } = useI18n();

  return (
    <>
      <Hero />
      <Reveal>
        <Pillars />
      </Reveal>
      <Reveal>
        <NextEvent />
      </Reveal>
      <Reveal as="div" className="scroll-mt-24">
        <div id="highlights" />
        <Highlights />
      </Reveal>
      <Reveal>
        <LatestEvents />
      </Reveal>
      <Reveal>
        <WorkshopsPreview />
      </Reveal>
      <Reveal>
        <ProjectsPreview />
      </Reveal>
      <Reveal>
        <Affiliations />
      </Reveal>

      <Reveal>
        <section
          id="follow"
          aria-labelledby="follow-heading"
          className="flex scroll-mt-24 flex-col gap-4 lg:gap-5"
        >
          <SectionTitle id="follow-heading">{t.home.follow}</SectionTitle>
          <p className="mx-auto max-w-md text-center text-sm text-muted">
            {t.home.followText}
          </p>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
            {socialLinks.map((link) => (
              <SocialCard key={link.platform} link={link} />
            ))}
          </div>
        </section>
      </Reveal>
    </>
  );
}
