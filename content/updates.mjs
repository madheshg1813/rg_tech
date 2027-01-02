/**
 * Live guides to update, oldest change first.
 *
 * publish-next.mjs only adds guides that are not live yet. To change one that is
 * already live, edit its file in content/queue, then set its date here. Merging
 * that to main runs .github/workflows/update-blog.yml, which updates the guide.
 * A guide already updated on or after its date is left alone.
 */
export const updates = [
    { slug: 'laser-cutting-tolerances-explained', updatedAt: '2027-01-01T06:00:00.000Z' },
    { slug: 'laser-cut-jali-design-guide', updatedAt: '2027-01-01T06:00:00.000Z' },
]
