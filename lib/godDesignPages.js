/**
 * Hand-written copy for the two most searched galleries.
 *
 * Spread over the generated entry in lib/godDesigns.js, so anything here wins
 * and anything left out keeps its generated value. Images are not set here.
 *
 * `guide.picks[].image` is a position in the gallery's image list (0 is the
 * panel marked 01). `work.photos` are photographs of finished jobs, which the
 * gallery panels are not.
 *
 * Facts used: bed size, sheet range and turnaround from lib/data.js and
 * lib/godDesignCopy.js. No prices, job counts or claims about worship.
 */

const IMG = 'https://res.cloudinary.com/o1ytbfuz/image/upload'

// The loader replaces the first segment, so the turn and crop sit in later ones.
// It also resizes before the crop, so a crop must be in fractions, not pixels.
// `closeUp` asks for a bigger file when most of the picture is cropped away.
const photo = (version, id, { turn, crop } = {}) =>
    [
        `${IMG}/c_limit,w_1600`,
        turn && `a_${turn}`,
        crop && `c_crop,${crop}`,
        'c_fill,g_center,ar_4:5,w_900',
        `v${version}/rg-tech/works/rg-work-${id}`,
    ]
        .filter(Boolean)
        .join('/')

export const WRITTEN_PAGES = {
    ganesh: {
        title: '7 Ganesh (Vinayagar) Laser Cutting Designs',
        heading: 'Ganesh (Vinayagar) Laser Cutting Designs',
        metaDescription:
            'See 7 Vinayagar laser cutting designs for gates, pooja rooms and backlit walls, ' +
            'plus real Ganesh panels we have cut. Send the design code for a quote.',
        blurb:
            'Pick a Ganesh design, also called Vinayagar or Pillaiyar, and send us its code. ' +
            'We cut it to your size in mild steel, stainless steel, brass or copper, from a ' +
            '1 ft pooja room panel to an 8 ft arch.',
        guide: {
            heading: 'Which Ganesh design',
            accent: 'suits your place?',
            lead: 'Fine lines look best up close. Bold shapes work better on a gate. Start with these four.',
            picks: [
                {
                    place: 'Pooja room',
                    image: 3,
                    why: 'Thin lines and a lotus border. You see it from a few feet away, so the detail is not lost.',
                    thickness: '1.5 to 3 mm',
                },
                {
                    place: 'Main gate',
                    image: 2,
                    why: 'More solid metal than the other framed designs, so it stays stiffer and reads from the road.',
                    thickness: '3 mm or more',
                },
                {
                    place: 'Entrance or temple arch',
                    image: 6,
                    why: 'Vinayagar faces straight ahead inside an even border, which suits the centre of an entrance.',
                    thickness: '3 mm or more',
                },
                {
                    place: 'Backlit wall',
                    image: 1,
                    why: 'A few wide cuts in a solid sheet. Light comes through as one clear outline.',
                    thickness: '1.5 to 3 mm',
                },
            ],
            more: [
                'Want a symbol beside Vinayagar? See our ',
                { text: 'Swastik designs', href: '/designs/gods/swastik' },
                ', ',
                { text: 'Om designs', href: '/designs/gods/om-symbol' },
                ' and ',
                { text: 'Kalasam designs', href: '/designs/gods/kalasam' },
                '. For a full gate, see ',
                { text: 'laser cut steel gates', href: '/chennai/steel-gates' },
                '.',
            ],
        },
        work: {
            heading: 'Ganesh panels',
            accent: 'we have cut',
            lead: 'The designs above are drawings of what we can cut. These are photos of finished work.',
            photos: [
                {
                    src: photo(1787764630, '01'),
                    alt: 'Pair of brushed steel door panels with a laser cut Ganesh and vine design',
                    caption: 'Pair of door panels, half of Ganesh on each',
                },
                {
                    src: photo(1787764631, '12', { crop: 'g_center,w_0.62,h_1.0' }),
                    alt: 'Laser cut Ganesh door panel with hanging bells and a floral border',
                    caption: 'Door panel with hanging bells',
                },
                {
                    src: photo(1787764631, '17', { crop: 'w_0.443,h_0.738,x_0.4,y_0.219' }),
                    closeUp: true,
                    alt: 'Main gate with laser cut Ganesh panels beside wood-finish slats',
                    caption: 'Main gate with Ganesh panels',
                },
                {
                    src: photo(1787764631, '15'),
                    alt: 'Yellow powder coated laser cut Ganesh panel with a floral border',
                    caption: 'Yellow powder coated panel',
                },
            ],
        },
        faqs: [
            {
                q: 'How do I order one of these Ganesh designs?',
                a: 'Send the code on the picture, GAN-01 to GAN-07, on WhatsApp with your size and where it will go. We reply with the metal, thickness and price, and you approve the drawing before we cut.',
            },
            {
                q: 'Which Vinayagar design is best for a main gate?',
                a: 'GAN-03 is a good start. It keeps more solid metal, so it stays stiff and is easy to see from the road. For a gate we suggest 3 mm sheet or thicker.',
            },
            {
                q: 'Do you have a simple Vinayagar design?',
                a: 'Yes. GAN-02 is the simplest, with one clear outline and very few cuts. It has the least cutting of the seven, and cutting time is a big part of the price.',
            },
            {
                q: 'Can the Ganesh panel have lights behind it?',
                a: 'Yes. GAN-01 and GAN-02 are drawn for this. The panel is fixed a little away from the wall, with an LED strip behind it. Tell us early, so we can plan the fixing holes.',
            },
            {
                q: 'How big can a laser cut Ganesh panel be?',
                a: 'From about 1 ft up to an 8 ft arch. Our largest bed takes a sheet of 8000 x 2500 mm, so an 8 ft Ganesh is cut in one piece with no weld across it.',
            },
            {
                q: 'What decides the price of a Ganesh panel?',
                a: 'The size, the metal, the thickness, how much detail is cut, and the finish. A dense design costs more than a simple one of the same size. You get an itemised quote within 24 business hours.',
            },
            {
                q: 'Can you cut a Pillaiyar design from my photo?',
                a: 'Yes. Send a photo, a temple picture or a sketch. We turn it into a cutting drawing and add small joining strips where a part would fall out. You see the drawing before we cut.',
            },
            {
                q: 'How long does a Ganesh panel take?',
                a: 'A cut-only panel usually takes 3 to 5 working days after you approve the drawing. With a frame and powder coating it takes 7 to 12 working days. We deliver across Tamil Nadu.',
            },
        ],
    },

    murugan: {
        title: '7 Murugan Laser Cutting Designs with Vel',
        heading: 'Murugan Laser Cutting Designs with Vel',
        metaDescription:
            'See 7 Murugan laser cutting designs with vel, peacock, Om and temple arch, for gates, ' +
            'pooja rooms and backlit walls. Send the design code for a quote.',
        blurb:
            'Murugan with his vel, with a peacock, with Om, or under a temple arch. Send us the code ' +
            'of the design you like. We cut it to your size in mild steel, stainless steel, brass or ' +
            'copper, from 1 ft to 8 ft.',
        guide: {
            heading: 'Which Murugan design',
            accent: 'suits your place?',
            lead: 'Choose by how far away people will stand, and whether light comes from behind.',
            picks: [
                {
                    place: 'Pooja room',
                    image: 5,
                    why: 'Murugan seated on his peacock, with a flower jali all around. The even holes let light and air through a partition.',
                    thickness: '1.5 to 3 mm',
                },
                {
                    place: 'Main gate',
                    image: 1,
                    why: 'Vel and peacock in large, clear shapes, with solid metal around them. Easy to make out from the street.',
                    thickness: '3 mm or more',
                },
                {
                    place: 'Entrance or temple arch',
                    image: 3,
                    why: 'The arch, pillars and steps are part of the drawing, so the panel already looks like an entrance.',
                    thickness: '3 mm or more',
                },
                {
                    place: 'Backlit wall',
                    image: 4,
                    why: 'A dark Om stands behind Murugan and his vel. Light from the back makes both stand out.',
                    thickness: '1.5 to 3 mm',
                },
            ],
            more: [
                'Want the vel on its own? See our ',
                { text: 'Vel designs', href: '/designs/gods/vel-symbol' },
                ' and ',
                { text: 'Om designs', href: '/designs/gods/om-symbol' },
                '. For screens and partitions, see ',
                { text: 'decorative metal panels', href: '/chennai/decorative-metal-panels' },
                '.',
            ],
        },
        work: {
            heading: 'Peacock, Om and Kalasam',
            accent: 'work we have cut',
            lead: 'The Murugan designs above are drawings of what we can cut. These photos show finished pieces with the same kind of detail.',
            photos: [
                {
                    src: photo(1787764635, '49'),
                    alt: 'Laser cut peacock panel with flowers and corner scrolls',
                    caption: 'Peacock panel',
                },
                {
                    src: photo(1787764635, '45', { turn: 270 }),
                    alt: 'Steel door with laser cut peacock feather and vine panels',
                    caption: 'Door with feather and vine panels',
                },
                {
                    src: photo(1787764633, '31'),
                    alt: 'Red powder coated panel with a laser cut Om and lamps',
                    caption: 'Om panel, red powder coat',
                },
                {
                    src: photo(1787764632, '22', { turn: 270 }),
                    alt: 'Yellow powder coated laser cut Kalasam with a Swastik',
                    caption: 'Kalasam, yellow powder coat',
                },
            ],
        },
        faqs: [
            {
                q: 'Which Murugan designs show the vel and peacock together?',
                a: 'MUR-02 and MUR-06. In MUR-02 he stands beside the peacock. In MUR-06 he sits on it, with a flower jali around him. If you want the vel bigger, tell us and we redraw it.',
            },
            {
                q: 'Can you cut only the vel?',
                a: 'Yes. We have a separate page of Vel designs. A vel can also be added to a gate, a name board or a Murugan panel of your choice.',
            },
            {
                q: 'Which Murugan design is best for a gate?',
                a: 'MUR-02, because the shapes are large and there is solid metal around them. We suggest 3 mm sheet or thicker for a gate, so the panel stays flat.',
            },
            {
                q: 'Will thin parts like the vel tip and peacock feathers bend?',
                a: 'They can if they are cut too thin. We check each narrow part before cutting, and make it wider, join it to the frame or suggest a thicker sheet. You approve the changed drawing first.',
            },
            {
                q: 'Which metal should I choose for a Murugan panel?',
                a: 'Mild steel with powder coating costs the least and suits most homes. Choose stainless steel for outdoor use or near the sea. Brass and copper give a warm colour in a pooja room, but cost more.',
            },
            {
                q: 'Can I add a family name or Tamil words to the panel?',
                a: 'Yes. Send the exact spelling. Letters with closed loops need small joining strips so the centre does not fall out, and we show you how they will look before cutting.',
            },
            {
                q: 'Can you make a Murugan panel from my own picture?',
                a: 'Yes. A clear photo or a sketch is enough to start. We draw it for cutting, and nothing is cut until you approve it.',
            },
            {
                q: 'Do you deliver Murugan panels outside Chennai?',
                a: 'Yes, across Tamil Nadu, including Madurai, Coimbatore and Salem. We cut in Chennai. A cut-only panel usually takes 3 to 5 working days, and a framed and powder coated one 7 to 12, plus transport.',
            },
        ],
    },
}
