import { Clock, FileText, MapPin, MessageCircle, Truck } from 'lucide-react'

const ICONS = { Clock, FileText, MapPin, Truck }

/**
 * Shared "Areas we serve" band: what to know about the workshop on the left,
 * the area or city links (children) on the right. Used by ServiceAreaDirectory
 * for localities and by CityDirectory for pages that only exist per city.
 *
 * @param {object} copy  { eyebrow, title: [a, b], lead, facts, cta } - see lib/areaCopy.js
 */
export default function AreaPanel({ copy, children }) {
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

                    <div>{children}</div>
                </div>
            </div>
        </section>
    )
}
