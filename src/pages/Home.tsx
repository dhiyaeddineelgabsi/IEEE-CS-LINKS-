import Reveal from "../components/Reveal";
import Seo from '../components/Seo'
import Hero from "../components/Hero";
import Pillars from "../components/Pillars";
import NextEvent from "../components/NextEvent";
import { Highlights, LatestEvents } from "../components/EventsShowcase";
import ProjectsPreview from "../components/ProjectsPreview";
import Sponsors from "../components/Sponsors";
import AchievementsPreview from "../components/AchievementsPreview";
import StationRing from "../components/StationRing";
import JoinSection from "../components/JoinSection";
import KeywordBand from "../components/KeywordBand";
import WorkshopsPreview from "../components/WorkshopsPreview";
import SectionTitle from "../components/SectionTitle";
import SocialCard from "../components/SocialCard";
import { socialLinks } from "../data/links";
import { useI18n } from "../i18n";
import { SITE_URL } from "../lib/siteUrl";

export default function Home() {
  const { t } = useI18n();

  return (
    <>
      <Seo
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'IEEE Computer Society ENIT Student Chapter',
          alternateName: 'IEEE CS ENIT',
          url: SITE_URL,
          logo: `${SITE_URL}/cs-logo.png`,
          sameAs: socialLinks.map((l) => l.url),
          address: { '@type': 'PostalAddress', addressLocality: 'Tunis', addressCountry: 'TN' },
        }}
      />
      <Hero />
      <KeywordBand />
      <Reveal>
        <StationRing />
      </Reveal>
      <Pillars />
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
        <JoinSection />
      </Reveal>
      <Reveal>
        <AchievementsPreview />
      </Reveal>
      <Reveal>
        <WorkshopsPreview />
      </Reveal>
      <Reveal>
        <ProjectsPreview />
      </Reveal>
      <Reveal>
        <Sponsors />
      </Reveal>

      <Reveal>
        <section
          id="follow"
          aria-labelledby="follow-heading"
          className="flex scroll-mt-24 flex-col gap-4 lg:gap-5"
        >
          <SectionTitle id="follow-heading" intro={t.home.followText}>
            {t.home.follow}
          </SectionTitle>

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
