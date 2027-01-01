"use client"
import Link from 'next/link'
import Image from 'next/image'
import { 
    Phone, Mail, MapPin, Clock, ArrowRight, Shield, Target, Zap, 
    Wrench, CheckCircle, FileText, Package, Eye, Layers, Ruler, 
    Sparkles, Plus, MessageCircle, Wind, Scissors, PanelTop, Home, DoorOpen, Settings,
    Factory, Cpu, Building2, Paintbrush, Truck, Send, ShieldCheck
} from 'lucide-react'
import { SERVICE_IMAGE_POOLS } from '@/lib/data'
import { getRotationIndex, localizeText, buildAlt, resolveFaqs } from '@/lib/utils'
import GoogleBusinessCard from '@/components/GoogleBusinessCard'
import GoogleRating from '@/components/GoogleRating'
import JustdialBadge from '@/components/JustdialBadge'
import ServiceAreas from '@/components/Service/ServiceAreas'
import { MaterialGuide, PriceFactors } from '@/components/Service/PillarSections'

// Matches the home hero. The ISO credential is confirmed and carried by the
// standards ribbon instead of here, so these two stay on one line without
// wrapping and the clickable Google rating keeps the hero's proof slot.
const HERO_CREDENTIALS = ['15+ Years', '1000+ Projects']

const IconMap = {
    Phone, Mail, MapPin, Clock, ArrowRight, Shield, Target, Zap, 
    Wrench, CheckCircle, FileText, Package, Eye, Layers, Ruler, 
    Sparkles, Plus, MessageCircle, Wind, Scissors, PanelTop, Home, DoorOpen, Settings,
    Factory, Cpu, Building2, Paintbrush, Truck, Send
}

const ServiceClient = ({ content: baseContent, city, cityName, cityIndex, pathName, metaTitle, faqs, works, articles }) => {
    // On a locality page the locality is the place; on a non-Chennai pillar the
    // city itself is. Chennai's pillar keeps its original hand-written copy so
    // the existing indexed pages are unchanged.
    const place = cityName || (city && !city.isPrimary ? city.name : null)

    /*
     * Pillar-only overrides (Chennai pillar of a category, `place` empty).
     * Page-by-page fixes go here so the 190+ area copies that share this
     * template and data entry stay exactly as they are until their own turn.
     * Every field is optional; anything missing falls back to the shared copy.
     * `overrides` replaces shared fields of the same name (heroDesc,
     * capabilityDesc, capabilitiesList, processSteps) on the pillar only.
     */
    // An area page with its own copy (lib/areaPages.js) uses the same fields.
    const own = baseContent.areaView || null
    const pillar = own || (!place && baseContent.pillarOnly ? baseContent.pillarOnly : null)
    // Own copy is written for one place, so it must not have names swapped in.
    const localize = own ? (text) => text : localizeText
    const content = pillar?.overrides ? { ...baseContent, ...pillar.overrides } : baseContent
    const Icon = IconMap[content.mainIcon] || Settings;
    // h2 > h3 with no skipped level. Opt-in per pillar, so pages already
    // approved keep the markup they went live with.
    const SectionTag = pillar?.semanticHeadings ? 'h2' : 'h3'
    // Two cards per row on a phone instead of one long stack. Opt-in too.
    const compact = Boolean(pillar?.compactMobile)
    const CardTag = pillar?.semanticHeadings ? 'h3' : 'h4'
    const serviceKey = content.slug.split('/').pop()
    const pool = SERVICE_IMAGE_POOLS[serviceKey] || SERVICE_IMAGE_POOLS['laser-cutting-services']

    /*
     * Hero image: the category's own landing photograph, on the pillar AND on
     * every locality page.
     *
     * It used to be `place ? pool[cityIndex % pool.length] : content.heroImage`
     * - a gallery shot rotated by city, so Porur and Ambattur opened with
     * different pictures of the same service for no reason a reader could see.
     * One deliberate photograph per category is the stronger signal, and it is
     * the same asset everywhere so it caches once across all 846 pages.
     *
     * Falls back to the old behaviour if a category has no landing asset yet.
     */
    const displayHeroImage =
        content.landingImage || (place ? pool[cityIndex % pool.length] : content.heroImage)
    const heroRatio = content.landingImage ? (content.landingRatio || 4 / 3) : 4 / 3
    const displaySecondaryImage = place && !own
        ? pool[(cityIndex + 1) % pool.length]
        : (pillar?.secondaryImage || content.secondaryImage)
    const displayTitle = cityName
        ? `${content.name} in ${cityName}`
        : city && !city.isPrimary
            ? `${content.name} in ${city.name}`
            : content.title
    const displaySeoParagraph = place && !own
        ? localizeText(content.seoParagraph, place, cityIndex)
        : (pillar?.seoParagraph || content.seoParagraph)
    const displayWhyCards = pillar?.whyCards || content.whyCards.slice(0, 2)
    // Balanced sub-service grid: 4 items as 2x2, other counts as rows of three
    // with the last row centred, so no single card hangs off on its own.
    const subCount = content.subServices?.length || 0
    
    // Already rotated and localised on the server (see resolveFaqs) so that the
    // rendered text matches the FAQPage markup exactly.
    const displayFaqs = faqs ?? resolveFaqs(content, place, cityIndex)

    // Split into two balanced columns, first half then second half, so the
    // rendered order still reads down column one and then down column two.
    // Balanced rather than a fixed 4/4 because a service can carry fewer than
    // eight questions and a lopsided pair of columns looks like a mistake.
    const faqList = displayFaqs.slice(0, 8)
    const faqColumns = [
        faqList.slice(0, Math.ceil(faqList.length / 2)),
        faqList.slice(Math.ceil(faqList.length / 2)),
    ].filter((column) => column.length > 0)

    return (
        <div className="bg-white">
            {/* Service Hero */}
            <section className="section hero-gradient py-16 md: relative overflow-hidden">
                <div className="hero-grid-paper" aria-hidden="true" />
                <div className="shell sm:px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div>
                            <p className="stamp mb-6">
                                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                {pillar?.stamp || 'Certified Industrial Hub'}
                            </p>
                            <h1 className="display-title text-fg mb-6">
                                {displayTitle.split(' in ')[0]} <br />
                                <span className="text-accent">{displayTitle.includes(' in ') ? `in ${displayTitle.split(' in ')[1]}` : ''}</span>
                            </h1>
                            <p className="section-lead mb-9 max-w-[50ch]">
                                {localize(content.heroDesc, place, cityIndex)}
                            </p>
                            {/* WhatsApp leads: it is the channel that actually
                                gets answered, so it is the filled button and it
                                comes first. The quote link stays available as
                                the white outline beside it. */}
                            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                                <a href="https://wa.me/916380736439" className="btn btn-whatsapp">
                                    <MessageCircle className="w-5 h-5" /> WhatsApp Now
                                </a>
                                <a href="/contact" className="btn btn-secondary-light">
                                    Get Technical Quote <ArrowRight className="w-4 h-4" />
                                </a>
                            </div>

                            {/* Same credibility line as the home hero. Sits under
                                the CTAs so the rating is the last thing read
                                before the decision, and it is a third-party claim
                                the visitor can click through and check. */}
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-9 pt-7 border-t border-line">
                                <GoogleRating />
                                <JustdialBadge />
                                {!pillar && <span className="hidden sm:block w-px h-8 bg-line" aria-hidden="true" />}
                                {pillar ? (
                                    <span className="flex items-center gap-x-6 whitespace-nowrap">
                                        {(pillar.credentials || HERO_CREDENTIALS).map((c) => (
                                            <span key={c} className="meta-label text-fg-subtle">{c}</span>
                                        ))}
                                    </span>
                                ) : HERO_CREDENTIALS.map((c) => (
                                    <span key={c} className="meta-label text-fg-subtle">{c}</span>
                                ))}
                            </div>
                        </div>

                        {/* Desktop only. On a phone this stacked below the copy
                            as a full-width block, pushing the CTAs and the
                            rating down the page for a shot that says nothing the
                            headline has not already said. Hidden at the same
                            breakpoint the two-column grid activates, so it is
                            shown exactly when there is a column to put it in.

                            `priority` stays on the Image: at lg and up this is
                            still the LCP element. Below lg the element is not
                            rendered at all, so nothing is fetched. */}
                        <div className="relative hidden lg:block">
                            <div className="framed relative z-10">
                                <Image
                                    src={displayHeroImage}
                                    alt={buildAlt({
                                        // The service name already arrives via metaTitle keywords, so
                                        // the subject describes what is actually in the frame instead
                                        // of repeating the heading. Per-category, from lib/data.js.
                                        metaTitle,
                                        subject:
                                            content.landingAlt ||
                                            'CNC fiber laser cutting machine in operation',
                                        location: place || 'Chennai',
                                    })}
                                    width={1000}
                                    height={Math.round(1000 / heroRatio)}
                                    priority
                                    /*
                                     * The 2px below is not a typo.
                                     *
                                     * display:none does NOT stop the browser
                                     * fetching an <img>, and `priority` emits a
                                     * <link rel=preload> that fires regardless
                                     * of CSS - so without this a phone
                                     * downloaded the full 828px hero, at high
                                     * priority, for a column it never paints.
                                     *
                                     * Preload and srcset both honour `sizes`, so
                                     * declaring a 2px slot below the lg
                                     * breakpoint makes the browser pick the
                                     * smallest candidate there (96w, a few KB)
                                     * and the real one from lg up, where this is
                                     * the LCP element and priority earns its keep.
                                     */
                                    sizes="(max-width: 1023px) 2px, 50vw"
                                    style={{ aspectRatio: heroRatio }}
                                    className="w-full object-cover"
                                />
                            </div>
                            <div className="framed absolute -bottom-5 -left-4 xl:-left-8 px-5 py-4 z-20 hidden lg:block">
                                <p className="meta-label text-fg-subtle mb-1">{pillar?.heroBadge?.[0] || 'Technical Reach'}</p>
                                <p className="subsection-title text-fg">
                                    {pillar?.heroBadge ? pillar.heroBadge[1] : <>Fast 24h <span className="text-accent">Response</span></>}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/*
             * Photo proof, straight after the hero and its trust strip - the
             * same position it holds on the home page. Delivered work is the
             * strongest thing on the page, so it runs before the copy rather
             * than after it.
             *
             * Rendered by the route rather than imported here: OurWorks resolves
             * 54 Cloudinary URLs through the 710-entry manifest, and this file
             * is a client component, so importing it would push that whole
             * manifest into the browser bundle. Passed in as an already-rendered
             * element it stays server-side. The route also decides who gets it -
             * pillar pages only, not the locality pages.
             */}
            {/* Key facts strip - pillar only. Four checkable facts straight
                under the hero, so the numbers a buyer compares come first. */}
            {pillar?.factStrip && (
                <section className="bg-white border-y border-line">
                    <div className="shell">
                        <ul className="grid grid-cols-2 lg:grid-cols-4 list-none p-0 m-0 divide-x divide-line">
                            {pillar.factStrip.map((f, i) => {
                                const FIcon = IconMap[f.icon] || Settings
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

            {works}

            {/*
              * Specialised work inside this category - the specific jobs people
              * search for, each a real line of work with its own description.
              *
              * PILLAR ONLY. cityName is set only on a locality page, so its
              * absence marks a pillar; repeating an identical 12-item list
              * across 822 locality pages would be duplicate content and would
              * dilute the very terms this section exists to earn.
              *
              * Shaped so any entry can later become its own page without the
              * data changing - the name is already the link text.
              */}
            {!cityName && content.subServices?.length > 0 && (
                <section className="section bg-white border-t border-line">
                    <div className="shell">
                        <div className="text-center mb-12">
                            <p className="eyebrow mb-3">{pillar?.subHeading?.eyebrow || `${content.name} We Take On`}</p>
                            <h2 className="section-title text-fg">
                                {pillar?.subHeading ? (
                                    <>{pillar.subHeading.title[0]}{' '}<span className="text-accent">{pillar.subHeading.title[1]}</span></>
                                ) : (
                                    <>Looking for something specific?{' '}<span className="text-accent">We cut it.</span></>
                                )}
                            </h2>
                            <p className="section-lead mt-4 max-w-2xl mx-auto">
                                {pillar?.subHeading?.lead ||
                                    'If your job is not on this list, send it anyway - most of what we cut started as a drawing nobody else would quote.'}
                            </p>
                        </div>

                        <ul
                            className={
                                !pillar
                                    ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0'
                                    : subCount === 4
                                        ? 'grid sm:grid-cols-2 gap-4 list-none p-0 max-w-4xl mx-auto'
                                        : 'flex flex-wrap justify-center gap-4 list-none p-0'
                            }
                        >
                            {content.subServices.map((sub) => (
                                <li
                                    key={sub.name}
                                    className={`framed-soft bg-white px-5 py-4 flex items-start gap-3${
                                        pillar && subCount !== 4
                                            ? ' w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]'
                                            : ''
                                    }`}
                                >
                                    <CheckCircle className="w-4 h-4 flex-none text-accent mt-1" aria-hidden="true" />
                                    <span>
                                        <span className="block font-heading font-bold text-[0.95rem] tracking-[-0.015em] text-fg">
                                            {sub.name}
                                        </span>
                                        <span className="block text-sm text-fg-muted mt-0.5">{sub.desc}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="text-center mt-12">
                            <a href="https://wa.me/916380736439" className="btn btn-whatsapp">
                                <MessageCircle className="w-4 h-4" /> {pillar?.subHeading?.cta || 'Send your drawing'}
                            </a>
                        </div>
                    </div>
                </section>
            )}

            {/* Content & SEO Grid */}
            <section className="section bg-white overflow-hidden">
                <div className="shell">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="order-2 lg:order-1">
                            <h2 className="section-title text-fg mb-8">
                                {pillar?.whyHeading ? (
                                    <>{pillar.whyHeading[0]} <br /><span className="text-accent">{pillar.whyHeading[1]}</span></>
                                ) : (
                                    <>Industrial Grade <br /><span className="text-accent">Precision & Excellence</span></>
                                )}
                            </h2>
                            <div className="prose prose-slate max-w-none mb-12">
                                <p className="section-lead" dangerouslySetInnerHTML={{ __html: displaySeoParagraph }} />
                            </div>
                            <div className={compact ? 'grid grid-cols-2 gap-3 sm:gap-6' : 'grid sm:grid-cols-2 gap-8'}>
                                {displayWhyCards.map((card, i) => {
                                    const WIcon = IconMap[card.icon] || Settings
                                    return (
                                        <div key={i} className={`${compact ? 'p-4 sm:p-7' : 'p-8'} rounded-2xl sm:rounded-3xl bg-surface-2 border border-line hover:shadow-xl transition-all`}>
                                            <WIcon className={`w-8 h-8 text-accent ${compact ? 'mb-3 sm:mb-6' : 'mb-6'}`} />
                                            <CardTag className="card-title text-fg mb-3">{card.title}</CardTag>
                                            <p className="text-sm text-fg-muted font-medium leading-relaxed">{localize(card.desc, cityName, cityIndex)}</p>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 relative">
                            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                <Image
                                    src={displaySecondaryImage}
                                    alt={buildAlt({
                                        metaTitle,
                                        subject: pillar?.secondaryAlt || 'Finished precision metal fabrication sample',
                                        location: place || 'Chennai',
                                    })}
                                    width={900}
                                    height={900}
                                    loading="lazy"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="w-full aspect-square object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-cta text-white p-8 rounded-3xl shadow-xl z-20 hidden md:block border-4 border-white">
                                <p className="text-4xl font-bold leading-none">{pillar?.imageBadge?.[0] || '24'}</p>
                                <p className="meta-label mt-1 opacity-80">{pillar?.imageBadge?.[1] || 'Hour Delivery'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*
              * Materials and thickness - pillar only, from the same capacity
              * table as the About page. Each row links to that material's own
              * page so the pillar passes its weight to the cluster.
              */}
            {pillar?.materials && (
                <section className="section bg-white border-t border-line">
                    <div className="shell">
                        <div className="max-w-3xl mb-10">
                            <p className="eyebrow mb-3">{pillar.materials.eyebrow}</p>
                            <h2 className="section-title text-fg">
                                {pillar.materials.heading[0]} <span className="text-accent">{pillar.materials.heading[1]}</span>
                            </h2>
                            <p className="section-lead mt-4">{pillar.materials.lead}</p>
                        </div>
                        <ul className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 list-none p-0">
                            {pillar.materials.rows.map((row) => {
                                const inner = (
                                    <>
                                        <span className="block meta-label text-fg-subtle">{row.material}</span>
                                        <span className="block text-3xl font-heading font-bold text-fg mt-2">{row.limit}</span>
                                        <span className="block text-sm text-fg-muted mt-1">{row.note}</span>
                                        {row.href && (
                                            <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent mt-3">
                                                {row.linkText} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                            </span>
                                        )}
                                    </>
                                )
                                return (
                                    <li key={row.material} className="framed-soft bg-white h-full">
                                        {row.href ? (
                                            <Link href={row.href} className="block h-full px-5 py-5 hover:bg-surface-2 transition-colors">
                                                {inner}
                                            </Link>
                                        ) : (
                                            <div className="px-5 py-5 h-full">{inner}</div>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                        <p className="text-sm text-fg-muted mt-6">
                            {pillar.materials.footnote}
                            {pillar.materials.footnoteLinks?.map((l) => (
                                <Link key={l.href} href={l.href} className="ml-3 font-semibold text-accent hover:underline whitespace-nowrap">
                                    {l.text} →
                                </Link>
                            ))}
                        </p>
                    </div>
                </section>
            )}

            {pillar?.guide && <MaterialGuide guide={pillar.guide} />}

            {/* Capabilities List */}
            <section className="section bg-surface-2">
                <div className="shell">
                    <div className="on-dark surface-dark rounded-2xl sm:rounded-3xl p-6 sm:p-12 md:p-20 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[120px]"></div>
                        <div className="relative z-10">
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                                <div>
                                    <p className="eyebrow mb-4">{pillar?.capabilityHeading?.eyebrow || 'Technical Benchmarks'}</p>
                                    <SectionTag className="section-title text-white">
                                        {pillar?.capabilityHeading?.title[0] || 'Machine'}{' '}
                                        <span className="text-accent">{pillar?.capabilityHeading?.title[1] || 'Capabilities'}</span>
                                    </SectionTag>
                                </div>
                                <p className="section-lead text-white/50 max-w-sm">{localize(content.capabilityDesc, cityName, cityIndex)}</p>
                            </div>
                            <div className={`grid ${compact ? 'grid-cols-2 max-md:gap-x-4 max-md:gap-y-6 ' : ''}md:grid-cols-2 ${pillar && (pillar.capabilitiesList || content.capabilitiesList).length === 4 ? '' : 'lg:grid-cols-3 '}gap-y-10 gap-x-16`}>
                                {(pillar?.capabilitiesList || content.capabilitiesList).map((item, i) => (
                                    <div key={i} className={`flex items-center group ${compact ? 'gap-3 md:gap-6' : 'gap-6'}`}>
                                        <div className="w-2 h-10 bg-cta rounded-full group-hover:scale-y-125 transition-transform"></div>
                                        <div>
                                            <p className="text-white/40 meta-label mb-1">{item.label}</p>
                                            <p className={`text-white font-bold ${compact ? 'text-base md:text-lg' : 'text-lg'}`}>{item.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {pillar?.price && <PriceFactors price={pillar.price} />}

            {/* Execution Process */}
            <section className="section bg-white">
                <div className="shell">
                    <div className="text-center mb-20">
                        <p className="eyebrow mb-4">{pillar?.process?.eyebrow || 'Quality Assurance'}</p>
                        {pillar?.process ? (
                            <h2 className="section-title text-fg">{pillar.process.title[0]} <span className="text-accent">{pillar.process.title[1]}</span></h2>
                        ) : (
                            <h3 className="section-title text-fg">Execution <span className="text-accent">Workflow</span></h3>
                        )}
                        <p className="section-lead mt-4 opacity-80">{pillar?.process?.lead || 'Precision and discipline from blueprint to finished part.'}</p>
                    </div>
                    <div className={`grid md:grid-cols-2 lg:grid-cols-${(content.processSteps.length === 4 || content.processSteps.length === 8) ? '4' : '3'} ${compact ? 'grid-cols-2 gap-x-3 gap-y-9 md:gap-10' : 'gap-10'}`}>
                        {content.processSteps.map((s, i) => (
                            <div key={i} className={`relative group ${compact ? 'p-4 pt-7 sm:p-10' : 'p-6 sm:p-10'} rounded-2xl sm:rounded-3xl bg-surface-2 hover:bg-white hover:shadow-2xl transition-all duration-300`}>
                                <div className="absolute -top-6 left-6 sm:left-10 w-14 h-14 bg-ink-2 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg border-4 border-white">
                                    {s.step}
                                </div>
                                <CardTag className="card-title text-fg mt-4 mb-3">{localize(s.title, cityName, cityIndex)}</CardTag>
                                <p className="text-sm text-fg-muted leading-relaxed font-medium opacity-80">{localize(s.desc, cityName, cityIndex)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/*
             * FAQ - two independent columns, NOT one 2x4 grid. Grid rows are
             * sized to the tallest cell in the row, so the previous
             * `grid-rows-4 grid-flow-col` version opened a card-sized hole in
             * every row of both columns as soon as one answer was expanded.
             * Splitting the list into two flex stacks keeps top-to-bottom
             * reading order and lets each column size itself.
             */}
            <section className="section bg-surface-2">
                <div className="shell max-w-5xl">
                    <div className="text-center mb-12">
                        <p className="eyebrow mb-3">Support &amp; FAQ</p>
                        <h2 className="section-title text-fg">
                            {pillar?.faqHeading?.[0] || 'Service'}{' '}
                            <span className="text-accent">{pillar?.faqHeading?.[1] || 'Queries'}</span>
                        </h2>
                    </div>
                    <div className="faq-columns">
                        {faqColumns.map((column, col) => (
                            <div key={col} className="faq-column">
                                {column.map((faq, i) => (
                                    <details key={i} className="faq-card">
                                        <summary className="faq-q">
                                            <span>{faq.q}</span>
                                            <Plus className="faq-icon" aria-hidden="true" />
                                        </summary>
                                        <div className="faq-a">{faq.a}</div>
                                    </details>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Locality mesh - after the FAQs */}
            <ServiceAreas
                city={city}
                serviceName={content.name}
                serviceKey={content.slug.split('/').pop()}
                cityName={cityName}
                directory={pillar?.areas}
            />

            {/* Google Business Profile */}
            <GoogleBusinessCard cityName={cityName} region={city?.name} />

            {/* Call to Action */}
            <section className="section on-dark surface-dark relative overflow-hidden">
                <div className="shell relative z-10 text-center">
                    <SectionTag className="section-title text-white mb-10">
                        {pillar?.cta ? (
                            <>{pillar.cta.title[0]} <span className="text-accent">{pillar.cta.title[1]}</span></>
                        ) : (
                            <>Ready to Start Your <span className="text-accent">Industrial Project?</span></>
                        )}
                    </SectionTag>
                    <p className="section-lead text-white/60 mb-12 max-w-2xl mx-auto">
                        {pillar?.cta?.lead || 'Engineer-verified quotes and DFM analysis available within 24 business hours.'}
                    </p>
                    {pillar?.cta && content.checklist?.length > 0 && (
                        <ul className="flex flex-wrap justify-center gap-3 list-none p-0 mb-12 max-w-4xl mx-auto">
                            {content.checklist.map((item) => (
                                <li key={item} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
                                    <CheckCircle className="w-4 h-4 text-accent flex-none" aria-hidden="true" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link href="/contact" className="btn btn-primary btn-lg">
                            Get Quote Now
                        </Link>
                        <a href="tel:+916380736439" className="btn btn-secondary-dark btn-lg">
                            +91 63807-36439
                        </a>
                    </div>
                </div>
            </section>

            {/* Recommended reading, last thing before the footer. Same slot
                pattern as {works} above: built by the route so this client
                component never pulls the Sanity client into the browser
                bundle, and so the route decides who gets it - pillars only. */}
            {articles}
        </div>
    )
}

export default ServiceClient;
