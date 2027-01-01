#!/usr/bin/env node
/**
 * Updates guides that are already live, listed in content/updates.mjs.
 * The publish date, author, category and any other field stay as they are.
 *
 *   node scripts/update-posts.mjs --dry-run   # list what would change
 *   node scripts/update-posts.mjs             # back up each guide, then update
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_TOKEN. The old version of
 * each guide is saved to post-backups/ before anything is written.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { createClient } from '@sanity/client'
import { queue } from '../content/queue/index.mjs'
import { updates } from '../content/updates.mjs'

const DRY_RUN = process.argv.includes('--dry-run')

const FIELDS = [
    'title', 'summary', 'tldr', 'readTime', 'mainImageUrl', 'mainImageAlt',
    'bannerEyebrow', 'bannerHeading', 'bannerSubheading', 'bannerBadge',
    'metaTitle', 'metaDescription', 'keywords', 'body', 'faqs',
]

export async function updatePosts(client, { dryRun = false, log = console.log } = {}) {
    const ready = []
    for (const { slug, updatedAt } of updates) {
        const entry = queue.find((q) => q.slug === slug)
        if (!entry) throw new Error(`${slug} is not in content/queue/index.mjs`)

        const live = await client.fetch(
            '*[_type == "post" && slug.current == $slug && !(_id in path("drafts.**"))][0]',
            { slug }
        )
        if (!live) throw new Error(`${slug} is not live, so there is nothing to update`)
        if (live.updatedAt && Date.parse(live.updatedAt) >= Date.parse(updatedAt)) {
            log(`- ${slug}: already up to date`)
            continue
        }
        const post = await entry.load()
        const fields = Object.fromEntries(FIELDS.map((f) => [f, post[f]]))
        ready.push({ slug, live, fields: { ...fields, updatedAt } })
    }

    if (dryRun) {
        ready.forEach(({ slug }) => log(`- ${slug}: would be updated`))
        return ready.length
    }
    if (ready.length) mkdirSync('post-backups', { recursive: true })
    for (const { slug, live } of ready) {
        writeFileSync(`post-backups/${slug}.json`, JSON.stringify(live, null, 2))
    }
    for (const { slug, live, fields } of ready) {
        // ifRevisionId stops the write if someone edited the guide in between.
        await client.patch(live._id).ifRevisionId(live._rev).set(fields).commit()
        log(`- ${slug}: updated`)
    }
    return ready.length
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
    const token = process.env.SANITY_API_TOKEN
    if (!projectId || !token) {
        console.error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_TOKEN')
        process.exit(1)
    }
    const client = createClient({
        projectId,
        dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
        apiVersion: '2024-01-01',
        token,
        useCdn: false,
    })
    await updatePosts(client, { dryRun: DRY_RUN })
}
