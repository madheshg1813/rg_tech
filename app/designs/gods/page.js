import { godDesignGroups, faithTabs } from '@/lib/godDesigns'
import { BASE_URL } from '@/lib/data'
import { ORG_ID, breadcrumbSchema, jsonLdGraph, jsonLdScript } from '@/lib/schema'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import DesignFinder from '@/components/Gods/DesignFinder'
import GodDesignIndex, { waLink } from '@/components/Gods/GodDesignIndex'

/*
 * The design index - /designs/gods.
 *
 * Until the galleries were built this path was deliberately not a page: an
 * index of three tiles is not worth a route. With the set filled in it is the
 * obvious parent - every gallery links up to it, and it collects the picture
 * searches that name no particular subject ("laser cut god designs", "temple
 * panel designs").
 *
 * It now carries three faiths, so it holds everything with a filter across the
 * top and each faith also gets its own page underneath: /designs/gods/hindu,
 * /christian and /islamic. The galleries themselves stay flat at
 * /designs/gods/<slug> - they were published and indexed before the other two
 * faiths existed, and moving sixty pages to gain a tidier path would cost more
 * in redirects than the tidiness is worth.
 */

/* Where a panel ends up decides who makes the rest of it, so each place links
 * to the page for that work. */
const PLACES = [
    { place: 'Main gate', how: 'The deity or symbol is cut into the gate panel.', link: 'Steel gates', href: '/chennai/steel-gates' },
    { place: 'Front door', how: 'A cut panel set in a metal safety door.', link: 'Metal safety doors', href: '/chennai/metal-safety-doors' },
    { place: 'Pooja room', how: 'A screen, partition or wall panel.', link: 'Decorative metal panels', href: '/chennai/decorative-metal-panels' },
    { place: 'Temple or arch', how: 'Up to a full 8 ft arch, cut and welded.', link: 'Fabrication', href: '/chennai/fabrication-services' },
]

const ENQUIRY = 'laser cut religious panel designs'

/*
 * The Christian and Islamic groups hold one to four galleries each, which left
 * most of a row empty four times over. Here each faith is one section; its own
 * page still shows the finer groups.
 */
const FAITH_HEADING = { christian: 'Christian panels', islamic: 'Islamic panels' }

function hubSections(groups) {
    const out = []
    for (const section of groups) {
        const heading = FAITH_HEADING[section.faith]
        const open = heading && out.find((s) => s.group === heading)
        if (open) open.designs.push(...section.designs)
        else out.push({ ...section, group: heading || section.group, designs: [...section.designs] })
    }
    return out
}

export const metadata = {
    // No brand suffix - app/layout.js applies the "%s | RG Tech Engineering
    // Works" template, and adding one here double-brands the tab.
    title: 'Laser Cut God Designs for Pooja Rooms and Gates',
    description:
        'Laser cut god designs for pooja rooms, main gates and arches: Hindu, Christian and ' +
        'Islamic panels in steel, brass and copper, cut to your size in Chennai.',
    keywords: [
        'laser cut god designs',
        'deity panel designs',
        'pooja room laser cut panel',
        'christian laser cut panel',
        'islamic laser cut panel',
        'temple laser cutting design',
    ],
    alternates: { canonical: '/designs/gods' },
    openGraph: {
        title: 'Laser Cut God Designs for Pooja Rooms and Gates',
        description:
            'Hindu, Christian and Islamic panel designs for prayer rooms, gates and arches - cut in Chennai.',
        url: `${BASE_URL}/designs/gods`,
        type: 'website',
        siteName: 'RG Tech Engineering Works',
    },
}

export default function Page() {
    const sections = hubSections(godDesignGroups())
    const total = sections.reduce((n, s) => n + s.designs.length, 0)

    // Shared with the faith pages, so the tab counts match on both.
    const faiths = faithTabs()

    const pageUrl = `${BASE_URL}/designs/gods`
    const graph = jsonLdGraph(
        /*
         * A CollectionPage with an ItemList, not a Product list. These are
         * galleries of design renders; listing them as products would need
         * prices and availability we do not publish per design.
         */
        {
            '@type': 'CollectionPage',
            '@id': `${pageUrl}#collection`,
            name: 'Laser Cut God Designs',
            url: pageUrl,
            publisher: { '@id': ORG_ID },
            mainEntity: {
                '@type': 'ItemList',
                numberOfItems: total,
                itemListElement: sections.flatMap((section) =>
                    section.designs.map((d) => ({
                        '@type': 'ListItem',
                        name: d.name,
                        url: `${BASE_URL}${d.href}`,
                    }))
                ),
            },
        },
        breadcrumbSchema(
            [
                { name: 'Home', url: BASE_URL },
                { name: 'God Designs', url: pageUrl },
            ],
            pageUrl
        )
    )

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(graph)} />

            <GodDesignIndex
                hub
                title="Laser Cut God Designs"
                accent="for Pooja Rooms, Gates and Arches"
                lead={
                    `Choose from ${total} galleries of Hindu, Christian and Islamic designs. We cut ` +
                    `yours in steel, brass or copper at our Chennai workshop, from 1 ft to 8 ft.`
                }
                sections={sections}
                faiths={faiths}
                activeFaith="all"
                enquiry={ENQUIRY}
                finder={
                    <DesignFinder
                        whatsapp={waLink(ENQUIRY)}
                        designs={sections.flatMap((s) =>
                            s.designs.map((d) => ({
                                name: d.name,
                                names: [d.name, d.slug, d.alsoKnownAs || []].flat(),
                                href: d.href,
                                image: d.image,
                                count: d.count,
                            }))
                        )}
                    />
                }
            >
                <section className="on-dark surface-dark py-12 sm:py-16">
                    <div className="max-w-7xl mx-auto px-4 grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
                        <div>
                            <h2 className="section-title text-white">
                                Where will <span className="text-accent">your panel go?</span>
                            </h2>
                            <p className="mt-4 text-white/75">
                                The pictures above show the design, not a finished job. Tell us the place and
                                the opening size, and we confirm the metal, finish and price before cutting.
                            </p>
                        </div>
                        <ul className="list-none divide-y divide-white/15 p-0">
                            {PLACES.map(({ place, how, link, href }) => (
                                <li key={place} className="grid gap-x-6 gap-y-1 py-4 first:pt-0 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline">
                                    <span className="font-heading text-lg font-bold text-white">{place}</span>
                                    <span className="text-white/75">{how}</span>
                                    <Link href={href} className="inline-flex items-center gap-1.5 py-1 font-semibold text-accent hover:underline">
                                        {link} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </GodDesignIndex>
        </>
    )
}
