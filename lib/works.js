/**
 * Photographs of jobs RG Tech has actually delivered - laser-cut gates, jali
 * screens, signage, temple panels and decor.
 *
 * `src` is the local public path. Everything downstream resolves it through
 * lib/cloudinary.js (`cld`, `cldSize`), so these stay plain paths and the
 * Cloudinary URL, version and intrinsic size come from the manifest.
 *
 * The alt text is written per image rather than generated: this section sits on
 * the home page, so it is the first description of the work Google sees.
 */

export const works = [
    /*
     * Installed gates and main doors. The strongest proof the business has:
     * finished work, on site, in daylight. These lead the strip.
     */
    { src: '/works/steel-gates/rg-work-08.jpg', alt: 'Sliding gate with a laser-cut circular mandala centrepiece and wood-finish slats', cat: 'steel-gates' },
    { src: '/works/steel-gates/rg-work-17.jpg', alt: 'Residential main gate with laser-cut mild steel panels beside a brick-clad wall', cat: 'steel-gates' },
    { src: '/works/steel-gates/rg-work-37.jpg', alt: 'Modern compound gate with laser-cut mandala panels and wood-finish slats', cat: 'steel-gates' },
    { src: '/works/steel-gates/rg-work-36.jpg', alt: 'Wood-finish main gate with laser-cut gold decorative panels', cat: 'steel-gates' },
    { src: '/works/steel-gates/rg-work-34.jpg', alt: 'Laser-cut main door panels with gold floral detail on a residence', cat: 'steel-gates' },
    { src: '/works/steel-gates/rg-work-41.jpg', alt: 'Full compound gate set with laser-cut slat panels in dark brown', cat: 'steel-gates' },
    { src: '/works/steel-gates/rg-work-38.jpg', alt: 'Laser-cut chevron jali gate set in a wood-finish frame', cat: 'steel-gates' },
    { src: '/works/steel-gates/rg-work-35.jpg', alt: 'Laser-cut sliding gate in grey with slat and jali pattern panels', cat: 'steel-gates' },

    /*
     * Doors, grills and window work photographed on site.
     */
    { src: '/works/metal-safety-doors/rg-work-43.jpg', alt: 'Laser-cut main gate and wicket door installed at a residence', cat: 'metal-safety-doors', rot: 270 },
    { src: '/works/metal-safety-doors/rg-work-39.jpg', alt: 'Laser-cut main door with floral scroll panels in cream finish', cat: 'metal-safety-doors', rot: 270 },
    { src: '/works/metal-safety-doors/rg-work-44.jpg', alt: 'Laser-cut window grill with floral vine pattern in maroon and cream', cat: 'metal-safety-doors', rot: 270 },
    { src: '/works/metal-safety-doors/rg-work-42.jpg', alt: 'Laser-cut window grill and jali panel in grey powder coat', cat: 'metal-safety-doors', rot: 270 },
    { src: '/works/metal-safety-doors/rg-work-45.jpg', alt: 'Laser-cut door panel with feather and vine motifs', cat: 'metal-safety-doors', rot: 270 },
    { src: '/works/metal-safety-doors/rg-work-40.jpg', alt: 'Window grill with laser-cut geometric panels in white', cat: 'metal-safety-doors' },
    { src: '/works/metal-safety-doors/rg-work-53.jpg', alt: 'Laser-cut window grill with floral panels, ready for dispatch', cat: 'metal-safety-doors', rot: 270 },

    /*
     * Panels and partitions, shot as products.
     */
    { src: '/works/decorative-metal-panels/rg-work-30.jpg', alt: 'Laser-cut geometric jali partition panel in black finish', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-32.jpg', alt: 'Laser-cut floral jali screen panel with black powder coat', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-49.jpg', alt: 'Laser-cut peacock design panel in mild steel sheet', cat: 'decorative-metal-panels' },
    { src: '/works/steel-gates/rg-work-04.jpg', alt: 'Pair of laser-cut floral gate panels in primer finish, ready for powder coating', cat: 'steel-gates' },

    /*
     * Air-conditioner covers and exterior screens. The outdoor-unit cover is a
     * repeat job with a short lead time, and it photographs on the building
     * rather than in the yard, so it earns its own group.
     */
    { src: '/works/decorative-metal-panels/rg-work-56.jpg', alt: 'Laser-cut air-conditioner covers mounted along an apartment balcony railing', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-57.jpg', alt: 'Powder-coated air-conditioner cover with a laser-cut pebble pattern on a terrace wall', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-64.jpg', alt: 'White laser-cut air-conditioner covers fixed to a villa exterior wall', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-65.jpg', alt: 'Air-conditioner cover with a laser-cut leaf pattern on an ochre wall', cat: 'decorative-metal-panels' },

    /*
     * False ceilings and backlit jali. Lit from behind, so they show what the
     * cut does with light rather than only what it does with sheet.
     */
    { src: '/works/decorative-metal-panels/rg-work-63.jpg', alt: 'Backlit false-ceiling panel with a laser-cut floral jali in a tapered recess', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-67.jpg', alt: 'Corridor false ceiling with backlit laser-cut jali panels and recessed lighting', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-74.jpg', alt: 'Corridor ceiling with a backlit laser-cut jali strip in a gold finish', cat: 'decorative-metal-panels' },

    /*
     * Furniture and interior fit-out.
     */
    { src: '/works/fabrication-services/rg-work-58.jpg', alt: 'Tables and benches with laser-cut floral side panels at an exhibition stand', cat: 'fabrication-services' },
    { src: '/works/fabrication-services/rg-work-61.jpg', alt: 'Office desk and bench with laser-cut geometric steel leg panels', cat: 'fabrication-services' },
    { src: '/works/fabrication-services/rg-work-66.jpg', alt: 'Floating wall shelves carried on laser-cut brass-finish brackets', cat: 'fabrication-services' },

    /*
     * Signage and nameplates.
     */
    { src: '/works/sheet-metal-laser-cutting-services/rg-work-13.jpg', alt: 'Brushed stainless steel laser-cut signage letters mounted on a wall', cat: 'sheet-metal-laser-cutting-services' },
    { src: '/works/sheet-metal-laser-cutting-services/rg-work-28.jpg', alt: 'Laser-cut Tamil nameplate lettering in red powder-coated steel', cat: 'sheet-metal-laser-cutting-services', rot: 270 },
    { src: '/works/sheet-metal-laser-cutting-services/rg-work-26.jpg', alt: 'Laser-cut Welcome nameplate in yellow powder-coated steel', cat: 'sheet-metal-laser-cutting-services', rot: 270 },

    /*
     * Public installations. The largest pieces here by some distance, and the
     * only ones shown as design views rather than site photographs.
     */
    { src: '/works/decorative-metal-panels/rg-work-70.jpg', alt: 'Rameshwaram tourism installation panel with laser-cut heritage scenes and lettering', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-71.jpg', alt: 'Rameshwaram viewing deck faced with laser-cut Ram Setu mural panels', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-72.jpg', alt: 'Front elevation of the Rameshwaram installation with laser-cut skyline panels', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-73.jpg', alt: 'Rameshwaram installation with laser-cut temple and bridge scenes on every face', cat: 'decorative-metal-panels' },

    /*
     * Temple, pooja and decor pieces.
     */
    { src: '/works/decorative-metal-panels/rg-work-15.jpg', alt: 'Yellow powder-coated laser-cut Ganesha panel with floral border', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-23.jpg', alt: 'Laser-cut Ganesha nameplate panel with paisley border detail', cat: 'decorative-metal-panels', rot: 270 },
    { src: '/works/decorative-metal-panels/rg-work-24.jpg', alt: 'Laser-cut mandala and floral partition panel in yellow powder coat', cat: 'decorative-metal-panels', rot: 270 },
    { src: '/works/decorative-metal-panels/rg-work-25.jpg', alt: 'Laser-cut floral and mandala panel set finished in yellow powder coat', cat: 'decorative-metal-panels', rot: 270 },
    { src: '/works/decorative-metal-panels/rg-work-21.jpg', alt: 'Decorative laser-cut elephant wall panel in yellow powder-coated steel', cat: 'decorative-metal-panels', rot: 270 },
    { src: '/works/decorative-metal-panels/rg-work-22.jpg', alt: 'Laser-cut kalash and swastik motif in yellow powder-coated steel', cat: 'decorative-metal-panels', rot: 270 },
    { src: '/works/decorative-metal-panels/rg-work-31.jpg', alt: 'Laser-cut Om and diya rangoli panel in red powder-coated steel', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-27.jpg', alt: 'Laser-cut dreamcatcher wall hanging in orange powder-coated steel', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-29.jpg', alt: 'Laser-cut bird wall art in yellow powder-coated steel', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-59.jpg', alt: 'World map and compass desk piece laser-cut from mild steel on a curved stand', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-60.jpg', alt: 'Motorcycle-shaped laser-cut key holder with hooks mounted on a wall', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-62.jpg', alt: 'Geometric world map wall piece lettered WORLD on a wooden base', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-68.jpg', alt: 'Africa map silhouette laser-cut from mild steel on a wooden display base', cat: 'decorative-metal-panels' },
    { src: '/works/decorative-metal-panels/rg-work-69.jpg', alt: 'Lotus-pattern laser-cut napkin holder on a table', cat: 'decorative-metal-panels' },
]

export default works
