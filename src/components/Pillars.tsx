import { useI18n } from '../i18n'
import Paper from './Paper'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

const photos = [
  { src: '/events/im4.webp', tilt: '-rotate-2' },
  { src: '/events/imxt2.webp', tilt: 'rotate-1' },
  { src: '/events/im11.webp', tilt: '-rotate-1' },
]

/** "What happens here": three taped snapshots on a cream paper band. */
export default function Pillars() {
  const { t } = useI18n()
  const items = [t.pillars.learn, t.pillars.practice, t.pillars.connect]

  return (
    <Paper>
      <section aria-labelledby="pillars-heading" className="flex flex-col gap-12">
        <SectionTitle id="pillars-heading" intro={t.home.pillarsIntro}>
          {t.home.pillars}
        </SectionTitle>
        <ul className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 120}>
              <article className={`snapshot tape ${photos[i].tilt}`}>
                <img
                  src={photos[i].src}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="aspect-[4/3] w-full object-cover"
                />
                <h3 className="heading-xl mt-4 text-3xl">{item.title}</h3>
                <p className="marker mt-1 text-sm uppercase">{item.caption}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#4a443b]">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>
    </Paper>
  )
}
