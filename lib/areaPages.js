import { WEST } from '@/lib/areas/west'
import { SOUTH } from '@/lib/areas/south'
import { NORTH_AND_COIMBATORE } from '@/lib/areas/northAndCoimbatore'
import { works } from '@/lib/works'
import manifest from '@/lib/cloudinaryManifest.json'

/*
 * Area pages with their own copy.
 *
 * Every other area page still uses the shared service copy with the place name
 * swapped in. An entry here replaces that copy for one page: description, hero,
 * main text, four cards, photo, four local questions and the quote section.
 *
 * It also replaces the shared lines that conflict with other pages (project
 * count, 24 hour delivery, "certified", 40 mm stainless, 0.05 mm). The service
 * facts come from the approved Chennai service pages in lib/data.js.
 *
 * Place facts, checked 1 January 2027:
 *   Ambattur, Mogappair, Avadi, Porur, Velachery, Kundrathur, Thirumudivakkam,
 *   Madhavaram and Sulur: their Wikipedia pages
 *   Thirumudivakkam estate size and plots: dcmsme.gov.in district profile
 *   Madhavaram truck terminal: cmdachennai.gov.in
 *   MEPZ, Tambaram: Wikipedia
 */
const PAGES = { ...WEST, ...SOUTH, ...NORTH_AND_COIMBATORE }

const keyOf = (citySlug, serviceKey, areaSlug) => `${citySlug}/${serviceKey}-in-${areaSlug}`

/** Facts per service. `steps` and `specs` are left out where the approved pillar
 * already has them (lib/data.js, pillarOnly.overrides). */
const SERVICE = {
    'laser-cutting-services': {
        stamp: 'CNC fiber laser · up to 45 mm plate',
        badge: ['45 mm', 'Mild steel plate'],
        quote: 'laser cutting quote',
        send: 'Send your drawing with these details. An itemised quote comes back within 24 business hours.',
        spec: ['Cutting', 'limits'],
        process: ['From drawing to', 'cut parts'],
        faq: 'Laser cutting',
    },
    'sheet-metal-laser-cutting-services': {
        stamp: 'Sheet metal laser cutting · from 0.8 mm',
        badge: ['8 x 2.5 m', 'Largest sheet'],
        quote: 'sheet metal quote',
        send: 'Send your drawing or sizes with these details. An itemised quote comes back within 24 business hours.',
        spec: ['Sheet', 'sizes and limits'],
        process: ['From sheet to', 'finished part'],
        faq: 'Sheet metal',
    },
    'fabrication-services': {
        stamp: 'Cut · bend · weld · coat in one workshop',
        badge: ['1 workshop', 'Cut, bend, weld, coat'],
        quote: 'fabrication quote',
        send: 'Send a drawing, a sketch or a photo with sizes. An itemised quote comes back within 24 business hours.',
        spec: ['What we do', 'in-house'],
        process: ['From sketch to', 'finished item'],
        faq: 'Fabrication',
    },
    'steel-gates': {
        stamp: 'Laser cut gates · made to measure',
        badge: ['8000 mm', 'One-piece cut length'],
        quote: 'steel gate quote',
        send: 'Send a photo of the opening with these details. Your price comes back within 24 business hours.',
        spec: ['Gate', 'specification'],
        process: ['From site visit to', 'fitted gate'],
        faq: 'Steel gate',
        specs: [
            { label: 'Metal', value: 'Mild, galvanised or stainless steel' },
            { label: 'Opening type', value: 'Swing or sliding, motor-ready if asked' },
            { label: 'Finish', value: 'Primer and powder coat' },
            { label: 'Time', value: 'Typically 7 to 12 working days from design approval' },
        ],
        steps: [
            { step: '01', title: 'Measure', desc: 'We check the opening, pillars and floor level' },
            { step: '02', title: 'Approve the Design', desc: 'You see the pattern drawn at your gate size' },
            { step: '03', title: 'Cut and Weld', desc: 'Panel laser cut, frame welded around it' },
            { step: '04', title: 'Coat and Install', desc: 'Powder coated, then hung and aligned at site' },
        ],
        checklist: ['Width and height of the opening', 'Swing space or wall space beside it', 'Design photo, if you have one', 'Motor now or later'],
    },
    'metal-safety-doors': {
        stamp: 'Laser cut safety doors · with frame',
        badge: ['Door + frame', 'Supplied as one set'],
        quote: 'safety door quote',
        send: 'Send a photo of the entrance with these details. Your price comes back within 24 business hours.',
        spec: ['Safety door', 'specification'],
        process: ['From your opening to', 'a fitted door'],
        faq: 'Safety door',
    },
    'decorative-metal-panels': {
        stamp: 'Laser cut jali · made to size',
        badge: ['1.5-3 mm', 'Usual indoor thickness'],
        quote: 'jali panel quote',
        send: 'Send your pattern or a photo with these details. An itemised quote comes back within 24 business hours.',
        spec: ['Panel', 'specification'],
        process: ['From pattern to', 'finished panel'],
        faq: 'Jali panel',
        checklist: ['Panel width and height', 'Indoor or outdoor', 'Pattern or reference photo', 'How it will be fixed'],
    },
}

/* A photo of real work, cropped square. Sideways photos are turned first. The
 * image loader replaces the first segment, so both changes sit after it. */
function workPhoto(id) {
    if (id === 'plate') return PLATE_PHOTO
    const name = `rg-work-${String(id).padStart(2, '0')}.jpg`
    const work = works.find((w) => w.src.endsWith(name))
    const asset = Object.entries(manifest).find(([path]) => path.endsWith(name))?.[1]
    if (!work && !EXTRA_ALT[id]) throw new Error(`areaPages: no description for ${name}`)
    if (!asset) throw new Error(`areaPages: ${name} is not on Cloudinary`)
    const turn = work?.rot ? `a_${work.rot}/` : ''
    return {
        url: `https://res.cloudinary.com/o1ytbfuz/image/upload/c_limit,w_1600/${turn}c_fill,g_center,ar_1:1,w_900/v${asset.version}/${asset.publicId}`,
        alt: `${work?.alt || EXTRA_ALT[id]}, made by RG Tech`,
    }
}

// For pages about plain machine parts, where a gate or jali photo would mislead.
const PLATE_PHOTO = {
    url: 'https://res.cloudinary.com/o1ytbfuz/image/upload/v1788196689/rg-tech/services/mild-steel-laser-cutting-services',
    alt: 'CNC fiber laser cutting thick steel plate on a large bed',
}

// Workshop photos that are not in the Our Works strip.
const EXTRA_ALT = {
    1: 'Pair of brushed steel panels with a laser-cut Ganesha and vine design',
    6: 'Dense mandala pattern cut in steel sheet on the laser cutting bed',
    10: 'Three laser-cut steel gate panels outside the RG Tech workshop',
    12: 'Laser-cut Ganesha door panel with hanging bells',
}

// Turnaround is published for Chennai only, so other cities get no day count.
const STEPS_AWAY = {
    'laser-cutting-services': { step: '04', title: 'Check and Dispatch', desc: 'Sizes and edges checked, then sent by the transport you agreed' },
}

/** The page's own copy, or null when it still uses the shared copy. */
export function areaPage({ citySlug, serviceKey, areaSlug, areaName, content }) {
    const page = PAGES[keyOf(citySlug, serviceKey, areaSlug)]
    if (!page) return null

    const service = SERVICE[serviceKey]
    const approved = content.pillarOnly || {}
    const overrides = approved.overrides || {}
    const photo = workPhoto(page.photo)
    const baseSteps = service.steps || overrides.processSteps || content.processSteps
    const away = citySlug !== 'chennai' && STEPS_AWAY[serviceKey]
    const steps = away ? [...baseSteps.slice(0, -1), away] : baseSteps

    return {
        description: page.desc,
        faqs: [
            ...page.faqs.map(([q, a]) => ({ q, a })),
            ...page.shared.map((i) => content.faqs[i]).map(({ q, a }) => ({ q, a })),
        ],
        // Same shape as `pillarOnly`, so ServiceClient renders both one way.
        view: {
            semanticHeadings: true,
            compactMobile: true,
            credentials: ['15+ Years', 'Mon to Sat, 9 am to 7 pm'],
            stamp: service.stamp,
            heroBadge: ['Quote turnaround', '24 business hours'],
            whyHeading: page.why,
            seoParagraph: page.body.replaceAll('<a ', '<a class="text-accent font-semibold underline underline-offset-2" '),
            whyCards: page.cards.map(([icon, title, desc]) => ({ icon, title, desc })),
            secondaryImage: photo.url,
            secondaryAlt: photo.alt,
            imageBadge: service.badge,
            capabilityHeading: { eyebrow: 'Facts to check', title: service.spec },
            capabilitiesList: service.specs || approved.capabilitiesList || overrides.capabilitiesList,
            process: { eyebrow: 'How it works', title: service.process, lead: 'You approve the drawing and the price before we cut anything.' },
            faqHeading: [`${service.faq} questions`, `from ${areaName}`],
            cta: { title: [`Get a ${service.quote}`, `in ${areaName}`], lead: service.send },
            overrides: {
                heroDesc: page.hero,
                capabilityDesc: 'The same limits apply to every order, wherever it goes.',
                processSteps: steps,
                checklist: service.checklist || overrides.checklist || content.checklist,
            },
        },
    }
}
