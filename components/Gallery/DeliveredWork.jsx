import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { galleryGroups } from '@/lib/galleryWorks'
import { cld } from '@/lib/cloudinary'

/*
 * Real jobs, before the catalogue drawings. A server component, so the
 * captions are in the HTML and the Cloudinary manifest stays off the client.
 */

const photo = (work, width) =>
    cld(work.src, {
        width, height: Math.round(width * 0.75), crop: 'fill', gravity: 'auto', dpr: false,
        ...(work.rot ? { angle: work.rot } : {}),
    })

export default function DeliveredWork() {
    return (
        <section className="section bg-white border-t border-line">
            <div className="shell">
                <div className="max-w-3xl mb-12">
                    <p className="eyebrow mb-3">Finished work</p>
                    <h2 className="section-title text-fg">
                        Laser cut work <span className="text-accent">we have delivered</span>
                    </h2>
                    <p className="section-lead mt-4">
                        Photos of our own jobs, on site and in the workshop.
                    </p>
                </div>

                <div className="space-y-12 md:space-y-16">
                    {galleryGroups.map((g) => (
                        <div key={g.title}>
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-8 mb-5">
                                <div>
                                    <h3 className="subsection-title text-fg">{g.title}</h3>
                                    <p className="text-fg-muted mt-1">{g.desc}</p>
                                </div>
                                <Link href={g.href} className="inline-flex items-center gap-2 py-2 font-semibold text-accent hover:underline whitespace-nowrap">
                                    {g.link} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </Link>
                            </div>
                            <ul className="flex snap-x snap-mandatory overflow-x-auto no-scrollbar -mx-4 px-4 scroll-px-4 gap-3 list-none md:grid md:grid-cols-4 md:gap-4 md:mx-0 md:px-0 md:overflow-visible">
                                {g.items.map((w) => (
                                    <li key={w.src} className="w-[72%] sm:w-[44%] flex-none snap-start md:w-auto">
                                        <figure className="m-0">
                                            <img
                                                src={photo(w, 640)}
                                                srcSet={[320, 480, 640, 960].map((n) => `${photo(w, n)} ${n}w`).join(', ')}
                                                sizes="(max-width: 639px) 72vw, (max-width: 767px) 44vw, 25vw"
                                                alt={w.alt}
                                                width={640}
                                                height={480}
                                                loading="lazy"
                                                decoding="async"
                                                className="framed-soft w-full aspect-[4/3] object-cover bg-surface-2"
                                            />
                                            <figcaption className="text-sm text-fg-muted mt-2">{w.caption}</figcaption>
                                        </figure>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
