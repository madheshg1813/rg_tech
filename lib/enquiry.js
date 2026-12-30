/*
 * Website forms -> WhatsApp.
 *
 * A form submit opens WhatsApp with the visitor's details already written out,
 * addressed to RG Tech. The visitor still has to press Send: a wa.me link
 * cannot send by itself, and cannot carry a file, so drawings are attached in
 * the chat.
 */
export const WHATSAPP_NUMBER = '916380736439'

/** Tolerant of spaces, dashes and +91. Same rule as app/api/enquiry. */
export function isValidPhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '')
    return digits.length >= 10 && digits.length <= 13
}

/** Blank fields are left out rather than sent as empty lines. */
export function enquiryWhatsAppUrl(heading, fields) {
    const lines = Object.entries(fields)
        .map(([label, value]) => [label, String(value || '').trim()])
        .filter(([, value]) => value)
        .map(([label, value]) => `*${label}:* ${value}`)
    const text = [heading, '', ...lines].join('\n')
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

/**
 * Must be called directly in the submit handler, before any await, or the
 * browser treats the new tab as a popup and blocks it. If it is blocked anyway,
 * go to WhatsApp in this tab.
 */
export function openWhatsApp(url) {
    const tab = window.open(url, '_blank')
    if (tab) tab.opener = null
    else window.location.href = url
}

/**
 * Keep a copy of the lead in Sanity, in case the visitor never presses Send.
 * Best effort: WhatsApp is the delivery route, so a failure here is not shown.
 * keepalive lets it finish if the page is left for WhatsApp.
 */
export function saveEnquiryCopy(payload) {
    fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, page: window.location.pathname }),
        keepalive: true,
    }).catch(() => {})
}
