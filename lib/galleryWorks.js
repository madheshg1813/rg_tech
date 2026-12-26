import { works } from './works'

/*
 * The delivered jobs that open the gallery, grouped the way a buyer thinks
 * about them. Photos and their alt text come from lib/works.js; only the short
 * captions live here.
 */
const GROUPS = [
    {
        title: 'Gates and compound walls',
        desc: 'Sliding, swing and compound gates with the pattern cut into the panel.',
        href: '/chennai/steel-gates',
        link: 'Laser cut steel gates',
        items: [['08', 'Sliding gate, mandala centre'], ['37', 'Compound gate, wood-finish slats'], ['35', 'Grey sliding gate, slat and jali'], ['38', 'Chevron jali gate']],
    },
    {
        title: 'Main doors and window grills',
        desc: 'Door panels and grills cut to let in air and light.',
        href: '/chennai/metal-safety-doors',
        link: 'Metal safety doors',
        items: [['39', 'Main door, floral scroll'], ['45', 'Door panels, feather motif'], ['44', 'Window grill, floral vine'], ['42', 'Window grill and jali, grey']],
    },
    {
        title: 'Jali screens, ceilings and AC covers',
        desc: 'Partitions, backlit ceilings and outdoor-unit covers.',
        href: '/chennai/decorative-metal-panels',
        link: 'Jali and decorative panels',
        items: [['67', 'Backlit corridor ceiling'], ['30', 'Geometric jali partition'], ['65', 'AC cover, leaf pattern'], ['56', 'AC covers on a balcony']],
    },
    {
        title: 'Signs, name boards and furniture',
        desc: 'Lettering, name plates and steel furniture parts.',
        href: '/chennai/name-engraving-services',
        link: 'Name plates and engraving',
        items: [['13', 'Brushed stainless letters'], ['28', 'Tamil name plate, red'], ['61', 'Desk with cut steel legs'], ['58', 'Tables with floral panels']],
    },
]

const byId = (id) => {
    const work = works.find((w) => w.src.endsWith(`rg-work-${id}.jpg`))
    if (!work) throw new Error(`galleryWorks: rg-work-${id} is not in lib/works.js`)
    return work
}

export const galleryGroups = GROUPS.map((g) => ({
    ...g,
    items: g.items.map(([id, caption]) => ({ ...byId(id), caption })),
}))
