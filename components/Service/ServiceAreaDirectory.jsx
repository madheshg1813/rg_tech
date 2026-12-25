import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { serviceUrl } from '@/lib/cities'
import { groupByZone } from '@/lib/chennaiZones'
import AreaPanel from '@/components/Service/AreaPanel'

const LINK =
    'inline-block py-1.5 sm:py-1 text-sm text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-accent-ink hover:decoration-accent-ink transition-colors'

/**
 * The locality links of one service in one city. Chennai's long list is grouped
 * by part of the city; the other cities publish far fewer areas, so theirs is a
 * plain ruled list in columns.
 *
 * Every locality stays a server-rendered link: nothing is collapsed or hidden.
 * The page you are on is shown as text marked aria-current, not as a link.
 */
export default function ServiceAreaDirectory({ city, serviceKey, areas, copy, cityName, pillarLabel }) {
    const current = cityName ? cityName.toLowerCase() : null

    const item = (locality) =>
        locality.toLowerCase() === current ? (
            <span
                aria-current="page"
                className="inline-flex items-center gap-1 py-1.5 sm:py-1 text-sm font-bold text-fg"
            >
                <MapPin className="w-3.5 h-3.5 text-accent flex-none" aria-hidden="true" />
                {locality}
            </span>
        ) : (
            <Link href={serviceUrl(city.slug, serviceKey, locality)} className={LINK}>
                {locality}
            </Link>
        )

    return (
        <AreaPanel copy={copy}>
            {city.isPrimary ? (
                <div className="border-b border-line">
                    {groupByZone(areas).map((zone) => (
                        <div
                            key={zone.name}
                            className="border-t border-line py-5 grid sm:grid-cols-[11rem_minmax(0,1fr)] gap-x-6 gap-y-2"
                        >
                            <h3 className="font-heading font-bold text-base text-fg sm:py-1">{zone.name}</h3>
                            <ul className="flex flex-wrap gap-x-5 list-none p-0">
                                {zone.localities.map((locality) => (
                                    <li key={locality}>{item(locality)}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            ) : (
                <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-6 list-none p-0">
                    {areas.map((locality) => (
                        <li key={locality} className="border-t border-line py-1.5 min-w-0 break-words">
                            {item(locality)}
                        </li>
                    ))}
                </ul>
            )}

            {cityName && (
                <p className="mt-6">
                    <Link
                        href={serviceUrl(city.slug, serviceKey)}
                        className="text-accent font-bold text-sm hover:underline"
                    >
                        ← {pillarLabel} in {city.name}
                    </Link>
                </p>
            )}
        </AreaPanel>
    )
}
