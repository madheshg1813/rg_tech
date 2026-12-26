import Link from 'next/link'
import { MessageCircle, Phone } from 'lucide-react'
import GalleryClient from '@/components/Gallery/GalleryClient'
import DeliveredWork from '@/components/Gallery/DeliveredWork'
import { galleryItems } from '@/lib/galleryData'
import { galleryGroups } from '@/lib/galleryWorks'
import { cld } from '@/lib/cloudinary'
import { ORG_ID, breadcrumbSchema, jsonLdGraph, jsonLdScript } from '@/lib/schema'

const BASE = 'https://www.rgtechengineeringworks.com'
const PAGE_URL = `${BASE}/gallery`
const TITLE = 'Laser Cut Designs Gallery | Gates, Doors, Jali'
const DESCRIPTION =
    'Laser cut designs gallery from RG Tech, Chennai: photos of delivered gates, doors, jali screens and signs, plus catalogue designs to choose from.'
const OG_IMAGE = {
    url: `${BASE}/og?title=Laser+Cut+Designs+Gallery&sub=Gates%2C+Doors%2C+Jali+and+Signs`,
    width: 1200,
    height: 630,
    alt: 'RG Tech laser cut designs gallery',
}

export const metadata = {
    // Brand removed: the layout template already appends it.
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: '/gallery' },
    openGraph: { title: `${TITLE} | RG Tech`, description: DESCRIPTION, url: PAGE_URL, type: 'website', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title: `${TITLE} | RG Tech`, description: DESCRIPTION, images: [OG_IMAGE.url] },
}

const STEPS = [
    { title: 'Pick a design', desc: 'Open a design and tap Ask for a price, or send your own photo or sketch.' },
    { title: 'Send your size', desc: 'Tell us the width, height, metal and where it will be fixed.' },
    { title: 'Approve the file', desc: 'We scale the pattern to your size and send it back before cutting.' },
]

export default function GalleryPage() {
    const graph = jsonLdGraph(
        {
            '@type': 'CollectionPage',
            '@id': `${PAGE_URL}#webpage`,
            name: 'Laser cut designs gallery',
            description: DESCRIPTION,
            url: PAGE_URL,
            about: { '@id': ORG_ID },
            mainEntity: {
                '@type': 'ItemList',
                itemListElement: galleryGroups.flatMap((g) => g.items).map((w, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    item: {
                        '@type': 'ImageObject',
                        name: w.caption,
                        description: w.alt,
                        contentUrl: new URL(cld(w.src, { width: 1200, dpr: false, ...(w.rot ? { angle: w.rot } : {}) }), BASE).href,
                    },
                })),
            },
        },
        breadcrumbSchema([{ name: 'Home', url: BASE }, { name: 'Gallery', url: PAGE_URL }], PAGE_URL)
    )

    return (
        <div className="bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(graph)} />

            <section className="section hero-gradient relative overflow-hidden">
                <div className="hero-grid-paper" aria-hidden="true" />
                <div className="shell sm:px-6 relative z-10 text-center">
                    <p className="eyebrow mb-4">Gallery</p>
                    <h1 className="display-title text-fg mb-6">
                        Laser Cut Designs <span className="text-accent">Gallery</span>
                    </h1>
                    <p className="section-lead max-w-2xl mx-auto">
                        Gates, doors, jali screens and signs we have made, and {Math.floor(galleryItems.length / 50) * 50}+
                        design images to choose from. Any design can be cut to your size.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
                        <a href="#designs" className="btn btn-secondary-light">Browse the designs</a>
                        <a href="https://wa.me/916380736439" className="btn btn-whatsapp">
                            <MessageCircle className="w-5 h-5" aria-hidden="true" /> Send your own design
                        </a>
                    </div>
                </div>
            </section>

            <DeliveredWork />
            <GalleryClient />

            <section className="section bg-white border-t border-line">
                <div className="shell">
                    <h2 className="section-title text-fg mb-8">
                        How to order a <span className="text-accent">laser cut design</span>
                    </h2>
                    <ol className="grid md:grid-cols-3 gap-x-10 gap-y-5 list-none p-0">
                        {STEPS.map((s, i) => (
                            <li key={s.title} className="flex gap-4 border-t border-line-strong pt-5">
                                <span className="font-heading font-extrabold text-3xl leading-none text-accent">{i + 1}</span>
                                <span>
                                    <span className="block font-heading font-bold text-lg text-fg">{s.title}</span>
                                    <span className="block text-fg-muted mt-1">{s.desc}</span>
                                </span>
                            </li>
                        ))}
                    </ol>
                    <p className="text-fg-muted mt-8">
                        Looking for temple or pooja room panels? See the{' '}
                        <Link href="/designs/gods" className="font-semibold text-accent hover:underline">god designs</Link>.
                        Have a drawing already? Go to{' '}
                        <Link href="/chennai/laser-cutting-services" className="font-semibold text-accent hover:underline">laser cutting services</Link>.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 mt-8">
                        <Link href="/contact" className="btn btn-primary">Get Quote Now</Link>
                        <a href="tel:+916380736439" className="btn btn-secondary-light">
                            <Phone className="w-4 h-4" aria-hidden="true" /> +91 63807-36439
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}
