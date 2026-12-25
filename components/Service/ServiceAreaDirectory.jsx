import Link from 'next/link'
import { Clock, MapPin, MessageCircle, Truck } from 'lucide-react'
import { serviceUrl } from '@/lib/cities'
import { groupByZone } from '@/lib/chennaiZones'

const ICONS = { Clock, MapPin, Truck }

/**
 * Chennai pillar version of the locality mesh: the same links as ServiceAreas,
 * grouped by part of the city so a reader can find their own area, beside the
 * facts that matter to someone choosing a nearby workshop.
 *
 * Opt in per page with `pillarOnly.areas` in lib/data.js. Every locality stays
 * a plain server-rendered link: nothing is collapsed or hidden.
 */
export default function ServiceAreaDirectory({ city, serviceKey, areas, copy }) {
    return (
        <section className="section bg-white border-t border-line">
            <div className="shell">
                <div className="grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
                    <div className="lg:sticky lg:top-32">
                        <p className="eyebrow mb-3">{copy.eyebrow}</p>
                        <h2 className="section-title text-fg">
                            {copy.title[0]} <span className="text-accent">{copy.title[1]}</span>
                        </h2>
                        <p className="section-lead mt-4">{copy.lead}</p>
                        <ul className="list-none p-0 mt-6 space-y-4">
                            {copy.facts.map((fact) => {
                                const Icon = ICONS[fact.icon] || MapPin
                                return (
                                    <li key={fact.label} className="flex items-start gap-3">
                                        <Icon className="w-5 h-5 flex-none text-accent mt-0.5" aria-hidden="true" />
                                        <span>
                                            <span className="block font-heading font-bold text-fg text-base">{fact.label}</span>
                                            <span className="block text-sm text-fg-muted">{fact.sub}</span>
                                        </span>
                                    </li>
                                )
                            })}
                        </ul>
                        <a href={copy.cta.href} className="btn btn-whatsapp mt-8">
                            <MessageCircle className="w-4 h-4" aria-hidden="true" /> {copy.cta.label}
                        </a>
                    </div>

                    <div className="border-b border-line">
                        {groupByZone(areas).map((zone) => (
                            <div
                                key={zone.name}
                                className="border-t border-line py-5 grid sm:grid-cols-[11rem_minmax(0,1fr)] gap-x-6 gap-y-2"
                            >
                                <h3 className="font-heading font-bold text-base text-fg sm:py-1">{zone.name}</h3>
                                <ul className="flex flex-wrap gap-x-5 list-none p-0">
                                    {zone.localities.map((locality) => (
                                        <li key={locality}>
                                            <Link
                                                href={serviceUrl(city.slug, serviceKey, locality)}
                                                className="inline-block py-1.5 sm:py-1 text-sm text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-accent-ink hover:decoration-accent-ink transition-colors"
                                            >
                                                {locality}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
