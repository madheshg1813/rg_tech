import { notFound, permanentRedirect } from 'next/navigation'
import { pillarServices, BASE_URL, SERVICE_IMAGE_POOLS } from '@/lib/data'
import { getCity, serviceUrl, serviceKeyOf, localitySlug, publishedLocalities } from '@/lib/cities'
import { getGod, GOD_SUFFIX } from '@/lib/gods'
import { areaPage } from '@/lib/areaPages'
import { getRotationIndex, toAbsoluteUrl, resolveFaqs } from '@/lib/utils'
import {
    ORG_ID,
    faqPageSchema,
    breadcrumbSchema,
    jsonLdGraph,
} from '@/lib/schema'

/*
 * Shared implementation behind /chennai, /madurai and /coimbatore service pages.
 *
 * Each city has its own thin route file so Chennai's existing URLs keep
 * resolving through exactly the same code path they always have - this file was
 * lifted out of the Chennai route unchanged in behaviour, then parameterised by
 * city. A single catch-all like /[city]/[...slug] would have been less code but
 * would also swallow every unmatched path on the site.
 */

/**
 * Resolve a slug array to a service and locality within a given city.
 * Handles both `/{city}/{service}` and `/{city}/{service}-in-{locality}`.
 */
/**
 * Deity pages share the city catch-all: /{city}/{god}-laser-cutting-services.
 * Checked before services so a god key never collides with a service key.
 */
export function resolveGod(citySlug, slugArray) {
    const city = getCity(citySlug)
    if (!city || slugArray.length !== 1) return { city: null, god: null }
    const part = slugArray[0]
    if (!part.endsWith(`-${GOD_SUFFIX}`)) return { city, god: null }
    const god = getGod(part.slice(0, -(GOD_SUFFIX.length + 1)))
    return { city, god }
}

export function resolveService(citySlug, slugArray) {
    const city = getCity(citySlug)
    if (!city) return { city: null, content: null, cityName: null }

    let serviceSlug = ''
    let localityPart = ''

    if (slugArray.length === 1) {
        const part = slugArray[0]
        if (part.includes('-in-')) {
            serviceSlug = part.substring(0, part.lastIndexOf('-in-'))
            localityPart = part.substring(part.lastIndexOf('-in-') + 4)
        } else {
            serviceSlug = part
        }
    } else if (slugArray.length >= 2) {
        serviceSlug = slugArray[0]
        localityPart = slugArray[1]
    }

    const content = pillarServices.find((s) => serviceKeyOf(s) === serviceSlug)

    let cityName = null
    if (localityPart) {
        // Only resolve localities that are both served AND released. An
        // unreleased locality 404s so Google never indexes a page ahead of its
        // scheduled publish date.
        const match = publishedLocalities(city.slug).find(
            (l) => localitySlug(l) === localityPart.toLowerCase()
        )
        if (!match) return { city, content, cityName: null, badLocality: true }
        cityName = match
    }

    return { city, content, cityName }
}

/**
 * Meta title - also the keyword source for image alt text, so they cannot drift.
 *
 * Deliberately does NOT append the brand: app/layout.js applies the template
 * "%s | RG Tech Engineering" to every title. Adding it here produced
 * "... in Porur | RG Tech Engineering | RG Tech Engineering" on every locality
 * page, wasting characters Google would otherwise show.
 */
export function buildMetaTitle(content, cityName, city) {
    /*
     * "Top-Rated" is gone. It cost ten characters before the title reached the
     * keyword, nobody searches it, and it is a claim we cannot substantiate.
     * Worst case was "Top-Rated Sheet Metal Laser Cutting in Narasimhanaickenpalayam
     * | RG Tech Engineering Works" at 90 characters, of which Google shows ~60.
     */
    /*
     * The brand is appended only when it fits.
     *
     * Dropping it entirely left "Steel Gates in Adyar, Chennai" at 29
     * characters, using less than half the width Google shows, while a fixed
     * suffix would push "Sheet Metal Laser Cutting in Narasimhanaickenpalayam,
     * Coimbatore" past 70. Measuring each title decides it per page: short
     * ones gain the brand, long ones are left alone.
     */
    const brand = (t) => (`${t} | RG Tech`.length <= 60 ? `${t} | RG Tech` : t)

    if (cityName) return brand(`${content.name} in ${cityName}, ${city.name}`)
    if (city && !city.isPrimary) return brand(`${content.name} in ${city.name}`)
    return content.pillarOnly?.overrides?.metaTitle || content.metaTitle
}

/*
 * Per-service closing sentence for locality descriptions.
 *
 * The old description was one sentence with the place name swapped in, so all
 * 1,164 locality pages carried near-identical copy - the pattern Google treats
 * as thin. Keyed on the service slug so each of the six reads differently, and
 * each names something true about that service rather than "premium industrial
 * metal solutions", which says nothing.
 */
const LOCALITY_BLURB = {
    'laser-cutting-services':
        'CNC fiber cutting to 45mm in MS, SS, aluminium and brass. Drawing to quote in 24 hours.',
    'sheet-metal-laser-cutting-services':
        'Sheet and plate cut on an 8000x2500mm bed, nested to save material. Quote in 24 hours.',
    'fabrication-services':
        'Cutting, bending, TIG welding and assembly under one roof. Drawing to quote in 24 hours.',
    'steel-gates':
        'Laser-cut main gates, wickets and railings, made to your opening. Site measurement available.',
    'metal-safety-doors':
        'Laser-cut safety doors built to your opening, with hinges and locks pre-fitted.',
    'decorative-metal-panels':
        'Jali screens, partitions and wall panels from our pattern library or your own artwork.',
}

function buildMetaDescription(content, cityName, city) {
    const own = ownCopy(city, content, cityName)
    if (own) return own.description
    if (cityName || (city && !city.isPrimary)) {
        const place = cityName ? `${cityName}, ${city.name}` : city.name
        const blurb = LOCALITY_BLURB[serviceKeyOf(content)]
            || 'CNC fiber laser cutting and metal fabrication. Drawing to quote in 24 hours.'
        return `${content.name} in ${place}. ${blurb}`
    }
    return content.pillarOnly?.overrides?.metaDescription || content.metaDescription
}

/** This page's own copy, or null. See lib/areaPages.js. */
const ownCopy = (city, content, cityName) =>
    cityName
        ? areaPage({
            citySlug: city.slug,
            serviceKey: serviceKeyOf(content),
            areaSlug: localitySlug(cityName),
            areaName: cityName,
            content,
        })
        : null

export async function buildMetadata(citySlug, params) {
    const { slug } = await params
    const { city, content, cityName } = resolveService(citySlug, slug)
    if (!city || !content) return {}

    const title = buildMetaTitle(content, cityName, city)
    const description = buildMetaDescription(content, cityName, city)

    const pool = SERVICE_IMAGE_POOLS[serviceKeyOf(content)] || []
    const heroImg = pool[0] || content.heroImage
    const path = `/${citySlug}/${slug.join('/')}`

    const ogImageUrl = heroImg
        ? toAbsoluteUrl(heroImg)
        : `${BASE_URL}/og?title=${encodeURIComponent(title)}&sub=CNC+Laser+Cutting+%26+Metal+Fabrication`

    return {
        /*
         * Locality titles are absolute, so app/layout.js does not append
         * " | RG Tech Engineering Works". That suffix is 28 characters, and on a
         * locality page the title already carries service + locality + city -
         * median 73 characters with the suffix, of which Google shows about 60,
         * so the brand was pushing the city name out of the result. Without it
         * the median is 45 and the whole phrase survives.
         *
         * City pillars keep the suffix: their titles are short enough to carry
         * it, and brand recognition is worth more on the page that ranks for the
         * head term.
         */
        title: cityName ? { absolute: title } : title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            url: `${BASE_URL}${path}`,
            type: 'website',
            siteName: 'RG Tech Engineering Works',
            images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
        },
        twitter: { card: 'summary_large_image', title, description, images: [ogImageUrl] },
    }
}

/**
 * Everything the route's default export needs, so the route files stay thin.
 * Returns null when the caller should redirect (handled inside).
 */
export async function buildServicePage(citySlug, params) {
    const { slug } = await params

    // Legacy shape: /{city}/{service}/{locality} -> /{city}/{service}-in-{locality}
    if (slug.length === 2) {
        permanentRedirect(`/${citySlug}/${slug[0]}-in-${slug[1]}`)
    }

    const { city, content, cityName, badLocality } = resolveService(citySlug, slug)
    if (!city || !content || badLocality) notFound()

    const cityIndex = getRotationIndex(cityName || city.name)
    const pathName = `/${citySlug}/${slug.join('/')}`
    const pageUrl = `${BASE_URL}${pathName}`
    const displayTitle = cityName
        ? `${content.name} in ${cityName}`
        : city.isPrimary
            ? content.title
            : `${content.name} in ${city.name}`

    const own = ownCopy(city, content, cityName)
    const displayFaqs = own?.faqs || resolveFaqs(content, cityName || (city.isPrimary ? null : city.name), cityIndex)

    const serviceSchema = {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        "name": displayTitle,
        "serviceType": content.name,
        "description": buildMetaDescription(content, cityName, city),
        "provider": { "@id": ORG_ID },
        "areaServed": {
            "@type": cityName ? "Place" : "City",
            "name": cityName ? `${cityName}, ${city.name}` : city.name,
        },
        "url": pageUrl,
        /*
         * The sub-services catalogue, on the pillar only - markup has to
         * describe what is actually on the page, and ServiceClient renders that
         * section for pillars alone. Emitting it on 822 locality pages would
         * also be 822 identical catalogues.
         */
        ...(!cityName && content.subServices?.length
            ? {
                "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": `${content.name} in ${city.name}`,
                    "itemListElement": content.subServices.map((sub) => ({
                        "@type": "Offer",
                        "itemOffered": {
                            "@type": "Service",
                            "name": sub.name,
                            "description": sub.desc,
                        },
                    })),
                },
            }
            : {}),
    }

    const crumbs = [
        { name: 'Home', url: BASE_URL },
        { name: `${content.name} in ${city.name}`, url: `${BASE_URL}${serviceUrl(citySlug, serviceKeyOf(content))}` },
        ...(cityName ? [{ name: cityName, url: pageUrl }] : []),
    ]

    const graph = jsonLdGraph(
        serviceSchema,
        breadcrumbSchema(crumbs, pageUrl),
        faqPageSchema(displayFaqs, pageUrl)
    )

    /*
     * subServices render on the pillar only, so drop them from the locality
     * payload. ServiceClient is a client component, which means everything on
     * `content` is serialised into the RSC flight data whether it is rendered
     * or not - leaving them in shipped 39 unused entries, and every one of
     * those keyword strings, into the HTML of all 822 locality pages.
     */
    const { subServices, ...contentWithoutSubServices } = content

    return {
        city,
        content: cityName
            ? { ...contentWithoutSubServices, ...(own && { areaView: own.view }) }
            : content,
        cityName,
        cityIndex,
        pathName,
        graph,
        metaTitle: buildMetaTitle(content, cityName, city),
        faqs: displayFaqs,
    }
}
