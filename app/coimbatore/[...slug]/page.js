import ServiceClient from '@/components/Service/ServiceClient'
import OurWorks from '@/components/Home/OurWorks'
import RecommendedArticles from '@/components/Service/RecommendedArticles'
import { getPosts } from '@/lib/sanity'
import { pickArticles } from '@/lib/recommendedArticles'
import { serviceKeyOf } from '@/lib/cities'
import GodPage from '@/components/Gods/GodPage'
import AluminumPage from '@/components/Service/AluminumPage'
import CopperPage from '@/components/Service/CopperPage'
import MildSteelPage from '@/components/Service/MildSteelPage'
import StainlessSteelPage from '@/components/Service/StainlessSteelPage'
import NameEngravingPage from '@/components/Service/NameEngravingPage'
import JobWorkPage from '@/components/Service/JobWorkPage'
import { resolveAluminum, aluminumMetadata, aluminumGraph, ALUMINUM_SLUG } from '@/lib/aluminum'
import { resolveCopper, copperMetadata, copperGraph } from '@/lib/copper'
import { resolveMildSteel, mildSteelMetadata, mildSteelGraph } from '@/lib/mildSteel'
import { resolveStainlessSteel, stainlessSteelMetadata, stainlessSteelGraph } from '@/lib/stainlessSteel'
import { resolveNameEngraving, nameEngravingMetadata, nameEngravingGraph, NAME_ENGRAVING } from '@/lib/nameEngraving'
import { cld } from '@/lib/cloudinary'
import { resolveJobWork, jobWorkMetadata, jobWorkGraph } from '@/lib/jobWork'
import { buildMetadata, buildServicePage, resolveGod } from '@/lib/servicePage'
import { buildGodMetadata, buildGodPage } from '@/lib/godPage'
import { jsonLdScript } from '@/lib/schema'
import { withoutPillarOnly } from '@/lib/utils'

const CITY = 'coimbatore'

export async function generateMetadata({ params }) {
    const { slug } = await params
    if (resolveAluminum(CITY, slug).aluminum) return aluminumMetadata(CITY)
    if (resolveCopper(CITY, slug).copper) return copperMetadata(CITY)
    if (resolveMildSteel(CITY, slug).mildSteel) return mildSteelMetadata(CITY)
    if (resolveStainlessSteel(CITY, slug).stainlessSteel) return stainlessSteelMetadata(CITY)
    if (resolveNameEngraving(CITY, slug).nameEngraving) {
        return nameEngravingMetadata(CITY, cld(NAME_ENGRAVING.heroWork.src, { width: 1200, dpr: false }))
    }
    if (resolveJobWork(CITY, slug).jobWork) return jobWorkMetadata(CITY)
    const { god } = resolveGod(CITY, slug)
    if (god) return buildGodMetadata(CITY, god, slug)
    return buildMetadata(CITY, params)
}

export default async function Page({ params }) {
    const { slug } = await params

    /*
     * Aluminum laser cutting is its own pillar with its own layout, checked
     * before the service resolver so its slug cannot be shadowed. It matches on
     * the exact slug only, so there is no locality variant - by design, this
     * category exists on the four city pillars and nowhere else.
     */
    const { city: alCity, aluminum } = resolveAluminum(CITY, slug)
    if (aluminum) {
        const posts = await getPosts()
        const recommended = pickArticles('laser-cutting-services', posts)
        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={jsonLdScript(aluminumGraph(CITY))}
                />
                <AluminumPage
                    city={alCity}
                    works={<OurWorks />}
                    articles={
                        recommended.length
                            ? <RecommendedArticles posts={recommended} serviceName="aluminum laser cutting" />
                            : null
                    }
                />
            </>
        )
    }

    /*
     * Copper laser cutting - the same standalone-pillar arrangement as
     * aluminum above: exact slug only, four city pillars, no locality
     * variants, checked before the service resolver.
     */
    const { city: cuCity, copper } = resolveCopper(CITY, slug)
    if (copper) {
        const posts = await getPosts()
        const recommended = pickArticles('laser-cutting-services', posts)
        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={jsonLdScript(copperGraph(CITY))}
                />
                <CopperPage
                    city={cuCity}
                    works={<OurWorks />}
                    articles={
                        recommended.length
                            ? <RecommendedArticles posts={recommended} serviceName="copper laser cutting" />
                            : null
                    }
                />
            </>
        )
    }

    /*
     * Mild steel laser cutting - same standalone-pillar arrangement as aluminum
     * and copper above: exact slug only, four city pillars, no locality
     * variants, checked before the service resolver.
     */
    const { city: msCity, mildSteel } = resolveMildSteel(CITY, slug)
    if (mildSteel) {
        const posts = await getPosts()
        const recommended = pickArticles('laser-cutting-services', posts)
        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={jsonLdScript(mildSteelGraph(CITY))}
                />
                <MildSteelPage
                    city={msCity}
                    works={<OurWorks />}
                    articles={
                        recommended.length
                            ? <RecommendedArticles posts={recommended} serviceName="mild steel laser cutting" />
                            : null
                    }
                />
            </>
        )
    }

    /*
     * Stainless steel laser cutting - same arrangement as mild steel above:
     * exact slug only, no locality variants, checked before the service
     * resolver so "...-in-adyar" cannot resolve here.
     */
    const { city: ssCity, stainlessSteel } = resolveStainlessSteel(CITY, slug)
    if (stainlessSteel) {
        const posts = await getPosts()
        const recommended = pickArticles('laser-cutting-services', posts)
        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={jsonLdScript(stainlessSteelGraph(CITY))}
                />
                <StainlessSteelPage
                    city={ssCity}
                    works={<OurWorks />}
                    articles={
                        recommended.length
                            ? <RecommendedArticles posts={recommended} serviceName="stainless steel laser cutting" />
                            : null
                    }
                />
            </>
        )
    }

    /*
     * Laser cutting job work - the commercial pillar above the nine category
     * pillars. Exact slug only, four city pages, no locality variants.
     */
    const { city: jwCity, jobWork } = resolveJobWork(CITY, slug)
    if (jobWork) {
        const posts = await getPosts()
        const recommended = pickArticles('laser-cutting-services', posts)
        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={jsonLdScript(jobWorkGraph(CITY))}
                />
                <JobWorkPage
                    city={jwCity}
                    works={<OurWorks />}
                    articles={
                        recommended.length
                            ? <RecommendedArticles posts={recommended} serviceName="laser cutting job work" />
                            : null
                    }
                />
            </>
        )
    }

    /*
     * Name engraving / metal name plates - same standalone-pillar arrangement
     * as the material pages: exact slug only, no locality variants, checked
     * before the service resolver. Live only once this city's release time
     * has passed (lib/nameEngravingCities.js); until then it falls through
     * and 404s.
     */
    const { city: neCity, nameEngraving } = resolveNameEngraving(CITY, slug)
    if (nameEngraving) {
        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={jsonLdScript(nameEngravingGraph(CITY))}
                />
                <NameEngravingPage city={neCity} />
            </>
        )
    }

    // Deity design pages share this catch-all; checked first so a god key can
    // never be shadowed by the service resolver.
    const { city, god } = resolveGod(CITY, slug)
    if (god) {
        const { graph } = buildGodPage(CITY, god)
        return (
            <>
                <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(graph)} />
                <GodPage god={god} city={city} />
            </>
        )
    }

    const page = await buildServicePage(CITY, params)

    // The works strip is for the six service pillars only. buildServicePage
    // sets cityName only on a locality page (/{city}/{service}-in-{locality}),
    // so its absence is what marks a pillar. Rendered here rather than inside
    // ServiceClient, which is a client component - see the slot comment there.
    const isPillar = !page.cityName

    // Only the pillars fetch posts. getPosts() goes through safeFetch, so an
    // unreachable Sanity returns [] and the section simply does not render
    // rather than failing the page.
    const articlePosts = isPillar ? await getPosts() : []
    const recommended = isPillar
        ? pickArticles(serviceKeyOf(page.content), articlePosts)
        : []

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(page.graph)} />
            <ServiceClient
                content={withoutPillarOnly(page.content)}
                city={page.city}
                cityName={page.cityName}
                cityIndex={page.cityIndex}
                pathName={page.pathName}
                metaTitle={page.metaTitle}
                faqs={page.faqs}
                /* The strip leads with this service's own work: a gates page
                       opens with gates, a doors page with doors. Material
                       pillars above keep the full set, since those pages are
                       about the metal rather than one product. */
                    works={isPillar ? <OurWorks category={serviceKeyOf(page.content)} /> : null}
                articles={
                    isPillar && recommended.length
                        ? <RecommendedArticles posts={recommended} serviceName={page.content.name} />
                        : null
                }
            />
        </>
    )
}
