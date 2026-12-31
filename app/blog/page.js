import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { BASE_URL } from '@/lib/data'
import { getPosts, resolveImage } from '@/lib/sanity'
import { ORG_ID, breadcrumbSchema, jsonLdGraph, jsonLdScript } from '@/lib/schema'

const BASE = BASE_URL

/*
 * 5 minutes, not an hour.
 *
 * Posts are published straight into Sanity by the publish-blog cron, with no
 * deploy involved, so this window is the only thing that decides how long a new
 * article stays invisible here. At 3600 a post was live at its own URL but
 * missing from the listing and the sitemap for up to an hour.
 */
export const revalidate = 300

export const metadata = {
    // Brand removed: the layout template already appends it.
    title: 'Laser Cutting Guides | Cost, Design and Metals',
    description:
        'Laser cutting guides from a Chennai workshop: how it works, which metal to choose, how to prepare a DXF file, what tolerance to expect and what it costs.',
    alternates: { canonical: '/blog' },
    openGraph: {
        title: 'Laser Cutting Guides | RG Tech',
        description:
            'How laser cutting works, which metal to choose, how to prepare a file and what it costs.',
        url: `${BASE}/blog`,
        type: 'website',
        images: [
            {
                url: `${BASE}/og?title=Laser+Cutting+Guides&sub=Cost%2C+design+and+metals`,
                width: 1200,
                height: 630,
                alt: 'RG Tech laser cutting guides',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Laser Cutting Guides | RG Tech',
        description:
            'How laser cutting works, which metal to choose, how to prepare a file and what it costs.',
        images: [`${BASE}/og?title=Laser+Cutting+Guides&sub=Cost%2C+design+and+metals`],
    },
}

/*
 * The guides in the order a job happens. The first slug in each stage is the
 * one shown with its picture, chosen so no picture appears twice. A post that
 * is not listed here goes under "New guides" at the top, so a newly published
 * one is never missing.
 */
const STAGES = [
    {
        title: 'Learn the basics',
        slugs: ['what-is-cnc-fiber-laser-cutting', 'how-cnc-laser-cutting-works', 'materials-that-can-be-laser-cut'],
        link: { text: 'Laser cutting services', href: '/chennai/laser-cutting-services' },
    },
    {
        title: 'Choose the process and metal',
        slugs: ['laser-cutting-vs-plasma-cutting', 'laser-cutting-vs-waterjet-cutting', 'stainless-steel-grades-304-vs-316-vs-430'],
        link: { text: 'Stainless steel laser cutting', href: '/chennai/stainless-steel-laser-cutting' },
    },
    {
        title: 'Design the part and the file',
        slugs: ['laser-cut-jali-design-guide', 'dxf-file-preparation-for-laser-cutting', 'sheet-metal-bending-after-laser-cutting'],
        link: { text: 'Laser cut design gallery', href: '/gallery' },
    },
    {
        title: 'Plan the cost and accuracy',
        slugs: ['laser-cutting-cost-guide', 'laser-cutting-tolerances-explained', 'how-engineering-workshops-dispose-of-metal-waste'],
        link: { text: 'Laser cutting job work', href: '/chennai/laser-cutting-job-work' },
    },
]

function stagesFor(posts) {
    const bySlug = new Map(posts.map((p) => [p.slug, p]))
    const placed = new Set(STAGES.flatMap((s) => s.slugs))
    const fresh = posts.filter((p) => !placed.has(p.slug))
    return [
        ...(fresh.length ? [{ title: 'New guides', posts: fresh }] : []),
        ...STAGES.map((s) => ({ ...s, posts: s.slugs.map((slug) => bySlug.get(slug)).filter(Boolean) })),
    ].filter((s) => s.posts.length > 0)
}

export default async function BlogPage() {
    const posts = await getPosts()
    const stages = stagesFor(posts)
    const pageUrl = `${BASE}/blog`

    const graph = jsonLdGraph(
        {
            '@type': 'CollectionPage',
            '@id': `${pageUrl}#collection`,
            name: 'Laser Cutting Guides',
            url: pageUrl,
            publisher: { '@id': ORG_ID },
            mainEntity: {
                '@type': 'ItemList',
                numberOfItems: posts.length,
                itemListElement: stages.flatMap((s) => s.posts).map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: p.title,
                    url: `${pageUrl}/${p.slug}`,
                })),
            },
        },
        breadcrumbSchema(
            [
                { name: 'Home', url: BASE },
                { name: 'Guides', url: pageUrl },
            ],
            pageUrl
        )
    )

    return (
        <div className="bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(graph)} />

            <section className="section hero-gradient relative overflow-hidden">
                <div className="hero-grid-paper" aria-hidden="true" />
                <div className="shell relative z-10">
                    <h1 className="display-title text-fg">
                        Laser cutting <span className="text-accent">guides</span>
                    </h1>
                    <p className="section-lead mt-5 max-w-[54ch]">
                        Written by the people who run the machines in Chennai. Start at the stage your job
                        is in, from the first idea to the quote.
                    </p>
                </div>
            </section>

            {stages.length > 0 ? (
                stages.map(({ title, posts: [lead, ...rest], link }, i) => {
                    const img = resolveImage(lead, 'mainImageUrl', 'mainImage', 900)
                    return (
                        <section key={title} className={`border-t border-line py-10 sm:py-16 ${i % 2 ? 'bg-surface-2' : 'bg-white'}`}>
                            <div className="shell">
                                <h2 className="section-title text-fg mb-6 sm:mb-8">{title}</h2>
                                <div className="grid gap-x-12 gap-y-4 lg:grid-cols-2">
                                    <article>
                                        <Link href={`/blog/${lead.slug}`} className="group block">
                                            {img && (
                                                <span className="relative block aspect-[16/9] overflow-hidden rounded-2xl bg-surface-3">
                                                    <Image
                                                        src={img}
                                                        alt={lead.mainImageAlt || lead.title}
                                                        fill
                                                        sizes="(max-width: 1023px) 100vw, 50vw"
                                                        priority={i === 0}
                                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                                    />
                                                </span>
                                            )}
                                            <h3 className="subsection-title mt-4 text-fg group-hover:underline">{lead.title}</h3>
                                            <p className="mt-2 text-fg-muted line-clamp-2 sm:line-clamp-3">{lead.summary}</p>
                                            <span className="mt-2 block text-sm text-fg-muted">{lead.readTime || '5 min read'}</span>
                                        </Link>
                                    </article>

                                    <div className="flex flex-col">
                                        <div className="divide-y divide-line border-y border-line lg:border-t-0">
                                            {rest.map((post) => (
                                                <article key={post.slug}>
                                                    <Link href={`/blog/${post.slug}`} className="group block py-5 lg:first:pt-0">
                                                        <h3 className="card-title text-fg group-hover:underline">{post.title}</h3>
                                                        <p className="mt-2 hidden text-fg-muted line-clamp-3 sm:block">{post.summary}</p>
                                                        <span className="mt-1.5 block text-sm text-fg-muted">{post.readTime || '5 min read'}</span>
                                                    </Link>
                                                </article>
                                            ))}
                                        </div>
                                        {link && (
                                            <Link href={link.href} className="mt-3 inline-flex items-center gap-1.5 self-start py-2 font-semibold text-accent-ink hover:underline">
                                                {link.text} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </section>
                    )
                })
            ) : (
                <section className="section border-t border-line">
                    <p className="shell text-fg-muted">The guides are not loading right now. Please try again in a few minutes.</p>
                </section>
            )}

            <section className="section on-dark surface-dark">
                <div className="shell text-center">
                    <h2 className="section-title text-white">
                        Question about <span className="text-accent">your own part?</span>
                    </h2>
                    <p className="section-lead mx-auto mt-4 max-w-xl text-white/75">
                        Send a drawing or a photo. An itemised quote comes back within 24 business hours.
                    </p>
                    <Link href="/contact" className="btn btn-primary btn-lg mt-8">Get a quote</Link>
                </div>
            </section>
        </div>
    )
}
