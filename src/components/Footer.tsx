import { Link } from 'react-router-dom'
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'
import { contactEmail, socialLinks, type SocialPlatform } from '../data/links'
import { useI18n } from '../i18n'

const icons: Record<SocialPlatform, typeof FaInstagram> = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
}

const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Ecole+Nationale+d%27Ing%C3%A9nieurs+de+Tunis'

const heading = 'font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-cs-orange'
// py-2 on phones gives each link a ~36 px tap target; desktop keeps the compact list
const navLink = 'inline-block py-2 text-sm text-white/70 transition-colors hover:text-white lg:py-0'

/**
 * Site footer: the ENIT entrance (portico, flag and pines, traced from a photo)
 * above a wide front staircase with handrails, as a skyline rising out of the page, then contacts,
 * socials and links on a night-blue ground with the school's lettering faintly
 * behind. The block keeps its colours in both themes; dark mode adds a night horizon.
 */
export default function Footer() {
  const { t, path } = useI18n()

  const pages = [
    { to: path('/events'), label: t.nav.events },
    { to: path('/workshops'), label: t.nav.workshops },
    { to: path('/projects'), label: t.nav.projects },
    { to: path('/team'), label: t.nav.team },
    { to: path('/achievements'), label: t.nav.achievements },
  ]

  /** The IEEE units the chapter belongs to, from the section up to IEEE itself. */
  const ieeeLinks = [
    { url: 'https://computer.ieee.tn/', label: t.footer.tunisiaSection },
    { url: 'https://www.ieeer8.org/', label: t.footer.region8 },
    { url: 'https://www.computer.org/', label: t.footer.ieeeCs },
    { url: 'https://www.ieee.org/', label: 'IEEE.org' },
  ]

  return (
    <footer id="contact" className="relative mt-6 scroll-mt-24 text-white">
      {/* ENIT skyline: a mask in the footer's colour, so it melts into the block below.
          In dark mode a glowing night horizon sits behind it (a moon too), so the
          silhouette stands out like it does against the day sky. */}
      <div aria-hidden="true" className="relative">
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden dark:block">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_100%_at_50%_100%,rgba(80,180,240,0.85),rgba(20,120,190,0.45)_40%,rgba(0,98,155,0.15)_65%,transparent_80%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#3a9ad8]/60 to-transparent" />
          <span className="absolute right-[14%] top-[12%] h-[clamp(1.5rem,4vw,3.25rem)] w-[clamp(1.5rem,4vw,3.25rem)] rounded-full bg-[#f4f1e6] shadow-[0_0_30px_8px_rgba(244,241,230,0.25)] [mask-image:radial-gradient(circle_at_70%_35%,transparent_42%,#000_43%)]" />
        </div>
        {/* Same framing at every width: the drawing (3200×620) is shown at 152% of the width,
            anchored to the bottom, in a 13:3 band, so the dome tops are cropped flat, the
            building fills about half the width and the stairs run off both edges. */}
        <div className="relative aspect-[13/3] min-h-20 w-full bg-[#001a2c] dark:[filter:drop-shadow(0_-1px_0_rgba(160,215,255,0.55))] [mask-image:url(/footer-skyline.webp)] [mask-position:center_bottom] [mask-repeat:no-repeat] [mask-size:152%_auto]" />
      </div>

      <div className="relative -mt-px overflow-hidden bg-[#001a2c]">
        <img
          src="/footer-enit.webp"
          alt=""
          aria-hidden="true"
          width={1400}
          height={702}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[center_85%] opacity-25 grayscale"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#001a2c] via-[#001a2c]/20 to-[#001a2c]/60" />

        <div className="relative mx-auto grid max-w-xl gap-10 px-5 pb-8 pt-4 text-center sm:pb-10 lg:max-w-5xl lg:grid-cols-[1.3fr_1fr_1fr] lg:text-left">
          {/* Identity + socials */}
          <div className="flex flex-col items-center gap-4 lg:items-start">
            <img src="/cs-logo-white.png" alt="IEEE Computer Society" width={820} height={307} loading="lazy" className="h-auto w-40" />
            <p className="-mt-1 font-script text-4xl leading-tight text-white">{t.chapter.slogan}</p>
            <p className={`${heading} mt-2`}>{t.footer.follow}</p>
            <ul className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = icons[link.platform]
                return (
                  <li key={link.platform}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} — ${link.handle}`}
                      title={link.handle}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg text-[#001a2c] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cs-orange"
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <p className={heading}>{t.footer.contact}</p>
            <address className="flex flex-col items-center gap-2 not-italic lg:items-start">
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-start gap-2 py-1 text-sm text-white/80 transition-colors hover:text-white lg:py-0"
              >
                <IoLocationSharp aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cs-orange" />
                <span>
                  {t.footer.address}
                  <span className="block text-xs text-white/50 group-hover:text-cs-orange">{t.footer.map} ↗</span>
                </span>
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 py-2 text-sm text-white/80 transition-colors hover:text-white lg:py-0"
              >
                <FaEnvelope aria-hidden="true" className="h-4 w-4 shrink-0 text-cs-orange" />
                {contactEmail}
              </a>
            </address>
          </div>

          {/* Pages */}
          <nav aria-label={t.footer.explore} className="flex flex-col items-center gap-3 lg:items-start">
            <p className={heading}>{t.footer.explore}</p>
            <ul className="flex flex-wrap justify-center gap-x-5 lg:flex-col lg:gap-2">
              {pages.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className={navLink}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="relative mx-auto flex max-w-xl flex-col items-center gap-4 border-t border-white/10 px-5 pb-20 pt-6 text-center lg:max-w-5xl lg:pb-6 lg:flex-row lg:justify-between lg:text-left">
          <img src="/enit-branch-white.png" alt={t.footer.branchAlt} width={2481} height={688} loading="lazy" className="h-auto w-36 opacity-80" />
          <p className="text-xs text-white/50">{t.chapter.affiliation}</p>
          <div className="flex flex-col items-center gap-1 text-xs text-white/50 lg:items-end">
            <nav className="flex flex-wrap items-center justify-center gap-x-5 font-semibold uppercase tracking-wider lg:justify-end lg:gap-x-4">
              {ieeeLinks.map((l, i) => (
                <span key={l.url} className="flex items-center gap-4">
                  {/* separators only on one line (desktop): on phones the links wrap and a dot would start a line */}
                  {i > 0 && <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-white/30 lg:block" />}
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="py-2 text-white/70 hover:text-white lg:py-0">
                    {l.label}
                  </a>
                </span>
              ))}
            </nav>
            <p>
              © {new Date().getFullYear()} IEEE CS ENIT · {t.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
