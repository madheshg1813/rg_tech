import { Phone, MessageCircle, Mail, Clock, MapPin, Check, Navigation } from 'lucide-react'
import ContactForm from '@/components/Home/ContactForm'
import GoogleBusinessCard from '@/components/GoogleBusinessCard'
import { BASE_URL, GMB_DIRECTIONS_URL } from '@/lib/data'
import { ORG_ID, breadcrumbSchema, jsonLdGraph, jsonLdScript } from '@/lib/schema'

export const metadata = {
    // Brand removed: the layout template already appends it.
    title: 'Get a Laser Cutting Quote in Chennai',
    description:
        'Send your drawing for a CNC laser cutting or metal fabrication quote in Chennai. Itemised quote in 24 business hours. Call +91 63807 36439.',
    alternates: { canonical: '/contact' },
    openGraph: {
        title: 'Contact RG Tech Engineering | Get a Laser Cutting Quote',
        description:
            'Send your DXF, STEP or sketch and get an itemised quote within 24 business hours from RG Tech Engineering, Chennai.',
        url: `${BASE_URL}/contact`,
        type: 'website',
        siteName: 'RG Tech Engineering Works',
        images: [
            {
                url: `${BASE_URL}/og?title=Contact+RG+Tech+Engineering&sub=Get+a+CNC+Laser+Cutting+Quote+in+24+Hours`,
                width: 1200,
                height: 630,
                alt: 'Contact RG Tech Engineering - CNC laser cutting quotes in Chennai',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Contact RG Tech Engineering | Get a Laser Cutting Quote',
        description: 'Itemised laser cutting and fabrication quotes within 24 business hours.',
        images: [`${BASE_URL}/og?title=Contact+RG+Tech+Engineering&sub=Get+a+CNC+Laser+Cutting+Quote+in+24+Hours`],
    },
}

const QUICK_ACTIONS = [
    {
        Icon: Phone,
        label: 'Call us',
        value: '+91 63807 36439',
        href: 'tel:+916380736439',
        note: 'Mon-Sat, 09:00-19:00',
    },
    {
        Icon: MessageCircle,
        label: 'WhatsApp',
        value: 'Send a drawing',
        href: 'https://wa.me/916380736439',
        note: 'Fastest for DXF and photos',
    },
    {
        Icon: Mail,
        label: 'Email',
        value: 'admin@rgtechengineeringworks.com',
        href: 'mailto:admin@rgtechengineeringworks.com',
        note: 'Detailed specifications',
    },
]

/* The details that decide a price. The sample message beside them uses all
 * four, so a visitor can copy its shape. */
const QUOTE_DETAILS = [
    { name: 'The drawing', note: 'DXF, DWG, STEP or PDF. A clear photo or hand sketch works too.' },
    { name: 'Material and thickness', note: 'For example mild steel, 6 mm.' },
    { name: 'Quantity', note: 'One piece or a batch.' },
    { name: 'Finish and delivery place', note: 'Bare, welded or powder coated, and your pincode.' },
]

export default function ContactPage() {
    const pageUrl = `${BASE_URL}/contact`

    const graph = jsonLdGraph(
        {
            "@type": "ContactPage",
            "@id": `${pageUrl}#contactpage`,
            "url": pageUrl,
            "name": "Contact RG Tech Engineering",
            "description":
                "Request a CNC fiber laser cutting or metal fabrication quote from RG Tech Engineering Works, Chennai.",
            "about": { "@id": ORG_ID },
            "inLanguage": "en-IN",
        },
        breadcrumbSchema(
            [
                { name: 'Home', url: BASE_URL },
                { name: 'Contact', url: pageUrl },
            ],
            pageUrl
        )
    )

    return (
        <div className="bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(graph)} />

            {/* Hero */}
            <section className="section hero-gradient relative overflow-hidden">
                <div className="hero-grid-paper" aria-hidden="true" />
                <div className="shell max-w-4xl relative z-10 text-center">
                    <p className="eyebrow mb-4">
                        Get In Touch
                    </p>
                    <h1 className="display-title text-fg mb-6 text-balance">
                        Get a laser cutting quote <span className="text-accent">in Chennai</span>
                    </h1>
                    <p className="section-lead max-w-2xl mx-auto">
                        Send your drawing with the material, thickness and quantity. An itemised quote comes
                        back within 24 business hours.
                    </p>
                </div>
            </section>

            {/* Quick actions */}
            <section className="py-8 sm:py-12 bg-surface-2 border-b border-line">
                <div className="shell max-w-6xl grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
                    {QUICK_ACTIONS.map(({ Icon, label, value, href, note }) => (
                        <a
                            key={label}
                            href={href}
                            className="group min-w-0 bg-white rounded-2xl border border-line p-4 sm:p-7 last:col-span-2 md:last:col-span-1 hover:border-accent-ink/40 hover:shadow-xl transition-all"
                        >
                            <span className="inline-flex mb-3 sm:mb-5">
                                <Icon className="w-5 h-5 text-accent" />
                            </span>
                            <p className="meta-label text-fg-subtle">
                                {label}
                            </p>
                            {/*
                             * The email address is one unbreakable token; on a 375px
                             * screen it pushed the card 4px past the viewport.
                             * overflow-wrap:anywhere lets it break mid-word.
                             */}
                            <p className="font-bold text-fg mt-2 [overflow-wrap:anywhere] group-hover:text-accent transition-colors">
                                {value}
                            </p>
                            <p className="text-sm text-fg-muted mt-1">{note}</p>
                        </a>
                    ))}
                </div>
            </section>

            {/* What to send */}
            <section className="section bg-white">
                <div className="shell max-w-6xl grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 className="section-title text-fg">
                            What to send <span className="text-accent">for a quick quote</span>
                        </h2>
                        <ul className="mt-6 list-none divide-y divide-line p-0">
                            {QUOTE_DETAILS.map(({ name, note }) => (
                                <li key={name} className="flex gap-3 py-3.5">
                                    <Check className="mt-0.5 h-5 w-5 flex-none text-accent" aria-hidden="true" />
                                    <span>
                                        <span className="block font-heading font-bold text-fg">{name}</span>
                                        <span className="block text-sm text-fg-muted">{note}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <figure className="m-0 rounded-3xl bg-[#e9e2d8] p-5 sm:p-8">
                        <figcaption className="mb-4 text-sm font-semibold text-[#54483a]">Example WhatsApp message</figcaption>
                        <div className="ml-auto max-w-[22rem] rounded-2xl rounded-tr-sm bg-[#d9fdd3] p-3 text-[#10231a] shadow-sm">
                            <svg viewBox="0 0 320 130" className="h-auto w-full rounded-lg bg-white" role="img" aria-label="Sketch of a bracket with four holes, 200 by 80 millimetres">
                                <path fillRule="evenodd" className="fill-slate-300 stroke-slate-600" strokeWidth="1.5" d="M60 24h200v80H60ZM76 42a7 7 0 1 0 14 0a7 7 0 1 0-14 0ZM230 42a7 7 0 1 0 14 0a7 7 0 1 0-14 0ZM76 86a7 7 0 1 0 14 0a7 7 0 1 0-14 0ZM230 86a7 7 0 1 0 14 0a7 7 0 1 0-14 0Z" />
                                <text x="160" y="122" textAnchor="middle" fontSize="13" className="fill-slate-700">200</text>
                                <text x="280" y="68" textAnchor="middle" fontSize="13" className="fill-slate-700">80</text>
                            </svg>
                            <p className="mt-3 leading-relaxed">
                                Hi, please quote this bracket. Mild steel, 6 mm, 40 pieces, powder coated black.
                                Deliver to 600058.
                            </p>
                        </div>
                        <a href="https://wa.me/916380736439" className="btn btn-whatsapp mt-6">
                            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Send yours on WhatsApp
                        </a>
                    </figure>
                </div>
            </section>

            {/* The form - same component the home page uses */}
            <ContactForm />

            {/* Google Business Profile */}
            <GoogleBusinessCard />

            {/* Visit us */}
            <section className="section bg-white">
                <div className="shell max-w-6xl grid md:grid-cols-2 gap-4 sm:gap-10">
                    <div className="rounded-2xl border border-line p-6 sm:p-8">
                        <span className="inline-flex mb-5">
                            <MapPin className="w-5 h-5 text-accent" />
                        </span>
                        <h2 className="card-title text-fg mb-3">Visit the workshop in Ayanambakkam</h2>
                        <p className="text-fg-muted leading-relaxed">
                            Door No. 63, B&amp;C Flat, Galaxy Company Salai,
                            <br />
                            Ponniamman Nagar, Ayanambakkam,
                            <br />
                            Chennai, Tamil Nadu 600095
                        </p>
                        <a href={GMB_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 py-1 font-semibold text-accent-ink hover:underline">
                            <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
                        </a>
                    </div>
                    <div className="rounded-2xl border border-line p-6 sm:p-8">
                        <span className="inline-flex mb-5">
                            <Clock className="w-5 h-5 text-accent" />
                        </span>
                        <h2 className="card-title text-fg mb-3">Working hours</h2>
                        <p className="text-fg-muted leading-relaxed">
                            Monday to Saturday
                            <br />
                            09:00 - 19:00
                            <br />
                            <span className="text-fg-subtle">Sunday closed</span>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}
