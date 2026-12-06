import { useMemo } from "react";
import Reveal from "../components/Reveal";
import Seo from '../components/Seo'
import Hero from "../components/Hero";
import Pillars from "../components/Pillars";
import Sponsors from "../components/Sponsors";
import AboutPreview from "../components/AboutPreview";
import JoinSection from "../components/JoinSection";
import FeaturedMembers from "../components/FeaturedMembers";
import KeywordBand from "../components/KeywordBand";
import { socialLinks } from "../data/links";
import { SITE_URL } from "../lib/siteUrl";
import SectionDots from "../components/SectionDots";
import { useI18n } from "../i18n";

/**
 * Highlights, latest events, achievements, workshops and projects live on
 * their own pages; the social links / contacts are in the footer.
 */
export default function Home() {
  const { t } = useI18n();
  const sections = useMemo(() => [
    { id: "home-top", label: t.nav.home },
    { id: "home-about", label: t.home.aboutTitle },
    { id: "home-pillars", label: t.home.pillars },
    { id: "home-members", label: t.featuredMembers.title },
    { id: "home-join", label: t.join.title },
    { id: "home-sponsors", label: t.sponsors.title },
  ], [t]);

  return (
    <>
      <SectionDots sections={sections} />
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
      <div id="home-top">
        <Hero />
      </div>
      <KeywordBand />
      <div id="home-about" className="scroll-mt-24">
        <Reveal>
          <AboutPreview />
        </Reveal>
      </div>
      <div id="home-pillars" className="scroll-mt-24">
        <Pillars />
      </div>
      <div id="home-members" className="scroll-mt-24">
        <Reveal>
          <FeaturedMembers />
        </Reveal>
      </div>
      <div id="home-join" className="scroll-mt-24">
        <JoinSection />
      </div>
      <div id="home-sponsors" className="scroll-mt-24">
        <Reveal>
          <Sponsors />
        </Reveal>
      </div>
    </>
  );
}
