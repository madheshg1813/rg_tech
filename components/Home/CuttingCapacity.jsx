import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

/*
 * Cutting capacity: the two questions every enquiry starts with, "how thick"
 * and "how big", answered to scale. The figures are the ones in the About page
 * capacity table; change both together.
 *
 * Bars are a share of 45 mm, the thickest metal we cut. The two beds are drawn
 * to one scale (1 unit = 10 mm), so the size difference on screen is the real
 * one. Brass has no page of its own, so its row is plain text.
 */
const MAX = 45

const METALS = [
    { name: 'Mild steel', mm: 45, href: '/chennai/mild-steel-laser-cutting-services' },
    { name: 'Stainless steel', mm: 45, href: '/chennai/stainless-steel-laser-cutting' },
    { name: 'Aluminium', mm: 30, href: '/chennai/aluminum-laser-cutting-services' },
    { name: 'Copper', mm: 16, href: '/chennai/copper-laser-cutting-services' },
    { name: 'Brass', mm: 16 },
]

const Row = ({ name, mm, linked }) => (
    <>
        <span className="flex items-baseline justify-between gap-3">
            <span className="flex items-center gap-1.5 font-heading font-bold text-white">
                {name}
                {linked && <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />}
            </span>
            <span className="text-sm text-white/75">up to {mm} mm</span>
        </span>
        <span className="mt-2 block h-2.5 rounded-sm bg-white/10" aria-hidden="true">
            <span className="block h-full rounded-sm bg-current text-accent" style={{ width: `${(mm / MAX) * 100}%` }} />
        </span>
    </>
)

const CuttingCapacity = () => (
    <section className="on-dark section surface-dark text-white">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
                <p className="eyebrow-text">Cutting Capacity</p>
                <h2 className="h2 mt-2 text-white">
                    How Thick Can We <span className="text-accent">Laser Cut?</span>
                </h2>
                <ul className="mt-6 list-none space-y-1 p-0">
                    {METALS.map(({ name, mm, href }) => (
                        <li key={name}>
                            {href ? (
                                <Link href={href} className="block py-2.5">
                                    <Row name={name} mm={mm} linked />
                                </Link>
                            ) : (
                                <span className="block py-2.5"><Row name={name} mm={mm} /></span>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            <figure className="m-0">
                <svg
                    viewBox="0 0 804 420"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Our two laser beds drawn to scale: 8000 by 2500 millimetres and 3000 by 1500 millimetres"
                >
                    <g className="fill-white/5 stroke-white/50" strokeWidth="2">
                        <rect x="2" y="2" width="800" height="250" rx="4" />
                        <rect x="2" y="268" width="300" height="150" rx="4" />
                    </g>
                    <g className="fill-white font-heading" fontWeight="700" fontSize="34" textAnchor="middle">
                        <text x="402" y="139">8000 x 2500 mm</text>
                        <text x="152" y="352" fontSize="28">3000 x 1500 mm</text>
                    </g>
                </svg>
                <figcaption className="mt-4 text-white/75">
                    Two fiber laser beds, drawn to scale. A full 8 metre sheet is cut in one setup,
                    with no joint.
                </figcaption>
            </figure>
        </div>
    </section>
)

export default CuttingCapacity
