import Image from 'next/image'
import Link from 'next/link'
import { designRef } from '@/lib/godDesigns'

// Phone: cards side by side, swiped. The next card shows at the edge.
const SWIPE = 'max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:no-scrollbar max-sm:-mx-4 max-sm:px-4 max-sm:scroll-px-4'

/*
 * Two sections for galleries with hand-written copy (lib/godDesignPages.js):
 * which design suits which place, and photos of finished work.
 */

export function DesignGuide({ design, onOpen }) {
    const { guide, images } = design

    return (
        <section className="py-12 sm:py-16 md:py-20 border-t border-line">
            <div className="max-w-7xl mx-auto px-4">
                <div className="max-w-2xl mb-7 sm:mb-10">
                    <h2 className="section-title max-sm:text-2xl text-fg mb-3 sm:mb-4">
                        {guide.heading} <span className="text-accent">{guide.accent}</span>
                    </h2>
                    <p className="text-base sm:text-lg text-fg-muted leading-relaxed">{guide.lead}</p>
                </div>

                <ul className={`${SWIPE} sm:grid md:grid-cols-2 gap-3 sm:gap-5`}>
                    {guide.picks.map(({ place, image, why, thickness }) => {
                        const item = images[image]
                        const ref = designRef(design, image)
                        return (
                            <li key={place} className="framed-soft bg-white flex gap-4 sm:gap-6 p-3 sm:p-5 max-sm:w-[88%] max-sm:shrink-0 max-sm:snap-start">
                                <button
                                    type="button"
                                    onClick={() => onOpen(image)}
                                    aria-label={`Open ${ref} ${item.title} full size`}
                                    className="relative w-24 sm:w-32 aspect-[9/16] shrink-0 self-start bg-surface-2 overflow-hidden cursor-zoom-in"
                                >
                                    <Image
                                        src={item.src}
                                        alt=""
                                        fill
                                        fetchPriority="low"
                                        sizes="(min-width: 640px) 128px, 96px"
                                        className="object-cover"
                                    />
                                </button>
                                <div className="min-w-0 self-center">
                                    <h3 className="card-title text-fg leading-snug">{place}</h3>
                                    <p className="text-sm font-semibold text-accent mt-1">
                                        {ref} {item.title}
                                    </p>
                                    <p className="text-[0.9375rem] text-fg-muted leading-relaxed mt-2">{why}</p>
                                    <p className="text-sm text-fg mt-2">
                                        <span className="font-semibold">Sheet:</span> {thickness}
                                    </p>
                                </div>
                            </li>
                        )
                    })}
                </ul>

                <p className="text-base text-fg-muted leading-relaxed mt-6 sm:mt-8 max-w-3xl">
                    {guide.more.map((part, i) =>
                        typeof part === 'string' ? (
                            part
                        ) : (
                            <Link
                                key={i}
                                href={part.href}
                                className="font-semibold text-accent underline underline-offset-4"
                            >
                                {part.text}
                            </Link>
                        )
                    )}
                </p>
            </div>
        </section>
    )
}

export function RealWork({ work }) {
    return (
        <section className="pb-12 sm:pb-16 md:pb-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="max-w-2xl mb-6 sm:mb-8">
                    <h2 className="section-title max-sm:text-2xl text-fg mb-3">
                        {work.heading} <span className="text-accent">{work.accent}</span>
                    </h2>
                    <p className="text-base sm:text-lg text-fg-muted leading-relaxed">{work.lead}</p>
                </div>
                <div className={`${SWIPE} sm:grid sm:grid-cols-2 gap-3 sm:gap-5 ${work.photos.length === 4 ? 'lg:grid-cols-4' : ''}`}>
                    {work.photos.map((photo) => (
                        <figure key={photo.src} className="max-sm:w-[58%] max-sm:shrink-0 max-sm:snap-start">
                            <div className="relative aspect-[4/5] bg-surface-2 overflow-hidden framed-soft">
                                <Image
                                    src={photo.src}
                                    alt={photo.alt}
                                    fill
                                    fetchPriority="low"
                                    sizes={photo.closeUp ? '(min-width: 1024px) 56vw, 130vw' : '(min-width: 1024px) 25vw, 58vw'}
                                    className="object-cover"
                                />
                            </div>
                            <figcaption className="text-sm text-fg-muted mt-2.5">{photo.caption}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
}
