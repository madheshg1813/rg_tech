import { createBuilder, IMAGES, makePost } from '../lib/pt.mjs'

const { p, h2, h3, li, nli, rich, image, table, callout, faqs } = createBuilder('lct')

const body = [
    rich('A CNC fiber laser is accurate to about +/- 0.1 mm on sheet up to 8 mm thick. On heavy plate that widens to +/- 0.3 mm or more. At RG Tech we work to these figures on our ', ['laser cutting services in Chennai', '/chennai/laser-cutting-services'], '.'),
    p('The chart below gives the figure for each thickness. After it: how laser compares with plasma and waterjet, what makes a dimension drift, and what to write on your drawing so parts fit first time.'),

    h2('Laser Cutting Tolerance Chart by Thickness'),
    table(
        'Realistic fiber laser cutting tolerance by material thickness',
        ['Thickness', 'Achievable tolerance', 'Main limiting factor'],
        [
            ['0.5 to 3 mm', '+/- 0.1 mm', 'Machine positioning'],
            ['3 to 8 mm', '+/- 0.1 mm', 'Machine positioning'],
            ['8 to 16 mm', '+/- 0.15 mm', 'Kerf taper begins to show'],
            ['16 to 25 mm', '+/- 0.2 mm', 'Taper and heat input'],
            ['25 to 45 mm', '+/- 0.3 mm or wider', 'Taper, heat input, edge squareness'],
        ]
    ),
    p('These are working figures for flat cut parts. They do not include bending, welding or coating, which each add their own variation.'),
    callout('tip', 'If a feature needs to be tighter than the chart, it needs machining after cutting. Say so on the drawing, so we can leave material for it.'),

    h2('Laser vs Plasma vs Waterjet: Which Is More Accurate?'),
    p('For sheet and medium plate, fiber laser is more accurate than plasma. Waterjet can match or beat laser, and it adds no heat, but it usually cuts more slowly.'),
    table(
        'Typical cutting accuracy by process, converted from inches where needed',
        ['Process', 'Typical tolerance', 'Best suited to'],
        [
            ['Fiber laser', 'About +/- 0.1 mm on sheet up to 8 mm', 'Sheet and plate with holes that must line up'],
            ['Waterjet', 'About +/- 0.08 to 0.13 mm on large parts', 'Parts that cannot take any heat'],
            ['High-definition plasma', 'About 0.5 mm', 'Structural parts that get welded'],
            ['Oxy-fuel', 'About +/- 1.6 to 3.2 mm', 'Very thick mild steel'],
        ]
    ),
    rich('The laser figure is ours. The plasma figure is from ', ['Hypertherm', 'https://www.hypertherm.com/resources/more-resources/articles/laser-tolerances/', true], ', which makes plasma systems. The waterjet and oxy-fuel figures are from ', ['The Fabricator', 'https://www.thefabricator.com/thefabricator/article/lasercutting/making-sense-of-metal-cutting-technologies', true], '. All of them change with thickness and machine condition.'),
    rich('For cost, edge finish and thickness limits, read ', ['laser cutting vs plasma cutting', '/blog/laser-cutting-vs-plasma-cutting'], ' or ', ['laser cutting vs waterjet cutting', '/blog/laser-cutting-vs-waterjet-cutting'], '.'),

    h2('The Four Things That Move a Dimension'),
    h3('1. Kerf width'),
    p('The beam removes material. That removed width - the kerf - is typically 0.1 to 0.4 mm depending on thickness and parameters. The machine compensates by offsetting the toolpath to one side of the line, so the finished part matches the drawing.'),
    p('This works well, but it means the software has to know which side of the line is scrap. On an open contour or an ambiguous geometry it can guess wrong, and you get a part half a kerf undersize.'),
    h3('2. Kerf taper'),
    p('The cut is very slightly wider at the top than at the bottom, because the beam is a cone converging to a focal point. On 2 mm sheet this is undetectable. On 30 mm plate it is measurable and visible.'),
    p('Taper matters most on parts that must seat flush against another surface, and on holes that a shaft passes through.'),
    h3('3. Heat input and distortion'),
    p('Cutting puts heat into the plate. Thin sheet with long cuts, or dense nesting where parts sit close together, can bow or ripple. A part that measures correctly but will not lie flat is still a rejected part.'),
    image(IMAGES.patternOnBed, 'Dense mandala pattern freshly cut in steel sheet on the laser cutting bed at RG Tech', 'A dense pattern on our cutting bed. The closer the cuts, the more the sheet wants to move.'),
    h3('4. Material condition'),
    p('Sheet arrives with its own tolerance. Mill thickness varies within grade. Plate can carry internal stress from rolling that releases when a shape is cut from it, moving the part after it leaves the bed. None of this is the laser, but all of it lands in your measurement.'),

    h2('Cut Tolerance Is Not Assembly Tolerance'),
    p('This is the distinction that causes the most trouble. A laser cuts a flat blank accurately. What happens afterwards has its own error budget, and it is usually larger:'),
    li('Bending. Press brake tolerance on a bent flange is typically wider than the cutting tolerance, and bend allowance varies with material batch.'),
    li('Welding. Heat pulls assemblies out of position by amounts that dwarf +/- 0.1 mm.'),
    li('Coating. Powder coat adds measurable thickness, which matters on close-fitting parts and inside holes.'),
    rich('If a fabricated assembly has to hit a tight overall dimension, the cutting tolerance is rarely the constraint. Specify where it counts and leave the rest open - we cover the practical consequences in ', ['how CNC laser cutting works', '/blog/how-cnc-laser-cutting-works'], '.'),

    h2('ISO 9013 and Edge Quality'),
    rich('Thermal cut quality has a formal standard: ', ['ISO 9013:2017', 'https://www.iso.org/standard/60321.html', true], '. It grades how square and how smooth a cut edge is, and sets limits for size deviation. It covers laser, plasma and oxy-fuel cuts.'),
    p('For laser cutting, the standard applies from 0.5 mm to 32 mm thick. Above 32 mm, agree the tolerance in writing before you order.'),
    p('Most commercial work never invokes it, and it is not needed for a bracket. But if you are working to a customer specification that calls out an edge quality class, put it on the drawing when you ask for a quote, not at inspection. It can change the process, the gas and the cutting speed, and so the price.'),

    h2('How to Specify Tolerance So You Get What You Need'),
    p('Four practical rules, in order of how much trouble they save:'),
    nli('Do not put a blanket tight tolerance on every dimension. It raises price on features nobody measures and dilutes attention on the ones that matter.'),
    nli('Call out the critical dimensions specifically. Two or three flagged features get real attention; forty do not.'),
    nli('Distinguish between hole position and hole diameter. Position across a bolt pattern is usually the thing that decides whether parts assemble; diameter often has more room than the drawing implies.'),
    nli('State what happens after cutting. A part heading for bending, welding or coating needs different allowances from one going straight into service.'),
    callout('tip', 'If one feature genuinely needs better than +/- 0.05 mm, laser it slightly undersize and machine or ream it afterwards. That is normal practice and cheaper than trying to force the tolerance out of the cutting process.'),

    h2('What to Check When Parts Arrive'),
    p('A quick incoming check catches problems while they are still cheap to fix:'),
    li('Overall length and width against the drawing.'),
    li('Centre-to-centre distance across the widest bolt pattern, not individual hole positions.'),
    li('Flatness - lay the part on a known flat surface and look for rock.'),
    li('Edge squareness on thick plate, where taper is expected.'),
    li('Burr on the underside, which indicates parameters were off.'),
    rich('We cut sheet to about +/- 0.1 mm, on beds up to 8000 x 2500 mm. Mark the dimensions that matter and send the drawing through our ', ['contact page', '/contact'], '. We will tell you what is achievable before you order.'),
    rich('Accuracy also depends on what you are cutting - see ', ['materials that can be laser cut', '/blog/materials-that-can-be-laser-cut'], ' for how thickness limits vary by metal, and our ', ['sheet metal laser cutting', '/chennai/sheet-metal-laser-cutting-services'], ' page for thin sheet work.'),
]

export const post = makePost({
    slug: 'laser-cutting-tolerances-explained',
    title: 'Laser Cutting Accuracy and Tolerances by Thickness',
    sheetTitle: 'Laser Cutting Tolerances Explained',
    summary:
        'A laser cutting tolerance chart by thickness, how laser compares with plasma and waterjet, and how to mark a drawing so parts fit first time.',
    tldr:
        'Expect about +/- 0.1 mm on sheet up to 8 mm, widening to +/- 0.3 mm or more on heavy plate. Laser is more accurate than plasma. Mark only the dimensions that matter on your drawing.',
    readTime: '7 min read',
    mainImageUrl: IMAGES.fiber,
    mainImageAlt: 'CNC fiber laser cutting steel to close tolerance at RG Tech Engineering Chennai',
    bannerEyebrow: 'ACCURACY GUIDE',
    bannerHeading: 'Laser Cutting Accuracy',
    bannerSubheading: 'Tolerance Chart by Thickness',
    bannerBadge: '+/- 0.1 MM ON SHEET',
    metaTitle: 'Laser Cutting Accuracy: Tolerance Chart in mm',
    metaDescription:
        'Laser cutting accuracy is about +/- 0.1 mm on sheet up to 8 mm. See the tolerance chart by thickness, laser vs plasma vs waterjet, and drawing tips.',
    keywords: [
        'laser cutting tolerances',
        'laser cutting accuracy',
        'kerf width laser cutting',
        'iso 9013 cut quality',
        'sheet metal tolerance',
        'precision laser cutting chennai',
    ],
    body,
    faqs: faqs([
        ['What tolerance can laser cutting achieve?',
            'Approximately +/- 0.1 mm on typical sheet thicknesses up to about 8 mm. Accuracy widens as thickness increases, reaching +/- 0.3 mm or more on plate around 45 mm.'],
        ['What is kerf in laser cutting?',
            'The width of material removed by the beam, typically 0.1 to 0.4 mm. The machine offsets the toolpath to compensate so the finished part matches the drawing dimension.'],
        ['What causes kerf taper?',
            'The beam is a cone converging to a focal point, so the cut is marginally wider at the top than the bottom. It is undetectable on thin sheet and measurable on heavy plate.'],
        ['Why do laser cut parts sometimes warp?',
            'Heat input. Thin sheet with long cuts, or parts nested very close together, can bow or ripple. Internal stress released from rolled plate can also move a part after cutting.'],
        ['Is laser cutting more accurate than plasma cutting?',
            'Yes, on sheet and medium plate. We hold about +/- 0.1 mm on sheet up to 8 mm. A high-definition plasma system holds roughly 0.5 mm, and ordinary plasma is looser.'],
        ['Can laser cutting hold tolerances tighter than 0.05 mm?',
            'Not reliably as a cutting process. The normal approach is to cut slightly undersize and machine or ream the critical feature afterwards, which is cheaper than forcing the tolerance out of the laser.'],
        ['Does material thickness affect laser cutting accuracy?',
            'Yes, significantly. Thin sheet holds the tightest tolerance. As thickness increases, kerf taper and heat input both grow and accuracy loosens accordingly.'],
        ['What is ISO 9013?',
            'The international standard grading thermal cut quality - perpendicularity, surface roughness and dimensional deviation. If your specification calls out an edge quality class, state it at enquiry stage since it affects process and price.'],
        ['How should I specify tolerance on a laser cutting drawing?',
            'Flag only the dimensions that genuinely matter rather than applying a blanket tight tolerance. Distinguish hole position from hole diameter, and say what happens after cutting, since bending, welding and coating each add their own variation.'],
    ]),
})
