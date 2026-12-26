import Link from 'next/link'
import Image from 'next/image'
import {
    Zap, Layers, Wind, Shield, Ruler, Clock, Send, FileText, Truck,
    ArrowRight, MessageCircle, Phone, Check, CheckCircle, Plus,
} from 'lucide-react'
import { STAINLESS_STEEL, stainlessSteelCopy, stainlessSteelUrl, stainlessSteelFaqs, stainlessSteelSubServices, STAINLESS_STEEL_CITIES } from '@/lib/stainlessSteel'
import { otherMaterials } from '@/lib/materialPillars'
import { CITIES } from '@/lib/cities'
import CityDirectory from '@/components/Service/CityDirectory'
import GoogleRating from '@/components/GoogleRating'
import JustdialBadge from '@/components/JustdialBadge'

/*
 * Stainless steel laser cutting pillar.
 *
 * A separate layout from ServiceClient, as specified: hero, works, pain points,
 * three-step process, sub-categories, FAQs, articles. It shares the design
 * system - .btn, .stamp, .framed, .eyebrow, the FAQ accordion - so it reads as
 * the same site, but none of the section structure is inherited.
 *
 * A server component. `works` and `articles` arrive as already-rendered
 * elements from the route for the same reason they do in ServiceClient: it
 * keeps the Cloudinary manifest and the Sanity client out of the browser.
 */

const IconMap = { Zap, Layers, Wind, Shield, Ruler, Clock, Send, FileText, Truck }



const HERO_CREDENTIALS = ['15+ Years', '1000+ Projects']

const OTHER_CITIES = Object.values(CITIES)

export default function StainlessSteelPage({ city, works, articles }) {
    const copy = stainlessSteelCopy(city)
    const a = STAINLESS_STEEL
    // Day 5 page fix (2026-12-26): Chennai only, so the three other city
    // copies stay as they are until their own turn.
    const fix = city.isPrimary ? a.chennaiFix : null
    const heroBadge = fix?.heroBadge || a.heroBadge

    /* Other cities this pillar is routed in. The "Also Serving" band below is
     * skipped entirely if this is ever empty, rather than rendering a heading
     * with no links under it. */
    const otherCities = OTHER_CITIES.filter(
        (c) => c.slug !== city.slug && STAINLESS_STEEL_CITIES.includes(c.slug)
    )

    return (
        <div className="bg-white">

            {/* ── 1. Hero ─────────────────────────────────────────────────── */}
            <section className="section hero-gradient relative overflow-hidden py-16 md:">
                <div className="hero-grid-paper" aria-hidden="true" />
                <div className="shell sm:px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div>
                            <p className="stamp mb-6">
                                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                                {a.stamp}
                            </p>

                            <h1 className="display-title text-fg mb-6 text-balance">
                                Stainless Steel Laser Cutting{' '}
                                <span className="text-accent">Services in {city.name}</span>
                            </h1>

                            <p className="section-lead mb-9 max-w-[52ch]">{fix?.lead || a.lead}</p>

                            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                                <a href="https://wa.me/916380736439" className="btn btn-whatsapp">
                                    <MessageCircle className="w-5 h-5" /> WhatsApp Now
                                </a>
                                <a href="/contact" className="btn btn-secondary-light">
                                    Get Technical Quote <ArrowRight className="w-4 h-4" />
                                </a>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-9 pt-7 border-t border-line">
                                <GoogleRating />
                                <JustdialBadge />
                                {!fix && <span className="hidden sm:block w-px h-8 bg-line" aria-hidden="true" />}
                                <span className={fix ? 'flex items-center gap-x-6 whitespace-nowrap' : 'contents'}>
                                    {HERO_CREDENTIALS.map((c) => (
                                        <span key={c} className="meta-label text-fg-subtle">{c}</span>
                                    ))}
                                </span>
                            </div>
                        </div>

                        {/* Desktop only, matching the other service heroes. The
                            sizes gate - not just the CSS - is what stops a phone
                            fetching a hero it never paints. */}
                        <div className="relative hidden lg:block">
                            <div className="framed relative z-10">
                                <Image
                                    src={a.heroImage}
                                    alt={`${a.heroAlt} - Stainless Steel Laser Cutting Services in ${city.name} | RG Tech Engineering`}
                                    width={1000}
                                    height={Math.round(1000 / a.heroRatio)}
                                    priority
                                    sizes="(max-width: 1023px) 2px, 50vw"
                                    style={{ aspectRatio: a.heroRatio }}
                                    className="w-full object-cover"
                                />
                            </div>
                            <div className="framed absolute -bottom-5 -left-4 xl:-left-8 px-5 py-4 z-20">
                                <p className="meta-label text-fg-subtle mb-1">{heroBadge.label}</p>
                                <p className="subsection-title text-fg">
                                    {heroBadge.value}<span className="text-accent">{heroBadge.unit}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Key facts (Chennai) ─────────────────────────────────────── */}
            {fix && (
                <section className="bg-white border-y border-line">
                    <div className="shell">
                        <ul className="grid grid-cols-2 lg:grid-cols-4 list-none p-0 m-0 divide-x divide-line">
                            {fix.factStrip.map((f, i) => {
                                const FIcon = IconMap[f.icon] || Shield
                                return (
                                    <li key={f.label} className={`flex items-center gap-3 px-4 sm:px-6 py-5 ${i >= 2 ? 'border-t lg:border-t-0 border-line' : ''}`}>
                                        <FIcon className="w-6 h-6 flex-none text-accent" aria-hidden="true" />
                                        <span>
                                            <span className="block font-heading font-bold text-fg text-base sm:text-lg leading-tight">{f.label}</span>
                                            <span className="block text-xs sm:text-sm text-fg-muted mt-0.5">{f.sub}</span>
                                        </span>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </section>
            )}

            {/* ── 2. Our works ────────────────────────────────────────────── */}
            {works}

            {/* ── 3. Why choose RG Tech - pain -> fix ─────────────────────── */}
            <section className="section bg-white border-t border-line">
                <div className="shell">
                    <div className="text-center mb-14">
                        <p className="eyebrow mb-3">{fix?.why.eyebrow || 'What Goes Wrong Elsewhere'}</p>
                        <h2 className="section-title text-fg">
                            {fix?.why.title[0] || 'Why Choose'}{' '}
                            <span className="text-accent">{fix?.why.title[1] || 'RG Tech Engineering'}</span>
                        </h2>
                        <p className="section-lead mt-4 max-w-2xl mx-auto">
                            {fix?.why.lead ||
                                'Thickness, edge quality and mill scale are what decide a stainless steel job. Here is what tends to go wrong, and what we do about it.'}
                        </p>
                    </div>

                    {/* Chennai: swipe row on a phone, the same grid from sm up. */}
                    <div className={fix
                        ? 'flex snap-x snap-mandatory overflow-x-auto no-scrollbar -mx-4 px-4 scroll-px-4 gap-4 pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible'
                        : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-5'}>
                        {a.painPoints.map((p) => {
                            const Icon = IconMap[p.icon] || Shield
                            return (
                                <div
                                    key={p.pain}
                                    className={`framed-soft bg-white p-6 flex flex-col hover:shadow-lg transition-shadow duration-300${fix ? ' w-[80%] flex-none snap-start sm:w-auto' : ''}`}
                                >
                                    <span className="inline-flex mb-5">
                                        <Icon className="w-5 h-5" />
                                    </span>
                                    <h3 className="card-title text-fg mb-2">{p.pain}</h3>
                                    <p className="text-sm text-fg-muted leading-relaxed">{fix && p.icon === 'Clock' ? fix.quoteFix : p.fix}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* ── Grade finder (Chennai) ─────────────────────────────────── */}
            {fix && (
                <section className="section bg-white border-t border-line">
                    <div className="shell">
                        <div className="max-w-3xl mb-10">
                            <p className="eyebrow mb-3">{fix.grades.eyebrow}</p>
                            <h2 className="section-title text-fg">
                                {fix.grades.title[0]} <span className="text-accent">{fix.grades.title[1]}</span>
                            </h2>
                            <p className="section-lead mt-4">{fix.grades.lead}</p>
                        </div>

                        <ul className="flex snap-x snap-mandatory overflow-x-auto no-scrollbar -mx-4 px-4 scroll-px-4 gap-3 pb-2 list-none sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible">
                            {fix.grades.items.map((g) => (
                                <li key={g.grade} className="framed-soft bg-white w-[72%] flex-none snap-start sm:w-auto flex flex-col">
                                    <div className="surface-dark on-dark px-5 pt-5 pb-6">
                                        <p className="meta-label text-white/60">Grade</p>
                                        <h3 className="font-heading font-extrabold text-5xl tracking-[-0.04em] text-white mt-2">{g.grade}</h3>
                                    </div>
                                    <div className="px-5 py-5">
                                        <p className="font-heading font-bold text-fg mb-3">{g.use}</p>
                                        <ul className="space-y-2 list-none p-0">
                                            {g.points.map((pt) => (
                                                <li key={pt} className="flex items-start gap-2.5 text-sm text-fg-muted">
                                                    <Check className="w-4 h-4 flex-none text-accent mt-0.5" aria-hidden="true" />
                                                    {pt}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <p className="text-fg-muted mt-6 max-w-3xl">{fix.grades.note}</p>
                        <p className="flex flex-wrap gap-x-5 mt-2">
                            {fix.grades.links.map((l) => (
                                <Link key={l.href} href={l.href} className="py-2 text-sm font-semibold text-accent hover:underline">
                                    {l.text} →
                                </Link>
                            ))}
                        </p>
                    </div>
                </section>
            )}

            {/* ── 4. How we work - three steps ────────────────────────────── */}
            <section className="section bg-surface-2 border-t border-line">
                <div className="shell">
                    <div className="text-center mb-14">
                        <p className="eyebrow mb-3">How We Work</p>
                        <h2 className="section-title text-fg">
                            {fix?.process.title[0] || 'From your reference to'}{' '}
                            <span className="text-accent">{fix?.process.title[1] || 'delivered parts'}</span>
                        </h2>
                        <p className="section-lead mt-4 max-w-2xl mx-auto">
                            Three steps. Nothing is cut until you have approved the file.
                        </p>
                    </div>

                    <ol className={fix
                        ? 'flex snap-x snap-mandatory overflow-x-auto no-scrollbar -mx-4 px-4 py-0 scroll-px-4 gap-4 pb-2 list-none md:grid md:grid-cols-3 md:gap-5 md:mx-0 md:px-0 md:pb-0 md:overflow-visible'
                        : 'grid md:grid-cols-3 gap-5 list-none p-0'}>
                        {a.process.map((s) => {
                            const Icon = IconMap[s.icon] || Send
                            return (
                                <li key={s.step} className={`framed-soft bg-white p-7 flex flex-col${fix ? ' w-[80%] flex-none snap-start md:w-auto' : ''}`}>
                                    <div className="flex items-center gap-4 mb-5">
                                        <span className="font-heading font-extrabold text-3xl leading-none tracking-[-0.04em] text-line-strong">
                                            {s.step}
                                        </span>
                                        <span className="inline-flex">
                                            <Icon className="w-5 h-5" />
                                        </span>
                                    </div>
                                    <h3 className="card-title text-fg mb-2">{s.title}</h3>
                                    <p className="text-sm text-fg-muted leading-relaxed">{s.desc}</p>
                                </li>
                            )
                        })}
                    </ol>
                </div>
            </section>

            {/* ── 5. Sub-categories ──────────────────────────────────────── */}
            <section className="section bg-white border-t border-line">
                <div className="shell">
                    <div className="text-center mb-14">
                        <p className="eyebrow mb-3">Stainless Steel Work We Take On</p>
                        <h2 className="section-title text-fg">
                            {fix?.sub.title[0] || 'Looking for something in stainless steel?'}{' '}
                            <span className="text-accent">{fix?.sub.title[1] || 'We cut it.'}</span>
                        </h2>
                        <p className="section-lead mt-4 max-w-2xl mx-auto">
                            If your job is not on this list, send it anyway - most of what
                            we cut started as a drawing nobody else would quote.
                        </p>
                    </div>

                    <ul className={fix ? 'grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 list-none p-0' : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0'}>
                        {stainlessSteelSubServices(city).map((s) => (
                            <li
                                key={s.name}
                                className={`framed-soft bg-white flex items-start ${fix ? 'px-3 py-3 gap-2 sm:px-5 sm:py-4 sm:gap-3' : 'px-5 py-4 gap-3'}`}
                            >
                                <Check className="w-4 h-4 flex-none text-accent mt-1" aria-hidden="true" />
                                <span>
                                    <span className="block font-heading font-bold text-[0.95rem] tracking-[-0.015em] text-fg">
                                        {s.name}
                                    </span>
                                    <span className="block text-sm text-fg-muted mt-0.5">{s.desc}</span>
                                </span>
                            </li>
                        ))}
                    </ul>

                    <div className="text-center mt-12">
                        <a href="https://wa.me/916380736439" className="btn btn-whatsapp">
                            <MessageCircle className="w-4 h-4" /> Send your drawing
                        </a>
                    </div>
                </div>
            
                    {/* Other materials, linked from the same chip style used by
                        the "Also Serving" band. Filtered to pillars actually
                        routed in this city, so no link can 404. */}
                    <div className="mt-14 pt-10 border-t border-line text-center">
                        <p className="eyebrow mb-4">Other Materials We Cut</p>
                        <ul className="flex flex-wrap justify-center gap-3 list-none p-0">
                            {otherMaterials(a.slug, city.slug).map((m) => (
                                    <li key={m.slug}>
                                        <Link
                                            href={`/${city.slug}/${m.slug}`}
                                            className="inline-flex items-center gap-2 framed-soft bg-surface-2 px-4 py-2.5 text-sm font-medium text-fg-muted hover:bg-white hover:border-accent-ink/40 hover:text-fg transition-colors"
                                        >
                                            <Layers className="w-3.5 h-3.5 text-accent" />
                                            {m.label} in {city.name}
                                        </Link>
                                    </li>
                            ))}
                        </ul>
                    </div>
                </section>

            {/* ── 6. FAQs ─────────────────────────────────────────────────── */}
            <section className="section bg-surface-2 border-t border-line">
                <div className="shell max-w-5xl">
                    <div className="text-center mb-12">
                        <p className="eyebrow mb-3">Support &amp; FAQ</p>
                        <h2 className="section-title text-fg">
                            {fix?.faq.title[0] || 'Stainless steel cutting'}{' '}
                            <span className="text-accent">{fix?.faq.title[1] || 'questions'}</span>
                        </h2>
                    </div>

                    {/* Two independent flex columns, not a grid - a grid row is
                        sized to its tallest cell, so opening one answer would
                        punch a hole in the row beside it. */}
                    <div className="faq-columns">
                        {[0, 1].map((col) => (
                            <div key={col} className="faq-column">
                                {stainlessSteelFaqs(city)
                                    .filter((_, i) => i % 2 === col)
                                    .map(([q, ans]) => (
                                        <details key={q} className="faq-card">
                                            <summary className="faq-q">
                                                <span>{q}</span>
                                                <Plus className="faq-icon" aria-hidden="true" />
                                            </summary>
                                            <div className="faq-a">{ans}</div>
                                        </details>
                                    ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Other cities ────────────────────────────────────────────
                Without this the three non-Chennai pillars would have no inbound
                link anywhere in the served HTML: this category has no locality
                pages to link up from, the header mega-menu only renders while it
                is open, and the footer carries the Chennai URL only. Four pages
                that cross-link each other are reachable from any one of them. */}
            <CityDirectory city={city} cities={otherCities} label="Stainless steel laser cutting" urlFor={stainlessSteelUrl} />

            {/* ── 7. Related articles ─────────────────────────────────────── */}
            {articles}

            {/* Closing CTA */}
            <section className="section on-dark surface-dark relative overflow-hidden">
                <div className="shell max-w-4xl relative z-10 text-center">
                    <h2 className="section-title text-white mb-6">
                        {fix?.cta.title[0] || `Stainless steel job in ${city.name}?`}{' '}
                        <span className="text-accent">{fix?.cta.title[1] || 'Send the drawing.'}</span>
                    </h2>
                    <p className="section-lead text-white/60 mb-10 max-w-2xl mx-auto">
                        {fix?.cta.lead || 'Itemised, engineer-verified pricing within 24 business hours.'}
                    </p>
                    {fix && (
                        <ul className="flex flex-wrap justify-center gap-3 list-none p-0 mb-10">
                            {fix.cta.checklist.map((item) => (
                                <li key={item} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
                                    <CheckCircle className="w-4 h-4 text-accent flex-none" aria-hidden="true" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/contact" className="btn btn-primary btn-lg">
                            Get Quote Now
                        </Link>
                        <a href="tel:+916380736439" className="btn btn-secondary-dark btn-lg">
                            <Phone className="w-4 h-4" /> +91 63807-36439
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}
