import Link from 'next/link'
import {
    Layers, MessageCircle, PanelTop, Paintbrush, Ruler, ShieldCheck, Sparkles,
} from 'lucide-react'

/*
 * Optional pillar sections, switched on by `pillarOnly` in lib/data.js. Kept
 * out of ServiceClient so the shared template does not grow with every page.
 */

const IconMap = { Layers, PanelTop, Paintbrush, Ruler, ShieldCheck, Sparkles }

/** Compare options side by side: a table from md up, swipe cards on a phone. */
export function MaterialGuide({ guide }) {
    return (
        <section className="section bg-white border-t border-line">
            <div className="shell">
                <div className="max-w-3xl mb-10">
                    <p className="eyebrow mb-3">{guide.eyebrow}</p>
                    <h2 className="section-title text-fg">
                        {guide.heading[0]} <span className="text-accent">{guide.heading[1]}</span>
                    </h2>
                    <p className="section-lead mt-4">{guide.lead}</p>
                </div>

                <div className="hidden md:block framed-soft bg-white overflow-hidden">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="bg-surface-2">
                                <td className="px-6 py-5 w-[19%]" />
                                {guide.columns.map((c) => (
                                    <th key={c} scope="col" className="px-6 py-5 font-heading font-bold text-lg text-fg border-l border-line">{c}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {guide.rows.map((row) => (
                                <tr key={row.label} className="border-t border-line">
                                    <th scope="row" className="px-6 py-5 text-sm font-semibold text-fg-muted">{row.label}</th>
                                    {row.values.map((v, i) => (
                                        <td key={guide.columns[i]} className="px-6 py-5 text-fg border-l border-line">{v}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <ul className="md:hidden flex snap-x snap-mandatory overflow-x-auto no-scrollbar -mx-4 px-4 scroll-px-4 gap-3 pb-2 list-none">
                    {guide.columns.map((c, i) => (
                        <li key={c} className="framed-soft bg-white px-5 py-4 w-[85%] flex-none snap-start">
                            <p className="font-heading font-bold text-lg text-fg mb-2">{c}</p>
                            <dl className="space-y-1.5 m-0">
                                {guide.rows.map((row) => (
                                    <div key={row.label} className="flex gap-3 text-sm">
                                        <dt className="w-28 flex-none text-fg-muted">{row.label}</dt>
                                        <dd className="m-0 text-fg">{row.values[i]}</dd>
                                    </div>
                                ))}
                            </dl>
                        </li>
                    ))}
                </ul>

                {guide.links && (
                    <p className="text-sm text-fg-muted mt-6 flex flex-wrap gap-x-4">
                        <span className="py-2">{guide.linksLabel}</span>
                        {guide.links.map((l) => (
                            <Link key={l.href} href={l.href} className="py-2 font-semibold text-accent hover:underline">
                                {l.text} →
                            </Link>
                        ))}
                    </p>
                )}
            </div>
        </section>
    )
}

/** What moves the price: the argument on the left, the factors as tiles on the right. */
export function PriceFactors({ price }) {
    return (
        <section className="section bg-white">
            <div className="shell">
                <div className="grid lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16 items-center">
                    <div>
                        <p className="eyebrow mb-3">{price.eyebrow}</p>
                        <h2 className="section-title text-fg">
                            {price.heading[0]} <span className="text-accent">{price.heading[1]}</span>
                        </h2>
                        <p className="section-lead mt-4">{price.lead}</p>
                        <a href="https://wa.me/916380736439" className="btn btn-whatsapp mt-8">
                            <MessageCircle className="w-5 h-5" aria-hidden="true" /> {price.cta}
                        </a>
                    </div>
                    <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 list-none p-0">
                        {price.factors.map((f) => {
                            const Icon = IconMap[f.icon] || Layers
                            return (
                                <li key={f.title} className="framed-soft bg-surface-2 px-4 py-5 sm:px-5">
                                    <Icon className="w-6 h-6 text-accent" aria-hidden="true" />
                                    <h3 className="font-heading font-bold text-fg mt-4">{f.title}</h3>
                                    <p className="text-sm text-fg-muted mt-1">{f.desc}</p>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </section>
    )
}
