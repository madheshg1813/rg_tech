"use client"
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { galleryItems } from '@/lib/galleryData'
import { galleryAlt } from '@/lib/utils'

const PAGE_SIZE = 12

// `filter` values come from lib/galleryData.js; labels are what a visitor reads.
const FILTERS = [
    { value: 'All', label: 'All', name: 'Laser cut design' },
    { value: 'Laser Cutting Services', label: 'Patterns and motifs', name: 'Laser cut pattern' },
    { value: 'Steel Gates', label: 'Gates', name: 'Gate design' },
    { value: 'Metal Safety Doors', label: 'Safety doors', name: 'Safety door design' },
    { value: 'Decorative Metal Panels', label: 'Jali and panels', name: 'Jali panel design' },
    { value: 'Sheet Metal Laser Cutting', label: 'Sheet metal', name: 'Sheet metal design' },
    { value: 'Fabrication Services', label: 'Fabrication', name: 'Fabrication design' },
]

const filtersInUse = FILTERS.map((f) => ({
    ...f,
    count: f.value === 'All' ? galleryItems.length : galleryItems.filter((i) => i.filter === f.value).length,
}))

/*
 * Titles in the data are file names, and the page number in a catalogue file
 * name is not the one printed on the sheet, so neither is shown. Each image is
 * numbered within its category; the WhatsApp message carries the image link,
 * which is what identifies the design.
 */
const seen = {}
const items = galleryItems.map((item) => {
    const n = (seen[item.filter] = (seen[item.filter] || 0) + 1)
    return {
        ...item,
        name: FILTERS.find((f) => f.value === item.filter)?.name || 'Laser cut design',
        ref: `No. ${n}`,
    }
})

export default function GalleryClient() {
    const [activeFilter, setActiveFilter] = useState('All')
    const [visibleItems, setVisibleItems] = useState(PAGE_SIZE)
    const [openIndex, setOpenIndex] = useState(null)

    /*
     * Old links carry ?category=. Read after mount rather than through
     * useSearchParams, which made the whole page render in the browser only and
     * left search engines an empty page.
     */
    useEffect(() => {
        const category = new URLSearchParams(window.location.search).get('category')
        if (FILTERS.some((f) => f.value === category)) setActiveFilter(category)
    }, [])

    const filtered = activeFilter === 'All' ? items : items.filter((i) => i.filter === activeFilter)
    const displayed = filtered.slice(0, visibleItems)
    const open = openIndex === null ? null : displayed[openIndex]
    const count = displayed.length

    useEffect(() => {
        if (openIndex === null) return
        const onKey = (e) => {
            if (e.key === 'Escape') setOpenIndex(null)
            if (e.key === 'ArrowRight') setOpenIndex((i) => (i + 1) % count)
            if (e.key === 'ArrowLeft') setOpenIndex((i) => (i - 1 + count) % count)
        }
        const { overflow } = document.body.style
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = overflow
            window.removeEventListener('keydown', onKey)
        }
    }, [openIndex, count])

    const choose = (value) => { setActiveFilter(value); setVisibleItems(PAGE_SIZE) }
    const roundButton = 'grid place-items-center w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors'

    return (
        <section id="designs" className="section bg-surface-2 border-t border-line scroll-mt-20">
            <div className="shell">
                <div className="max-w-3xl mb-8">
                    <p className="eyebrow mb-3">Design catalogue</p>
                    <h2 className="section-title text-fg">
                        Choose a <span className="text-accent">laser cut design</span>
                    </h2>
                    <p className="section-lead mt-4">
                        Drawings and samples by type. Tap one to see it large and ask for a price.
                    </p>
                </div>

                <div className="flex overflow-x-auto no-scrollbar -mx-4 px-4 gap-2 pb-2 mb-6 md:flex-wrap md:mx-0 md:px-0 md:overflow-visible" role="group" aria-label="Filter designs by type">
                    {filtersInUse.map((f) => (
                        <button
                            key={f.value}
                            type="button"
                            aria-pressed={activeFilter === f.value}
                            onClick={() => choose(f.value)}
                            className={`flex-none min-h-11 px-4 rounded-full text-sm font-semibold border transition-colors ${activeFilter === f.value ? 'bg-ink-2 text-white border-ink-2' : 'bg-white text-fg-muted border-line hover:border-accent-ink/40 hover:text-fg'}`}
                        >
                            {f.label} <span className="opacity-70 font-normal">{f.count}</span>
                        </button>
                    ))}
                </div>

                <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 list-none p-0">
                    {displayed.map((item, i) => (
                        <li key={item.img}>
                            <button
                                type="button"
                                onClick={() => setOpenIndex(i)}
                                className="framed-soft bg-white w-full h-full flex flex-col text-left cursor-zoom-in transition-shadow hover:shadow-xl"
                            >
                                <Image
                                    src={item.img}
                                    alt={galleryAlt(item, i + 1)}
                                    width={600}
                                    height={750}
                                    loading="lazy"
                                    sizes="(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw"
                                    className="w-full aspect-[4/5] object-contain bg-white"
                                />
                                <span className="block px-3 sm:px-4 py-3 border-t border-line w-full">
                                    <span className="block font-heading font-bold text-sm sm:text-base text-fg">{item.name}</span>
                                    <span className="block text-xs sm:text-sm text-fg-muted mt-0.5">{item.ref}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="text-center mt-10">
                    <p className="text-sm text-fg-muted mb-4" aria-live="polite">
                        Showing {count} of {filtered.length}
                    </p>
                    {count < filtered.length && (
                        <button type="button" onClick={() => setVisibleItems((n) => n + PAGE_SIZE)} className="btn btn-secondary-light">
                            Show more designs
                        </button>
                    )}
                </div>
            </div>

            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${open.name}, ${open.ref}`}
                    className="on-dark fixed inset-0 z-[100] bg-ink/95 flex flex-col p-4"
                    onClick={() => setOpenIndex(null)}
                >
                    <div className="flex justify-end">
                        <button type="button" autoFocus aria-label="Close" onClick={() => setOpenIndex(null)} className={roundButton}>
                            <X className="w-6 h-6" aria-hidden="true" />
                        </button>
                    </div>
                    <div className="flex-1 min-h-0 grid place-items-center py-4">
                        <Image
                            src={open.img}
                            alt={galleryAlt(open, openIndex + 1)}
                            width={1200}
                            height={1500}
                            sizes="(max-width: 1024px) 100vw, 60vw"
                            className="max-w-full max-h-[68vh] w-auto h-auto object-contain rounded-xl bg-white"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>
                    <div className="flex items-center justify-between gap-3 max-w-3xl w-full mx-auto" onClick={(e) => e.stopPropagation()}>
                        <button type="button" aria-label="Previous design" onClick={() => setOpenIndex((openIndex - 1 + count) % count)} className={roundButton}>
                            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                        </button>
                        <div className="text-center">
                            <p className="font-heading font-bold text-white">{open.name}</p>
                            <p className="text-sm text-white/70 mb-3">{open.ref}</p>
                            <a
                                href={`https://wa.me/916380736439?text=${encodeURIComponent(`Hi RG Tech, please quote this design: ${open.name}, ${open.ref}. ${open.img}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-whatsapp"
                            >
                                <MessageCircle className="w-5 h-5" aria-hidden="true" /> Ask for a price
                            </a>
                        </div>
                        <button type="button" aria-label="Next design" onClick={() => setOpenIndex((openIndex + 1) % count)} className={roundButton}>
                            <ChevronRight className="w-6 h-6" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            )}
        </section>
    )
}
