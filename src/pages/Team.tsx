import TiltCard from "../components/TiltCard";
import Seo from '../components/Seo'
import SectionTitle from "../components/SectionTitle";
import { mandate, team } from "../data/team";
import { useI18n } from "../i18n";

export default function Team() {
  const { lang, t } = useI18n();

  return (
    <div className="flex flex-col gap-8">
      <Seo title={t.team.title} description={t.meta.pages.team} path="/team" />
      <header className="flex flex-col items-center text-center">
        <h1 className="font-display text-3xl font-extrabold text-fg sm:text-4xl">
          {t.team.title}
        </h1>
        <p className="mt-3 text-sm text-muted sm:text-base">
          {t.team.intro} {mandate}
        </p>
      </header>

      <section aria-labelledby="board-heading" className="flex flex-col gap-5">
        <SectionTitle id="board-heading">{mandate}</SectionTitle>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
          {team.map((member) => (
            <TiltCard
              key={member.name}
              className="flex flex-col items-center rounded-2xl border border-line bg-surface p-4 text-center shadow-sm hover:border-brand hover:shadow-xl"
            >
              <img
                src={member.photo}
                alt={member.name}
                loading="lazy"
                width={320}
                height={320}
                className="aspect-square w-full max-w-[11rem] rounded-full border-4 border-surface object-cover object-top shadow-md ring-2 ring-brand/30"
              />
              <h2 className="mt-4 font-display text-base font-bold text-fg">
                {member.name}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-brand">
                {member.role[lang]}
              </p>
            </TiltCard>
          ))}
        </ul>
      </section>
    </div>
  );
}
