/*
 * Copy for the "Areas we serve" band (components/Service/AreaPanel.jsx).
 *
 * Only facts already published elsewhere on the site: the workshop address and
 * hours (contact page), the quote time, and the 48 to 72 hour turnaround, which
 * the site states for Chennai laser cutting and sheet metal jobs only.
 */
const WHATSAPP = 'https://wa.me/916380736439'

const WORKSHOP = { icon: 'MapPin', label: 'Workshop in Ayanambakkam', sub: 'Galaxy Company Salai, Chennai 600095' }
const HOURS = { icon: 'Clock', label: 'Monday to Saturday', sub: '9 am to 7 pm' }
const QUOTE = { icon: 'FileText', label: '24 business hours', sub: 'Itemised quote turnaround' }
const TURNAROUND = { icon: 'Truck', label: '48 to 72 hours', sub: 'Typical dispatch for Chennai jobs' }

const SERVICES = {
    'laser-cutting-services': { label: 'Laser cutting', made: 'cut', fast: true },
    'sheet-metal-laser-cutting-services': { label: 'Sheet metal laser cutting', made: 'cut', fast: true },
    'fabrication-services': { label: 'Metal fabrication', made: 'cut and fabricated' },
    'steel-gates': { label: 'Steel gates', made: 'cut and fabricated', cta: 'Send your gate size' },
    'metal-safety-doors': { label: 'Metal safety doors', made: 'cut and fabricated', cta: 'Send your door size' },
    'decorative-metal-panels': { label: 'Decorative metal panels', made: 'cut and fabricated', cta: 'Send your pattern' },
}

const leadFor = (city, made) =>
    city.hasFacility
        ? `Every order is ${made} at our Ayanambakkam workshop and dispatched across Chennai and the surrounding industrial belt.`
        : `Every order is ${made} at our Chennai workshop and dispatched to ${city.name}.`

/** Service pages with locality pages. `cityName` is the locality, if on one. */
export function serviceAreaCopy({ city, serviceKey, serviceName, cityName }) {
    const service = SERVICES[serviceKey] || { label: serviceName, made: 'cut and fabricated' }
    return {
        eyebrow: 'Areas we serve',
        title: cityName
            ? [`${service.label} in ${cityName}`, `and across ${city.name}`]
            : [`${service.label} near you`, `in ${city.name}`],
        lead: `${leadFor(city, service.made)} Find your area for local details.`,
        facts: [WORKSHOP, HOURS, service.fast && city.hasFacility ? TURNAROUND : QUOTE],
        cta: { label: service.cta || 'Send your drawing', href: WHATSAPP },
    }
}

/** Pages that exist once per city. */
export function cityAreaCopy(label, city) {
    const engraving = label === 'Name engraving'
    return {
        eyebrow: 'Areas we serve',
        title: [label, `beyond ${city.name}`],
        lead: `${leadFor(city, engraving ? 'engraved' : 'cut')} We also serve these cities.`,
        facts: [WORKSHOP, HOURS, QUOTE],
        cta: { label: engraving ? 'Send your name or text' : 'Send your drawing', href: WHATSAPP },
    }
}
