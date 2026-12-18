import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'
import aiesecLogo from '../assets/sponsors/aiesec.png'
import buildrsLogo from '../assets/sponsors/buildrs.png'
import classfundzLogo from '../assets/sponsors/classfundz.webp'
import dsnLogo from '../assets/sponsors/dsn.png'
import ileIfeRunClubLogo from '../assets/sponsors/ile-ife-run-club.png'
import microsoftSaLogo from '../assets/sponsors/microsoft-student-ambassadors.png'
import nineteenthScentsLogo from '../assets/sponsors/19th-scents.png'
import quickbiteLogo from '../assets/sponsors/quickbite.png'
import spectraScentsLogo from '../assets/sponsors/spectra-scents.png'
import vickyjayLogo from '../assets/sponsors/vickyjay.png'
import wemeuveLogo from '../assets/sponsors/wemeuve.png'
import novacLogo from '../assets/sponsors/novac.png'
import redCrossLogo from '../assets/sponsors/red-cross.png'
import sheCodeAfricaLogo from '../assets/sponsors/she-code-africa.png'
import sitiFruitiesLogo from '../assets/sponsors/siti-fruities.png'
import tekcifyLogo from '../assets/sponsors/tekcify.png'

interface Supporter {
  name: string
  url?: string
  logo?: string
}

// Partners of Hang Out 2026. Novac and Classfundz lead, then the flyer's own order.
const SUPPORTERS: Supporter[] = [
  { name: 'Novac', url: 'https://www.novacpayment.com', logo: novacLogo },
  { name: 'Classfundz', url: 'https://classfundz.com', logo: classfundzLogo },
  { name: 'Ile-Ife Run Club', url: 'https://forms.gle/HhXhfLwh4hqFipL59', logo: ileIfeRunClubLogo },
  { name: 'Buildrs HQ', logo: buildrsLogo },
  { name: 'AIESEC', url: 'https://aiesec.org', logo: aiesecLogo },
  { name: '19th Scents & More', logo: nineteenthScentsLogo },
  {
    name: 'Microsoft Student Ambassadors',
    url: 'https://mvp.microsoft.com/studentambassadors',
    logo: microsoftSaLogo,
  },
  { name: 'She Code Africa', url: 'https://shecodeafrica.org', logo: sheCodeAfricaLogo },
  { name: 'Data Science Nigeria', url: 'https://datasciencenigeria.org', logo: dsnLogo },
  { name: 'Tekcify', url: 'https://tekcify.com', logo: tekcifyLogo },
  { name: 'Siti Fruities', url: 'https://sitifruities.com', logo: sitiFruitiesLogo },
  { name: 'Nigerian Red Cross', url: 'https://www.redcrossnigeria.org', logo: redCrossLogo },
  { name: 'VickyJay', logo: vickyjayLogo },
  { name: 'QuickBite', url: 'https://quickbiteltd.org/', logo: quickbiteLogo },
  { name: 'Spectra Scents', logo: spectraScentsLogo },
  { name: 'WEMEUVE', logo: wemeuveLogo },
]

const TILE =
  'h-full flex flex-col items-center justify-center gap-2.5 text-center bg-surface border-2 border-ink shadow-brutal-sm px-3 py-5 min-h-[120px] sm:min-h-[140px]'

function TileBody({ supporter }: { supporter: Supporter }) {
  return (
    <>
      {supporter.logo ? (
        <img
          src={supporter.logo}
          alt={`${supporter.name} logo`}
          loading="lazy"
          className="max-h-12 sm:max-h-14 w-auto max-w-[80%] object-contain"
        />
      ) : null}
      <span className="text-xs sm:text-sm font-bold text-ink leading-tight">{supporter.name}</span>
    </>
  )
}

interface SupportersProps {
  onNavigate: (path: string) => void
}

export function Supporters({ onNavigate }: SupportersProps) {
  return (
    <section className="py-8 sm:py-12" aria-labelledby="supporters-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Back link */}
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/')
            }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-blue transition-colors"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2.5} />
            <span>Back to Home</span>
          </a>
        </div>

        <div className="space-y-1.5">
          <span className="inline-block bg-grass text-surface text-xs font-bold px-3 py-1 border-2 border-ink shadow-brutal-sm">
            Hang Out 2026
          </span>
          <h1
            id="supporters-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-ink pt-1"
          >
            Supported by
          </h1>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4">
          {SUPPORTERS.map((supporter) => (
            <li key={supporter.name}>
              {supporter.url ? (
                <a
                  href={supporter.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`${TILE} hover:bg-yellow/35 transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`}
                >
                  <TileBody supporter={supporter} />
                </a>
              ) : (
                <div className={TILE}>
                  <TileBody supporter={supporter} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
