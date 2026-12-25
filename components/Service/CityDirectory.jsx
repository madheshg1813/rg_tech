import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cityAreaCopy } from '@/lib/areaCopy'
import AreaPanel from '@/components/Service/AreaPanel'

/**
 * "Areas we serve" for the pages that exist once per city and have no locality
 * pages. These links are the only ones joining the city pages to each other, so
 * they stay plain server-rendered links.
 *
 * @param {object}   city    the current page's city
 * @param {object[]} cities  the OTHER cities with a live page
 * @param {string}   label   service name in sentence case, e.g. 'Copper laser cutting'
 * @param {function} urlFor  (citySlug) => path
 */
export default function CityDirectory({ city, cities, label, urlFor }) {
    if (!cities.length) return null

    return (
        <AreaPanel copy={cityAreaCopy(label, city)}>
            <ul className="list-none p-0 border-b border-line">
                {cities.map((c) => (
                    <li key={c.slug} className="border-t border-line">
                        <Link
                            href={urlFor(c.slug)}
                            className="group flex items-center justify-between gap-4 py-5"
                        >
                            <span>
                                <span className="block font-heading font-bold text-base text-fg">{c.name}</span>
                                <span className="block mt-1 text-sm text-fg-muted group-hover:text-accent-ink transition-colors">
                                    {label} in {c.name}
                                </span>
                            </span>
                            <ArrowRight className="w-4 h-4 flex-none text-accent" aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
        </AreaPanel>
    )
}
