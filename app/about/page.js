import Link from 'next/link'
import {
    ArrowRight, MessageCircle, Phone, Mail, MapPin, Clock, Navigation,
    FileText, Layers, CheckCircle,
} from 'lucide-react'
import { breadcrumbSchema, jsonLdGraph, jsonLdScript } from '@/lib/schema'
import { BASE_URL, GMB_DIRECTIONS_URL } from '@/lib/data'
import { cld, cldPoster } from '@/lib/cloudinary'
import GoogleBusinessCard from '@/components/GoogleBusinessCard'

/*
 * About page.
 *
 * Company facts here are the ones the business publishes on its own printed
 * collateral (GSTIN, proprietor, machine bed sizes, per-material cutting
 * limits). Contact details deliberately match lib/schema.js rather than the
 * printed flyer - the flyer lists rgtechlaser.com and a gmail address, and the
 * site has always used this domain and admin@. Two published addresses for one
 * business is exactly what confuses customers and structured-data validators,
 * so one source of truth wins.
 */

export const metadata = {
    // The layout appends ' | RG Tech Engineering Works'. Naming the brand
    // here too rendered it twice and pushed the keyword out of the result.
    title: 'About Our CNC Laser Cutting Unit in Chennai',
    description:
        'A CNC fiber laser cutting and metal fabrication unit in Ayanambakkam, Chennai. Steel cut to 45 mm on an 8000 x 2500 mm bed. See who we are.',
    alternates: { canonical: '/about' },
    openGraph: {
        title: 'About RG Tech Engineering Works',
        description:
            'CNC fiber laser cutting and metal fabrication in Chennai. Job work, prototypes and bulk orders, cut from your drawing.',
        url: `${BASE_URL}/about`,
        images: [
            {
                url: '/og?title=About+RG+Tech+Engineering&sub=CNC+Fiber+Laser+Cutting+%E2%80%94+Chennai',
                width: 1200,
                height: 630,
                alt: 'About RG Tech Engineering Works',
            },
        ],
    },
}

/* Cutting limits by material, as published on the company's own spec sheet. */
const MATERIALS = [
    { material: 'Mild steel (MS)', limit: '45 mm' },
    { material: 'Stainless steel (SS 304, 316, 430)', limit: '45 mm' },
    { material: 'Aluminium', limit: '30 mm' },
    { material: 'Copper', limit: '16 mm' },
    { material: 'Brass', limit: '16 mm' },
]

/*
 * What we make. Every photograph is RG Tech's own work, from lib/works.js, and
 * each tile links to the page for that kind of job.
 */
const MAKES = [
    {
        src: '/works/steel-gates/rg-work-37.jpg',
        alt: 'Modern compound gate with laser-cut mandala panels and wood-finish slats',
        title: 'Steel gates',
        body: 'Main gates, sliding gates and wicket doors.',
        href: '/chennai/steel-gates',
    },
    {
        src: '/works/decorative-metal-panels/rg-work-63.jpg',
        alt: 'Backlit false-ceiling panel with a laser-cut floral jali in a tapered recess',
        title: 'Jali and decorative panels',
        body: 'Screens, ceilings, partitions and covers.',
        href: '/chennai/decorative-metal-panels',
    },
    {
        src: '/works/fabrication-services/rg-work-61.jpg',
        alt: 'Office desk and bench with laser-cut geometric steel leg panels',
        title: 'Fabricated pieces',
        body: 'Cut, bent, welded and finished here.',
        href: '/chennai/fabrication-services',
    },
    {
        src: '/works/sheet-metal-laser-cutting-services/rg-work-13.jpg',
        alt: 'Steel business name plate with a crown logo and script lettering',
        title: 'Name plates and signs',
        body: 'Engraved or cut, in Tamil or English.',
        href: '/chennai/name-engraving-services',
    },
]

/* What a customer can hold us to. Each one is a step in the job, not a claim
 * about quality that nobody could check. */
const PROMISES = [
    { Icon: FileText, title: 'You approve the file', body: 'We redraw a sketch or photo as a cutting file and send it back. Nothing is cut before you say yes.' },
    { Icon: Clock, title: 'A quote in 24 business hours', body: 'Itemised from your drawing, with material, thickness and quantity.' },
    { Icon: CheckCircle, title: 'Checked before dispatch', body: 'Dimensions are checked and parts are packed before they leave the workshop.' },
    { Icon: Layers, title: 'One piece or a batch', body: 'A single prototype is as welcome as a production run.' },
]

export default function AboutPage() {
    /*
     * organizationSchema is NOT repeated here. app/layout.js already emits it on
     * every page with the same @id, so including it again put two byte-identical
     * 23-key Organization nodes in the markup. Google merges them by @id, so it
     * was never wrong - just ~2KB of duplication on the one page most likely to
     * be read for company facts. The AboutPage node still points at the entity
     * through `about`, which is what carries the relationship.
     */
    const graph = jsonLdGraph({
        '@type': 'AboutPage',
        '@id': `${BASE_URL}/about#webpage`,
        url: `${BASE_URL}/about`,
        name: 'About RG Tech Engineering Works',
        description:
            'CNC fiber laser cutting and metal fabrication in Ayanambakkam, Chennai.',
        about: { '@id': `${BASE_URL}/#organization` },
    }, breadcrumbSchema(
        [{ name: 'Home', url: BASE_URL }, { name: 'About', url: `${BASE_URL}/about` }],
        `${BASE_URL}/about`
    ))

    return (
        <div className="bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(graph)} />

            {/* Hero */}
            <section className="section hero-gradient relative overflow-hidden">
                <div className="hero-grid-paper" aria-hidden="true" />
                <div className="shell relative z-10 grid items-center gap-8 lg:grid-cols-[6fr_5fr] lg:gap-16">
                    <div>
                        <p className="eyebrow mb-4">About RG Tech</p>
                        <h1 className="display-title text-fg mb-6 text-balance">
                            A CNC laser cutting workshop{' '}
                            <span className="text-accent">in Ayanambakkam, Chennai</span>
                        </h1>
                        <p className="section-lead max-w-[52ch]">
                            RG Tech Engineering Works cuts, bends, welds and finishes metal for
                            fabricators, OEMs, architects and homeowners across Tamil Nadu.
                        </p>
                    </div>
                    <div className="framed overflow-hidden">
                        <img
                            src={cldPoster('/videos/rg-video-01.mp4', 1000)}
                            alt="RG Tech's fiber laser cutting a perforated circular panel on the bed"
                            width={1000}
                            height={750}
                            fetchPriority="high"
                            className="aspect-[4/3] w-full object-cover lg:aspect-[5/5]"
                        />
                    </div>
                </div>
            </section>

            {/* Who we are */}
            <section className="section md:">
                <div className="shell sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <div>
                        <p className="eyebrow mb-3">Who We Are</p>
                        <h2 className="section-title text-fg mb-6">
                            A job-work shop with <span className="text-accent">two laser beds</span>
                        </h2>
                        <div className="space-y-5 text-fg-muted text-base leading-relaxed">
                            <p>
                                Most of what leaves the floor is job work. A customer sends a drawing,
                                a material and a quantity, and gets back cut parts.
                            </p>
                            <p>
                                That covers a wide range: a single prototype bracket, a production run of
                                sheet metal panels, a laser-cut jali screen for a temple or a villa
                                elevation, a steel gate, or a batch of name plates.
                            </p>
                            <p>
                                We quote from your file rather than a rate card, because a 2 mm mild
                                steel part and a 25 mm plate take very different machine time. Send a
                                DXF with material and quantity and you get an itemised quote within 24
                                business hours.
                            </p>
                        </div>
                    </div>

                    {/* Registered particulars */}
                    <div className="bg-surface-2 rounded-2xl sm:rounded-3xl border border-line p-6 sm:p-8">
                        <p className="eyebrow mb-5">Registered Particulars</p>
                        <dl className="divide-y divide-line">
                            {[
                                ['Legal name', 'RG Tech Engineering Works'],
                                ['Proprietor', 'Surya Narayanan Gopikrishnan'],
                                ['GSTIN', '33HGZPS9605D1ZP'],
                                ['Business', 'CNC fiber laser cutting & metal fabrication'],
                                ['Location', 'Ayanambakkam, Chennai - 600095'],
                                ['Working hours', 'Monday to Saturday, 09:00 - 19:00'],
                            ].map(([term, value]) => (
                                <div key={term} className="py-3.5 grid sm:grid-cols-[9rem_1fr] gap-1 sm:gap-4">
                                    <dt className="meta-label text-fg-subtle sm:pt-0.5">{term}</dt>
                                    <dd className="text-sm font-semibold text-fg">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* What we make */}
            <section className="section bg-surface-2">
                <div className="shell">
                    <h2 className="section-title text-fg mb-8 sm:mb-10">
                        What leaves <span className="text-accent">our workshop</span>
                    </h2>
                    <ul className="grid list-none grid-cols-2 gap-x-3 gap-y-6 p-0 sm:gap-6 lg:grid-cols-4">
                        {MAKES.map(({ src, alt, title, body, href }) => (
                            <li key={href}>
                                <Link href={href} className="group block">
                                    <span className="block overflow-hidden rounded-2xl">
                                        <img
                                            src={cld(src, { width: 640, height: 640, crop: 'fill', gravity: 'auto', dpr: false })}
                                            alt={alt}
                                            width={640}
                                            height={640}
                                            loading="lazy"
                                            decoding="async"
                                            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                        />
                                    </span>
                                    <span className="mt-3 flex items-start justify-between gap-2 font-heading font-bold leading-snug text-fg">
                                        {title}
                                        <ArrowRight className="mt-0.5 h-4 w-4 flex-none text-accent" aria-hidden="true" />
                                    </span>
                                    <span className="mt-1 block text-sm text-fg-muted">{body}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Machine capacity */}
            <section className="section md:">
                <div className="shell sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    <div>
                        <p className="eyebrow mb-3">Capacity</p>
                        <h2 className="section-title text-fg mb-6">
                            How thick and <span className="text-accent">how large we cut</span>
                        </h2>
                        <p className="section-lead mb-8">
                            Two beds cover everything from small brackets to full-sheet architectural
                            panels without splitting a job across setups.
                        </p>
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            {['8000 x 2500 mm', '3000 x 1500 mm'].map((size, i) => (
                                <div key={size} className="rounded-2xl border border-line bg-surface-2 p-4 sm:p-6">
                                    <p className="meta-label text-fg-subtle mb-2">
                                        {i === 0 ? 'Large bed' : 'Second bed'}
                                    </p>
                                    <p className="font-heading text-lg font-bold text-fg sm:text-2xl">{size}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Scrolls inside its own container so the page never does. */}
                    <div className="overflow-x-auto rounded-2xl border border-line">
                        <table className="w-full border-collapse text-sm">
                            <caption className="sr-only">
                                Maximum cutting thickness by material
                            </caption>
                            <thead>
                                <tr className="bg-surface-2">
                                    <th scope="col" className="text-left meta-label text-fg-subtle px-6 py-4">
                                        Material
                                    </th>
                                    <th scope="col" className="text-right meta-label text-fg-subtle px-6 py-4">
                                        Max thickness
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {MATERIALS.map(({ material, limit }) => (
                                    <tr key={material} className="border-t border-line">
                                        <td className="px-6 py-3.5 font-semibold text-fg">{material}</td>
                                        <td className="px-6 py-3.5 text-right font-semibold text-accent whitespace-nowrap">
                                            {limit}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* What to expect */}
            <section className="section on-dark surface-dark">
                <div className="shell grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
                    <h2 className="section-title text-white">
                        What to expect <span className="text-accent">when you send us a job</span>
                    </h2>
                    <ul className="grid list-none gap-x-10 gap-y-7 p-0 sm:grid-cols-2">
                        {PROMISES.map(({ Icon, title, body }) => (
                            <li key={title} className="flex gap-4">
                                <Icon className="mt-0.5 h-6 w-6 flex-none text-accent" aria-hidden="true" />
                                <span>
                                    <span className="block font-heading font-bold text-white">{title}</span>
                                    <span className="mt-1 block text-sm leading-relaxed text-white/75">{body}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Contact. GoogleBusinessCard is a full-width band of its own, so it
                sits after this section rather than inside the grid. */}
            <section className="section md:">
                <div className="shell max-w-3xl sm:px-6">
                    <div>
                        <p className="eyebrow mb-3">Find Us</p>
                        <h2 className="section-title text-fg mb-8">
                            Visit us in <span className="text-accent">Ayanambakkam</span>
                        </h2>
                        <ul className="grid gap-6 sm:grid-cols-2">
                            <li className="flex items-start gap-4">
                                <span className="inline-flex flex-shrink-0">
                                    <MapPin className="w-5 h-5 text-accent" />
                                </span>
                                <div>
                                    <p className="meta-label text-fg-subtle mb-1.5">Address</p>
                                    <p className="text-sm text-fg-muted leading-relaxed">
                                        Door No. 63, B&amp;C Flat, Galaxy Company Salai,<br />
                                        Ponniamman Nagar, Ayanambakkam,<br />
                                        Chennai - 600095, Tamil Nadu
                                    </p>
                                    <a href={GMB_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-accent-ink hover:underline">
                                        <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <span className="inline-flex flex-shrink-0">
                                    <Phone className="w-5 h-5 text-accent" />
                                </span>
                                <div>
                                    <p className="meta-label text-fg-subtle mb-1.5">Phone</p>
                                    <a href="tel:+916380736439" className="block text-sm font-semibold text-fg hover:text-accent transition-colors">
                                        +91 63807 36439
                                    </a>
                                    <a href="tel:+916369221078" className="block text-sm font-semibold text-fg hover:text-accent transition-colors">
                                        +91 63692 21078
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <span className="inline-flex flex-shrink-0">
                                    <Mail className="w-5 h-5 text-accent" />
                                </span>
                                <div>
                                    <p className="meta-label text-fg-subtle mb-1.5">Email</p>
                                    <a href="mailto:admin@rgtechengineeringworks.com" className="text-sm font-semibold text-fg hover:text-accent transition-colors break-all">
                                        admin@rgtechengineeringworks.com
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <span className="inline-flex flex-shrink-0">
                                    <Clock className="w-5 h-5 text-accent" />
                                </span>
                                <div>
                                    <p className="meta-label text-fg-subtle mb-1.5">Hours</p>
                                    <p className="text-sm text-fg-muted">Monday to Saturday, 09:00 - 19:00</p>
                                </div>
                            </li>
                        </ul>

                        <div className="flex flex-col sm:flex-row gap-4 mt-10">
                            <Link href="/contact" className="btn btn-primary">
                                Request a Quote <ArrowRight className="w-4 h-4" />
                            </Link>
                            <a
                                href="https://wa.me/916380736439"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-whatsapp"
                            >
                                <MessageCircle className="w-5 h-5" /> WhatsApp Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <GoogleBusinessCard />
        </div>
    )
}
