import { publishedLocalities } from '@/lib/cities'
import { serviceAreaCopy } from '@/lib/areaCopy'
import ServiceAreaDirectory from '@/components/Service/ServiceAreaDirectory'

/**
 * "Areas we serve" - the locality mesh for a service.
 *
 * Rendered on the pillar page and on every locality page for that service, so
 * each cluster page links to its siblings and back to the pillar. The current
 * locality stays in the list, as text, so the mesh does not shift from page to
 * page.
 *
 * @param {object}  city         city config from lib/cities
 * @param {string}  serviceName  e.g. 'Steel Gates'
 * @param {string}  serviceKey   e.g. 'steel-gates'
 * @param {string} [cityName]    current locality, undefined on the pillar page
 * @param {object} [directory]   pillarOnly.areas copy, replaces the shared copy
 */
export default function ServiceAreas({ city, serviceName, serviceKey, cityName, directory }) {
    if (!city) return null

    // Only areas with a live page. Linking to an unreleased locality would send
    // users and crawlers to a 404.
    const areas = publishedLocalities(city.slug)
    if (!areas.length) return null

    return (
        <ServiceAreaDirectory
            city={city}
            serviceKey={serviceKey}
            areas={areas}
            cityName={cityName}
            pillarLabel={serviceName}
            copy={(!cityName && directory) || serviceAreaCopy({ city, serviceKey, serviceName, cityName })}
        />
    )
}
