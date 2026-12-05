import Reveal from "../components/Reveal";
import Seo from '../components/Seo'
import Hero from "../components/Hero";
import Pillars from "../components/Pillars";
import NextEvent from "../components/NextEvent";
import Sponsors from "../components/Sponsors";
import AboutPreview from "../components/AboutPreview";
import JoinSection from "../components/JoinSection";
import KeywordBand from "../components/KeywordBand";
import { socialLinks } from "../data/links";
import { SITE_URL } from "../lib/siteUrl";

/**
 * Highlights, latest events, achievements, workshops and projects live on
 * their own pages; the social links / contacts are in the footer.
 */
export default function Home() {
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
        <AboutPreview />
      </Reveal>
      <Pillars />
      <Reveal>
        <NextEvent />
      </Reveal>
      <Reveal>
        <JoinSection />
      </Reveal>
      <Reveal>
        <Sponsors />
      </Reveal>
    </>
  );
}
