'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search } from 'lucide-react'

/*
 * Find one design among the sixty galleries by name. Matches the other names a
 * deity goes by as well, so "Pillaiyar" finds Lord Ganesh. Every gallery is
 * still listed further down the page, so nothing depends on this.
 */
const plain = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{M}\p{N}]+/gu, '')

export default function DesignFinder({ designs, whatsapp }) {
    const [query, setQuery] = useState('')
    const q = plain(query)
    const found = q ? designs.filter((d) => d.names.some((n) => plain(n).includes(q))) : []

    return (
        <div className="mx-auto mt-7 max-w-2xl text-left">
            <label className="relative block">
                <span className="sr-only">Search designs by name</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
                <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search: Murugan, Om, Velankanni..."
                    className="h-14 w-full rounded-full border border-line-strong bg-white pl-12 pr-5 text-base text-fg shadow-sm outline-none focus:border-accent-ink focus:ring-2 focus:ring-accent-ink/20"
                />
            </label>

            <div aria-live="polite">
                {q && found.length > 0 && (
                    <ul className="mt-3 grid max-h-80 list-none grid-cols-1 gap-1 overflow-y-auto rounded-2xl border border-line bg-white p-2 shadow-lg sm:grid-cols-2">
                        {found.map((d) => (
                            <li key={d.href}>
                                <Link href={d.href} className="flex items-center gap-3 rounded-xl p-2 hover:bg-surface-2">
                                    <Image src={d.image} alt="" width={64} height={48} className="h-12 w-16 flex-none rounded-lg object-cover" />
                                    <span>
                                        <span className="block font-heading font-bold leading-snug text-fg">{d.name}</span>
                                        <span className="block text-sm text-fg-muted">{d.count} designs</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
                {q && found.length === 0 && (
                    <p className="mt-3 rounded-2xl border border-line bg-white p-4 text-fg-muted">
                        No gallery with that name yet.{' '}
                        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-ink underline">
                            Send us a photo on WhatsApp
                        </a>{' '}
                        and we will draw it.
                    </p>
                )}
            </div>
        </div>
    )
}
