import { NextResponse } from 'next/server'
import { createEnquiry } from '@/lib/sanity'

/*
 * Keeps a copy of each website lead in Sanity.
 *
 * The lead itself is delivered by WhatsApp, opened from the form in the browser
 * (lib/enquiry.js). That only arrives if the visitor presses Send, so this copy
 * is what remains when they do not. Validation is repeated here because the
 * browser's can be bypassed.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const str = (v, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(request) {
    let payload
    try {
        payload = await request.json()
    } catch {
        return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
    }

    const name = str(payload.name, 120)
    const phone = str(payload.phone, 40)
    const email = str(payload.email, 160)
    const service = str(payload.service, 120)
    const material = str(payload.material, 80)
    const message = str(payload.message, 4000)
    const source = str(payload.source, 60) || 'contact-form'
    const page = str(payload.page, 300)

    if (!name || !phone) {
        return NextResponse.json(
            { ok: false, error: 'Name and phone number are required.' },
            { status: 422 }
        )
    }

    // Indian mobile numbers, tolerant of spaces, dashes and +91.
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) {
        return NextResponse.json(
            { ok: false, error: 'Please enter a valid phone number.' },
            { status: 422 }
        )
    }

    try {
        await createEnquiry({
            name, phone, email, service, material, message, source, page,
            submittedAt: new Date().toISOString(),
        })
    } catch (err) {
        console.error('[enquiry] Sanity write failed:', err?.message || err)
        return NextResponse.json({ ok: false, error: 'Could not store the enquiry.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
}
