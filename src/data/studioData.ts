export type ServiceCategory =
  | 'Real Estate'
  | 'Construction'
  | 'Interior Design'
  | 'Furniture Work';

export type ProjectFilter =
  | 'All'
  | 'Construction'
  | 'Interiors'
  | 'Plans'
  | 'Studio';

export interface GalleryFrame {
  src: string;
  title: string;
  caption: string;
  alt: string;
  contain?: boolean;
}

export interface StudioPhoto {
  id: string;
  index: string;
  title: string;
  zone: string;
  discipline: string;
  src: string;
  alt: string;
  aspectClass: string;
  summary: string;
  materials: string[];
  details: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  filterTags: ProjectFilter[];
  coverSrc: string;
  coverAlt: string;
  coverAspect: string;
  coverObjectPosition?: string;
  coverContain?: boolean;
  coverBgClass?: string;
  summary: string;
  credit: string;
  specs: { label: string; value: string }[];
  frames: GalleryFrame[];
  featuredWide?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: ServiceCategory;
  lead: string;
  description: string;
  deliverables: string[];
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  focus: string;
}

export interface MaterialSwatch {
  name: string;
  finish: string;
  usage: string;
  color: string;
  border?: boolean;
}

export interface ConsultationRecord {
  id: string;
  name: string;
  contact: string;
  service: ServiceCategory;
  city: string;
  area: string;
  notes: string;
  createdAt: string;
}

export const STUDIO_CONTACT = {
  brand: 'M.K Designs',
  fullName: 'Makandar Designs',
  motto: 'Plan · Build · Style · Comfort',
  phones: [
    {
      display: '+91 99453 29412',
      tel: '+919945329412',
      whatsapp: '919945329412',
      label: 'Primary Studio Line',
    },
    {
      display: '+91 98805 67991',
      tel: '+919880567991',
      whatsapp: '919880567991',
      label: 'Design & Site Desk',
    },
  ],
  locations: ['Bengaluru', 'Belagavi', 'Mumbai', 'Hubballi–Dharwad'],
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'shabeer',
    initials: 'SM',
    name: 'Shabeer Ahamed Makandar',
    role: 'Founder & Managing Director',
    focus:
      'Leads real estate direction, client partnerships, construction oversight, and project delivery across Bengaluru, Belagavi, Mumbai, and Hubballi–Dharwad.',
  },
  {
    id: 'waheed',
    initials: 'WM',
    name: 'Waheed Ahamed Shabeer Makandar',
    role: 'Architect | Interior Designer | Civil Engineer',
    focus:
      'Directs architectural planning, structural civil engineering, exterior elevations, bespoke interior choreography, and custom furniture detailing.',
  },
];

export const STUDIO_IMAGES = {
  // Official Brand Logo & Architectural Mark
  brandLogo:
    '/assets/aistudio/image_d5b7a87b-797b-4793-bf92-99d5fa211f2f_0_2f7f4f93.webp',

  // Flagship Studio Office (4 images)
  reception:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.41_AM_bd0676f9.jpeg',
  exterior:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.41_AM__1__5f8d7fec.jpeg',
  pantry:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.40_AM__1__089eead4.jpeg',
  sketch:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.40_AM_603fb38c.jpeg',

  // Completed Projects (12 images)
  villaDusk:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.41_AM__2__9184818e.jpeg',
  villaAerial:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.42_AM_fdac8362.jpeg',
  livingChandelier:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.42_AM__1__e4be0420.jpeg',
  livingStairs:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.43_AM__3__300f7899.jpeg',
  bedroomMaster:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.43_AM__1__5d3b0064.jpeg',
  bedroomGuest:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.42_AM__2__a8cb9a75.jpeg',
  bathroomStone:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.43_AM_17419e70.jpeg',
  balconyLounge:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.43_AM__4__4cb557cc.jpeg',
  house20x40:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.44_AM_a50bdab8.jpeg',
  singleStoreyCollage:
    '/assets/aistudio/WhatsApp_Image_2026-05-30_at_10.19.44_AM__1__707c51dc.jpeg',
  planResidenceSheet:
    '/assets/aistudio/WhatsApp_Image_2026-05-10_at_8.34.35_PM__1__4a336cf2.jpeg',
  planInteriorSheet:
    '/assets/aistudio/WhatsApp_Image_2026-05-10_at_8.34.35_PM_45ff54cc.jpeg',
} as const;

export const STUDIO_PHOTOS: StudioPhoto[] = [
  {
    id: 'studio-reception',
    index: '01',
    title: 'Reception & Client Lounge',
    zone: 'Main Entry Hall',
    discipline: 'Interior Design',
    src: STUDIO_IMAGES.reception,
    alt: 'M.K Designs reception featuring a curved charcoal stone and fluted walnut desk with warm LED strip lighting, monochrome architectural photo wall, and linen lounge seating.',
    aspectClass: 'aspect-[3/2]',
    summary:
      'A calm arrival threshold defined by a curved charcoal stone counter wrapped in warm edge lighting, vertical fluted walnut panels, and a framed monochrome architectural wall.',
    materials: [
      'Honed Charcoal Slate Front',
      'Fluted Walnut Timber',
      'Textured Limestone Plaster',
      'Recessed Warm Cove LED',
    ],
    details: [
      { label: 'Space', value: 'Reception & Waiting Lounge' },
      { label: 'Lighting', value: '3000K linear cove & accent spots' },
      { label: 'Joinery', value: 'Bespoke illuminated display tower' },
    ],
  },
  {
    id: 'studio-exterior',
    index: '02',
    title: 'Studio Facade & Entrance',
    zone: 'Street Elevation',
    discipline: 'Construction',
    src: STUDIO_IMAGES.exterior,
    alt: 'Completed exterior facade of the M.K Designs studio with a rounded plaster frame holding the studio monogram, black stacked stone feature wall, timber louver screen, and floor-to-ceiling glass entry.',
    aspectClass: 'aspect-[4/5]',
    summary:
      'Monolithic stucco geometry softened by a sweeping rounded corner reveal, framing a double-height glass threshold flanked by stacked dark stone and vertical timber louvers.',
    materials: [
      'Architectural Stucco Frame',
      'Split-Face Charcoal Stone',
      'Vertical Timber Louvers',
      'Slimline Black Aluminum Glazing',
    ],
    details: [
      { label: 'Elevation', value: 'Primary street-facing facade' },
      { label: 'Landscape', value: 'Linear planter beds & bollard lights' },
      { label: 'Visibility', value: 'Full transparency into reception' },
    ],
  },
  {
    id: 'studio-pantry',
    index: '03',
    title: 'Hospitality Bar & Refreshment Corner',
    zone: 'Adjacent to Glass Conference Suite',
    discipline: 'Furniture Work',
    src: STUDIO_IMAGES.pantry,
    alt: 'M.K Designs office refreshment bar with fluted walnut upper cabinets, veined travertine backsplash under warm hidden lighting, matte black vending machine with MK crest, and glass-walled meeting room.',
    aspectClass: 'aspect-[3/2]',
    summary:
      'Positioned beside the glass-partitioned studio workspace, the hospitality nook pairs warm veined stone with deep matte timber cabinetry and a custom MK-branded refreshment station.',
    materials: [
      'Veined Travertine Backsplash',
      'Fluted Walnut Overhead Cabinets',
      'Matte Charcoal Countertop',
      'Custom Branded Matte Black Unit',
    ],
    details: [
      { label: 'Adjacency', value: 'Glass-partitioned studio conference room' },
      { label: 'Storage', value: 'Concealed handleless oak base units' },
      { label: 'Illumination', value: 'Continuous under-cabinet grazing light' },
    ],
  },
  {
    id: 'studio-sketch',
    index: '04',
    title: 'Architectural Facade Concept Sketch',
    zone: 'Design Development Study',
    discipline: 'Architecture',
    src: STUDIO_IMAGES.sketch,
    alt: 'Hand-drawn architectural ink and wash elevation sketch of the M.K Designs office facade before construction.',
    aspectClass: 'aspect-[3/2]',
    summary:
      'Early hand-rendered elevation study translating proportion, rounded edge radii, timber rhythm, and glowing interior transparency prior to final execution.',
    materials: [
      'Ink Linework & Wash Study',
      'Facade Rhythm & Massing',
      'Lighting Transparency Test',
      'Signage Scale Study',
    ],
    details: [
      { label: 'Stage', value: 'Concept elevation study' },
      { label: 'Purpose', value: 'Material balance & signage proportion' },
      { label: 'Outcome', value: 'Matched directly to finished facade' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'triplex-villa',
    index: '01',
    title: 'Three-Storey Contemporary Villa',
    categoryLabel: 'Construction · Exterior Elevation',
    filterTags: ['All', 'Construction'],
    coverSrc: STUDIO_IMAGES.villaDusk,
    coverAlt:
      'Three-storey contemporary villa at dusk featuring vertical timber cladding, stacked dark stone tower, glass balconies, and architectural perimeter lighting.',
    coverAspect: 'aspect-[3/2]',
    coverObjectPosition: 'object-center',
    summary:
      'A multi-level residential facade pairing crisp white cantilevered frames, rich teak-tone timber soffits, split-face stone cladding, and layered dusk illumination.',
    credit: 'Designed by Waheed Ahamed Shabeer Makandar',
    featuredWide: true,
    specs: [
      { label: 'Typology', value: 'G+2 Independent Residence' },
      { label: 'Key Features', value: 'Pergola terrace, stone stairwell core, timber screens' },
      { label: 'Lighting', value: 'Warm grazing wall washers & soffit downlights' },
      { label: 'Scope', value: 'Architecture, elevation & exterior lighting' },
    ],
    frames: [
      {
        src: STUDIO_IMAGES.villaDusk,
        title: 'Dusk Street Elevation',
        caption:
          'Cantilevered white frames balanced by warm timber louver panels, glass balustrades, and recessed soffit spotlights.',
        alt: 'Front dusk perspective of the three-storey contemporary villa by M.K Designs.',
      },
      {
        src: STUDIO_IMAGES.villaAerial,
        title: 'Aerial Night View & Compound',
        caption:
          'Full massing showing the rooftop pergola terrace, vertical stone feature wall with wall-washer uplights, and illuminated compound boundary.',
        alt: 'Elevated night view of the contemporary villa showing roof terrace pergola and compound wall lighting.',
      },
      {
        src: STUDIO_IMAGES.balconyLounge,
        title: 'Covered Upper Balcony Lounge',
        caption:
          'Deep timber soffit overhang, vertical wood privacy screen, linear illuminated planter bed, and frameless glass railing overlooking greenery.',
        alt: 'Evening view of the villa balcony seating nook with timber screen and warm planter lighting.',
      },
    ],
  },
  {
    id: 'residence-interiors',
    index: '02',
    title: 'Warm Contemporary Residence Interiors',
    categoryLabel: 'Interior Design · Furniture Work',
    filterTags: ['All', 'Interiors'],
    coverSrc: STUDIO_IMAGES.livingChandelier,
    coverAlt:
      'Warm contemporary living room featuring a sculptural ring chandelier, beige sectional sofa, fluted wood and stone TV feature wall, and balcony opening.',
    coverAspect: 'aspect-[3/2]',
    coverObjectPosition: 'object-center',
    summary:
      'Complete interior architecture and bespoke furniture package across living lounges, master and guest suites, and spa-toned stone bathrooms.',
    credit: 'Designed by Waheed Ahamed Shabeer Makandar',
    featuredWide: true,
    specs: [
      { label: 'Rooms Covered', value: 'Formal Living, Family Lounge, 2 Bedrooms, Bath' },
      { label: 'Furniture Work', value: 'Custom TV units, headboards, desks & floating vanity' },
      { label: 'Palette', value: 'Walnut veneer, warm stone, linen neutrals & olive accents' },
      { label: 'Scope', value: 'Interior design, custom millwork & lighting' },
    ],
    frames: [
      {
        src: STUDIO_IMAGES.livingChandelier,
        title: 'Formal Living Room',
        caption:
          'Double-ring warm LED chandelier, veined stone TV wall framed by fluted timber slats, recessed cove ceiling, and floor-to-ceiling sheer drapery.',
        alt: 'Formal living room interior with ring chandelier and wood-slat TV wall.',
      },
      {
        src: STUDIO_IMAGES.livingStairs,
        title: 'Family Lounge & Staircase Entry',
        caption:
          'Floating walnut entertainment console with under-cabinet floor wash lighting, tailored L-sectional sofa, and glass-railed staircase hall.',
        alt: 'Family lounge with floating walnut TV unit and staircase with glass balustrade.',
      },
      {
        src: STUDIO_IMAGES.bedroomMaster,
        title: 'Master Bedroom Suite',
        caption:
          'Full-height walnut headboard and TV wall paneling paired with olive accents, floating console uplighting, and a dedicated balcony-side study desk.',
        alt: 'Master bedroom interior with walnut wall panels, olive bedding accents, and study corner.',
      },
      {
        src: STUDIO_IMAGES.bedroomGuest,
        title: 'Guest Bedroom Suite',
        caption:
          'Tufted taupe headboard framed by vertical walnut strips, hanging glass pendant bedside lamps, and an integrated vanity nook.',
        alt: 'Guest bedroom featuring vertical walnut panels, warm hanging bedside pendants, and balcony window.',
      },
      {
        src: STUDIO_IMAGES.bathroomStone,
        title: 'Contemporary Stone Bathroom',
        caption:
          'Large-format warm stone tiling, matte black shower enclosure with recessed niche, backlit rounded mirror, and floating walnut vanity.',
        alt: 'Modern bathroom with glass shower partition, backlit mirror, and floating walnut vanity.',
      },
    ],
  },
  {
    id: 'single-storey-courtyard',
    index: '03',
    title: 'Single-Storey Modern Residence',
    categoryLabel: 'Construction · Interior Design',
    filterTags: ['All', 'Construction', 'Interiors'],
    coverSrc: STUDIO_IMAGES.singleStoreyCollage,
    coverAlt:
      'Multi-view showcase collage of a single-storey modern home including exterior elevation, garden pathway, living room, island kitchen, dining room, and bedroom.',
    coverAspect: 'aspect-[3/2]',
    coverObjectPosition: 'object-center',
    coverContain: true,
    coverBgClass: 'bg-white',
    summary:
      'End-to-end single-level home combining a grounded timber-soffit facade and landscaped setback pathway with cohesive living, dining, island kitchen, and bedroom interiors.',
    credit: 'M.K Designs — Makandar Designs',
    specs: [
      { label: 'Typology', value: 'Ground-Floor Independent House' },
      { label: 'Included Spaces', value: 'Porch, Garden Walk, Living, Dining, Island Kitchen, Suite' },
      { label: 'Material Mix', value: 'Exposed grey tile bands, natural teak wood & plaster' },
      { label: 'Scope', value: 'Full architectural exterior & interior execution' },
    ],
    frames: [
      {
        src: STUDIO_IMAGES.singleStoreyCollage,
        title: 'Complete Exterior & Interior Showcase',
        caption:
          'Unified presentation spanning the daylight front elevation, illuminated garden side walkway, wood-slat living room, island kitchen, 6-seater dining area, and wardrobe-fitted master suite.',
        alt: 'Collage of completed single-storey modern home exterior and interior spaces.',
      },
    ],
  },
  {
    id: 'urban-house-20x40',
    index: '04',
    title: "20' × 40' Modern Urban House",
    categoryLabel: 'Construction · Real Estate',
    filterTags: ['All', 'Construction'],
    coverSrc: STUDIO_IMAGES.house20x40,
    coverAlt:
      '20x40 foot modern three-storey house design featuring 3 bedrooms, 3 bathrooms, living and dining, kitchen, covered parking, and vertical timber screen.',
    coverAspect: 'aspect-[4/5]',
    coverObjectPosition: 'object-top',
    coverContain: true,
    coverBgClass: 'bg-[#1c232d]',
    summary:
      'Space-efficient compact urban plot residence engineered to fit covered parking, three bedrooms, three bathrooms, living and dining halls, and landscaped balconies.',
    credit: 'By Waheed Ahamed Shabeer Makandar',
    specs: [
      { label: 'Plot Size', value: "20' × 40' (800 sq.ft plot)" },
      { label: 'Configuration', value: '3 Bedrooms · 3 Bathrooms · Living & Dining · Kitchen' },
      { label: 'Parking', value: 'Dedicated covered stilt parking' },
      { label: 'Highlights', value: 'Double-height timber louvers & slate stone cladding' },
    ],
    frames: [
      {
        src: STUDIO_IMAGES.house20x40,
        title: "20' × 40' Elevation & Program Sheet",
        caption:
          'Modern facade optimized for narrow urban plots with full natural ventilation, glass balconies, and architectural wall sconces.',
        alt: "20x40 modern house elevation and specifications by M.K Designs.",
        contain: true,
      },
    ],
  },
  {
    id: 'architectural-sheets',
    index: '05',
    title: 'Architectural & Interior Planning Sheets',
    categoryLabel: 'Planning · Technical Drawings',
    filterTags: ['All', 'Plans'],
    coverSrc: STUDIO_IMAGES.planResidenceSheet,
    coverAlt:
      'Architectural presentation sheet showing a ground-floor 1200 sq.ft contemporary home elevation, dimensioned floor plan, roof plan, key plan, and material palette.',
    coverAspect: 'aspect-[3/2]',
    coverObjectPosition: 'object-center',
    summary:
      'Detailed technical presentation boards pairing 3D elevations with dimensioned floor plans, roof plans, key plans, and furniture legends.',
    credit: 'Drawn by M.K Designs · By Waheed Ahamed.S',
    specs: [
      { label: 'Residence Plot', value: '15.00m × 20.00m (300 sq.m)' },
      { label: 'Built-Up Area', value: '1,200 sq.ft (Ground Floor · 3 BHK)' },
      { label: 'Interior Sheet', value: '6 dimensioned room plans in millimeters' },
      { label: 'Date on Sheet', value: '10 / 05 / 2026' },
    ],
    frames: [
      {
        src: STUDIO_IMAGES.planResidenceSheet,
        title: 'Residential Home Presentation Sheet',
        caption:
          '15m × 20m plot (1,200 sq.ft built-up) featuring 3 bedrooms, 2 bathrooms, car porch, sitout, kitchen, living/dining hall, front & side elevations, roof plan, and material palette.',
        alt: 'Full residential architecture presentation board with elevation, floor plan, and roof plan.',
        contain: true,
      },
      {
        src: STUDIO_IMAGES.planInteriorSheet,
        title: 'Residential Interior Space-Planning Sheet',
        caption:
          'Dimensioned millimeter layouts for Living Room (4500×4500), Kitchen (4200×3600), Master Bedroom (4200×4500), Dining Area (4200×3600), Kids Room (4200×3600), and Bathroom (2700×3600).',
        alt: 'Interior planning sheet showing six furnished room layouts with legends and dimensions.',
        contain: true,
      },
    ],
  },
  {
    id: 'mk-flagship-studio',
    index: '06',
    title: 'M.K Designs Flagship Studio',
    categoryLabel: 'Studio Office · Interior Design',
    filterTags: ['All', 'Studio', 'Interiors'],
    coverSrc: STUDIO_IMAGES.reception,
    coverAlt:
      'M.K Designs flagship studio reception featuring curved charcoal stone desk, illuminated shelving, fluted wood walls, and client lounge.',
    coverAspect: 'aspect-[3/2]',
    coverObjectPosition: 'object-center',
    summary:
      'Our own architectural office designed in-house from hand-rendered facade sketch through curved stone reception, fluted walnut joinery, and hospitality pantry.',
    credit: 'M.K Designs — Makandar Designs',
    specs: [
      { label: 'Zones', value: 'Exterior Facade, Reception Lounge, Pantry & Studio Suite' },
      { label: 'Signature Craft', value: 'Curved LED-edged stone desk & fluted walnut walls' },
      { label: 'Process', value: 'Hand sketch translated directly to finished facade' },
      { label: 'Discipline', value: 'Architecture, Interior Design & Furniture Work' },
    ],
    frames: [
      {
        src: STUDIO_IMAGES.reception,
        title: 'Reception & Client Lounge',
        caption:
          'Curved charcoal slate reception desk with warm LED strip edge, vertical walnut louvers, and monochrome architectural wall.',
        alt: 'M.K Designs flagship studio reception interior.',
      },
      {
        src: STUDIO_IMAGES.exterior,
        title: 'Finished Exterior Facade',
        caption:
          'Rounded stucco branding frame, stacked dark stone wall, and full-height glass entry looking directly into the studio.',
        alt: 'M.K Designs finished studio exterior elevation.',
      },
      {
        src: STUDIO_IMAGES.pantry,
        title: 'Hospitality Bar & Refreshment Corner',
        caption:
          'Veined travertine backsplash under warm hidden lighting with fluted walnut overhead cabinets and custom MK crest unit.',
        alt: 'M.K Designs office refreshment pantry bar.',
      },
      {
        src: STUDIO_IMAGES.sketch,
        title: 'Original Facade Elevation Sketch',
        caption:
          'Early hand-drawn elevation study validating massing, curved stucco radius, and timber screen rhythm.',
        alt: 'Hand-drawn concept sketch of the M.K Designs studio facade.',
        contain: true,
      },
    ],
  },
];

export const MATERIAL_PALETTE: MaterialSwatch[] = [
  {
    name: 'Travertine Plaster',
    finish: 'Matte mineral texture',
    usage: 'Reception backdrop, exterior curved frame & living walls',
    color: '#EAE4DA',
    border: true,
  },
  {
    name: 'Charcoal Slate',
    finish: 'Honed & split-face',
    usage: 'Curved reception monolith, villa stone tower & tabletops',
    color: '#2F302E',
  },
  {
    name: 'Fluted Walnut',
    finish: 'Natural satin oil',
    usage: 'Acoustic slat walls, balcony louvers & custom joinery',
    color: '#6A472A',
  },
  {
    name: 'Brushed Bronze',
    finish: 'Warm architectural glow',
    usage: 'Recessed LED edge framing, chandeliers & linear trims',
    color: '#B68E55',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'real-estate',
    index: '01',
    title: 'Real Estate',
    lead: 'Design-led property guidance across plots, homes, and developments.',
    description:
      'Evaluating residential sites, built properties, and development potential with architectural and civil engineering clarity—helping clients buy, plan, or reposition assets confidently.',
    deliverables: [
      'Residential & commercial plot feasibility review',
      'Orientation, setback & build-potential assessment',
      'Renovation vs. new-build advisory',
      'Presentation concepts for property developments',
    ],
  },
  {
    id: 'construction',
    index: '02',
    title: 'Construction',
    lead: 'Plan, engineer, and build durable residences and commercial spaces.',
    description:
      'End-to-end civil engineering, structural coordination, floor planning, exterior elevation design, and on-site supervision—turning dimensioned drawings into finished architecture.',
    deliverables: [
      'Architectural floor plans, roof plans & elevations',
      '3D daylight & dusk exterior visualization',
      'Civil engineering & structural site execution',
      'Compound walls, paving, glazing & facade finishes',
    ],
  },
  {
    id: 'interior-design',
    index: '03',
    title: 'Interior Design',
    lead: 'Calm, light-filled spaces styled for everyday comfort.',
    description:
      'Spatial planning, ceiling and cove lighting choreography, stone and veneer selection, curtain palettes, and styling across living halls, bedrooms, kitchens, offices, and baths.',
    deliverables: [
      'Dimensioned millimeter interior layouts',
      'False ceiling, chandelier & warm LED lighting design',
      'Wall paneling, stone cladding & tile coordination',
      'Complete room-by-room material & decor styling',
    ],
  },
  {
    id: 'furniture-work',
    index: '04',
    title: 'Furniture Work',
    lead: 'Custom millwork, reception desks, kitchens, and wardrobes built to fit.',
    description:
      'Precision-crafted wooden and veneer furniture tailored to exact room dimensions—floating TV consoles, modular kitchens, bed frames, study tables, wardrobes, and hospitality counters.',
    deliverables: [
      'Floating TV units & fluted walnut wall paneling',
      'Modular island kitchens & concealed pantry cabinetry',
      'Upholstered beds, wardrobes, vanities & study desks',
      'Custom reception desks & display shelving towers',
    ],
  },
];
