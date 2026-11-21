import { ServiceItem } from '../types/service';
import { plumbingServicesData } from './plumbingServicesData';

export const servicesData: ServiceItem[] = [
  {
    id: 'tile-installation',
    number: 1,
    slug: 'tile-installation',
    title: 'Tile Installation Services',
    categoryTag: 'Tiling & Masonry',
    heroImage: '/assets/tile-marble-luxury.jpg',
    shortDesc: 'Precision tile fixing for ceramic, vitrified, and large-format porcelain slabs (4x2, 6x4) with laser alignment and stain-resistant epoxy grouting.',
    fullDesc: 'Comprehensive floor and wall tile installation across residential apartments, luxury villas, and commercial offices in Delhi NCR. We employ polymer-modified C2TE adhesives, mechanical suction cups, precision leveling spacers, and dual-component epoxy grouting for zero-hollowness and lifetime alignment.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '1 Year Workmanship & Bonding Warranty',
      priceNotes: 'Rates depend on slab dimensions (e.g. 2x2 vs 4x2 vs 6x4), floor leveling requirements, and adhesive specifications.'
    },
    features: [
      'Large Format Slab Specialists (4x2, 6x4, 8x4 feet)',
      '100% Hollow-Free Laser Leveling & Vibration Compaction',
      'Dual-Component Waterproof Epoxy Grouting (No staining)',
      'Bathroom, Kitchen, Balcony & Living Room Laying'
    ],
    supportedBrands: ['Kajaria', 'Somany', 'Simpolo', 'Nitco', 'RAK Ceramics', 'Laticrete', 'Roff'],
    workIncluded: [
      'Base screed preparation and dust cleaning',
      'Polymer adhesive application using notched trowel',
      'Tile laying with precision 2mm / 3mm leveling spacers',
      'Epoxy grout application and thorough surface cleaning'
    ],
    faqs: [
      {
        question: 'Do you provide tile fixing for large format 4x2 and 6x4 slabs?',
        answer: 'Yes, our teams are equipped with heavy suction lifters, specialized tile cutters, and vibration compaction tools specifically designed for large vitrified slabs.'
      },
      {
        question: 'How do you prevent tiles from sounding hollow or popping up?',
        answer: 'We strictly apply premium polymer-modified adhesives (never just plain cement slurry) and use 100% bed coverage with notched trowels and compaction.'
      }
    ]
  },
  {
    id: 'painting',
    number: 2,
    slug: 'painting-contractor',
    title: 'Professional Painting Services',
    categoryTag: 'Architectural Coatings',
    heroImage: '/assets/painting-wall-finish.jpg',
    shortDesc: 'Interior luxury emulsion, exterior weather-shielding, texture wall art, and high-gloss PU wood polishing with mechanized dust-free sanding.',
    fullDesc: 'End-to-end residential and commercial painting solutions across Delhi NCR. We execute complete surface preparation including crack bridging, acrylic putty punning, damp-check priming, and dual topcoats of premium washable emulsions.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '1 to 3 Years Anti-Peeling Warranty (based on paint grade)',
      priceNotes: 'Exact quote determined by wall condition, dampness levels, and selected finish (e.g. Tractor Emulsion vs Royale Luxury).'
    },
    features: [
      'Mechanized Dust-Free Vacuum Sanding',
      'Dampness & Moisture Meter Evaluation Prior to Painting',
      'Luxury Sheen, Velvet, Texture & Stencil Accents',
      'Complete Furniture & Floor Masking with Drop Sheets'
    ],
    supportedBrands: ['Asian Paints (Royale, Apex Ultima)', 'Berger (Silk Glamor)', 'Dulux', 'Nerolac'],
    workIncluded: [
      'Furniture moving and floor drop-cloth masking',
      'Crack opening, V-grooving, and anti-shrink filling',
      'Dual-coat acrylic wall putty with orbital sanding',
      'Two coats of certified high-grade luxury emulsion'
    ],
    faqs: [
      {
        question: 'Do you check wall moisture before painting?',
        answer: 'Yes, we perform digital moisture meter checks on all walls to ensure dampness is treated with waterproof barrier coats before applying paint.'
      }
    ]
  },
  {
    id: 'electrical',
    number: 3,
    slug: 'electrical-contractor',
    title: 'Electrical Contracting & Wiring',
    categoryTag: 'MEP Systems',
    heroImage: '/assets/electrical-panels.jpg',
    shortDesc: 'Complete residential and commercial electrical contracting: concealed conduit routing, distribution panels, circuit load balancing, and smart automation.',
    fullDesc: 'Certified electrical execution adhering strictly to Indian Standards (IS 732). Services encompass full house rewiring, heavy PVC conduit wall chiseling, FR-LSH fire-retardant copper wiring, modular switchboards, MCB distribution board installation, and earthing pit setups.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '1 Year Workmanship & Short-Circuit Safety Guarantee',
      priceNotes: 'Pricing structured per point, per running foot of conduit, or turnkey BOQ contract.'
    },
    features: [
      'FR-LSH (Flame Retardant Low Smoke Halogen) Wiring',
      'Phase Load Balancing & Dedicated Inverter Lines',
      'Chemical Earthing & Surge Protection Device (SPD) Setup',
      'Smart Home Automation & Architectural Cove Lighting'
    ],
    supportedBrands: ['Havells', 'Polycab', 'Schneider Electric', 'Legrand', 'Anchor by Panasonic'],
    workIncluded: [
      'Wall grooving, conduit laying, and junction box fixing',
      'Circuit wire pulling with color-coded live, neutral, earth',
      'Modular plate and switch socket termination',
      'Distribution board dressing and phase balancing test'
    ],
    faqs: [
      {
        question: 'Do you install AC, geyser, and EV charging points?',
        answer: 'Yes, we calculate load requirements and lay dedicated 4 sq.mm and 6 sq.mm lines with independent MCB protection.'
      }
    ]
  },
  {
    id: 'plumbing',
    number: 4,
    slug: 'plumbing-services',
    title: 'Plumbing & Sanitary Solutions',
    categoryTag: 'MEP Systems',
    heroImage: '/assets/luxury-bathroom-suite.jpg',
    shortDesc: 'Premier plumbing contractor for high-rise shafts, luxury bathrooms, water supply pipelines, underground drainage, pump rooms, and fire hydrants.',
    fullDesc: 'Comprehensive commercial and residential plumbing engineering with 16 specialized service verticals. From multi-storey vertical drainage stacks and CPVC pressurized headers to concealed cisterns, vanity basins, leak detection, and fire sprinkler networks.',
    pricing: {
      startingPrice: '₹399 onwards (Minor Repair) / ₹18 / sq.ft (Shaft Subcontract)',
      labourRate: 'Verified itemized rates available across all 16 sub-services',
      turnkeyRate: 'Comprehensive material + labour packages available',
      inspectionVisit: '₹199 (100% Adjusted against service bill)',
      warranty: '6 Months to 5 Years depending on service vertical',
      priceNotes: 'Full transparent rate cards provided for all 16 specialized plumbing domains.'
    },
    features: [
      '16 Preserved Specialized Sub-Services with Verified Rate Cards',
      'Hydrostatic Pressure Testing (10 to 15 kg/cm² for 24 hours)',
      'Digital Acoustic Leak Detection with Minimal Wall Chipping',
      'NBC 2016 & IS 1742 Compliant Workmanship'
    ],
    supportedBrands: ['Astral', 'Ashirvad', 'Supreme', 'Jaquar', 'Kohler', 'Hindware', 'Grohe', 'Geberit'],
    subServices: plumbingServicesData,
    workIncluded: [
      'Shaft plumbing, acoustic clamping, and core cut routing',
      'Hot & cold CPVC SDR-11 pressurized pipeline distribution',
      'Underground DWC/SWR drainage and masonry manhole chambers',
      'Luxury sanitaryware, concealed cisterns, and diverter calibration'
    ],
    faqs: [
      {
        question: 'Are all your 16 specialized plumbing services available across Delhi NCR?',
        answer: 'Yes, all 16 services including bathroom renovations, leak detection, pump rooms, and high-rise shaft plumbing are fully operational across Noida, Greater Noida, Ghaziabad, and Delhi.'
      }
    ]
  },
  {
    id: 'interior-design',
    number: 5,
    slug: 'interior-design',
    title: 'Interior Design & Styling',
    categoryTag: 'Interior & Finishes',
    heroImage: '/assets/interior-living-room.jpg',
    shortDesc: 'Bespoke 3D interior design, space planning, lighting layouts, and turnkey execution for luxury apartments, villas, and executive offices.',
    fullDesc: 'Transforming architectural shells into functional, elegant living environments. Our interior solutions integrate custom 3D visualizations, material moodboards, ergonomic kitchen designs, ambient lighting concepts, and end-to-end turnkey site execution.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: 'Turnkey Handover & Material Workmanship Warranty',
      priceNotes: 'Packaged based on carpet area, design complexity, and customized finishes.'
    },
    features: [
      'Photorealistic 3D Renders & Complete Space Planning',
      'Material Selection Assistance at Premium Experience Centers',
      'End-to-End Turnkey Project Management & Milestone Billing',
      'Customized Modular Furniture & Soft Décor Coordination'
    ],
    workIncluded: [
      'On-site measurement and architectural layout drafting',
      '3D conceptual renders and detailed 2D working drawings',
      'Turnkey vendor management and site supervision',
      'Final deep cleaning and turnkey handover'
    ],
    faqs: [
      {
        question: 'Do you offer turnkey interior execution or design-only services?',
        answer: 'We specialize in complete turnkey execution (designing + material procurement + on-site manufacturing + installation) to guarantee design accuracy.'
      }
    ]
  },
  {
    id: 'home-decor',
    number: 6,
    slug: 'home-decor',
    title: 'Home Décor & Accent Finishing',
    categoryTag: 'Interior & Finishes',
    heroImage: '/assets/luxury-bedroom.jpg',
    shortDesc: 'Decorative wall paneling, acoustic fluted louvers, customized mirrors, accent light fixtures, and bespoke aesthetic details.',
    fullDesc: 'Elevating interiors with refined decorative finishes. We craft charcoal wall louvers, customized brass inlays, CNC cut jali partitions, backlit LED profile mirrors, and designer hardware to deliver a sophisticated ambience.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '1 Year Installation Warranty',
      priceNotes: 'Tailored as per selected paneling material (WPC, Charcoal, Veneer, PU).'
    },
    features: [
      'WPC & Charcoal Fluted Louvers Installation',
      'Backlit Ambient LED Profile Strips & Accent Fixtures',
      'Designer Mirrors & CNC Decorative Partitions',
      'Bespoke Wall Molding & Trim Paneling'
    ],
    workIncluded: [
      'Surface measurement and design layout framing',
      'Precision cutting and high-bond polymer mounting',
      'Concealed wiring integration for backlit accents',
      'Fine edge trims and aesthetic joint sealing'
    ],
    faqs: [
      {
        question: 'Can fluted louvers be installed on existing painted walls?',
        answer: 'Yes, our team secures mounting frames directly over existing walls using concealed fasteners and silicone adhesives without damaging structural plaster.'
      }
    ]
  },
  {
    id: 'false-ceiling',
    number: 7,
    slug: 'false-ceiling',
    title: 'False Ceiling & Architectural Lighting',
    categoryTag: 'Interior & Finishes',
    heroImage: '/assets/false-ceiling-lighting.jpg',
    shortDesc: 'Gyproc plasterboard false ceilings, POP cove lighting, acoustic grid tiles, and hidden AC ducting enclosures with laser level precision.',
    fullDesc: 'Precision false ceiling installation for modern living rooms, master bedrooms, and commercial complexes in Delhi NCR. We use rust-proof heavy GI channel framework, 12.5mm moisture-resistant gypsum boards, fiberglass joint tape, and seamless smooth punning.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '1 Year Crack-Free & Suspension Guarantee',
      priceNotes: 'Pricing depends on cove count, perimeter drops, and ceiling height.'
    },
    features: [
      'Heavy-Gauge Rust-Proof GI Suspension Framework',
      'Seamless Joint Taping (Zero Hairline Cracks Guaranteed)',
      'Indirect Warm Cove Light & Magnetic Track Recesses',
      'Moisture-Resistant Gypsum for Bathrooms & Kitchens'
    ],
    supportedBrands: ['Saint-Gobain Gyproc', 'USG Boral', 'Shera Boards', 'Philips LED', 'Havells'],
    workIncluded: [
      'Laser level marking and perimeter channel fixing',
      'Soffit cleat and ceiling section grid anchoring',
      'Board screw mounting with anti-rust fasteners',
      'Joint compound application, tape embedment, and sanding'
    ],
    faqs: [
      {
        question: 'How do you prevent cracks from forming along ceiling board joints?',
        answer: 'We use genuine Saint-Gobain fiberglass joint tape and specialized joint compounds applied in three feathering coats to absorb thermal expansion.'
      }
    ]
  },
  {
    id: 'roof-terrace',
    number: 8,
    slug: 'roof-terrace-design',
    title: 'Roof & Terrace Design',
    categoryTag: 'Civil & Exterior',
    heroImage: '/assets/terrace-pergola.jpg',
    shortDesc: 'Thermal roof insulation, cool roof tiles, rooftop pergolas, drainage gradient leveling, and solar water heating terrace layouts.',
    fullDesc: 'Transforming bare terrace slabs into protected, usable outdoor sanctuaries. Scope covers brick-bat coba slope creation, heat reflective tiles, perimeter drainage scupper pipes, durable MS/wood pergolas, and structural foundation blocks for overhead solar water heaters and water tanks.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '5 Years Terrace Weathering & Leakage Warranty',
      priceNotes: 'Quoted after surveying slab area, current slope, and planned load.'
    },
    features: [
      'Laser Slope Engineering to Prevent Rainwater Stagnation',
      'Solar Reflective Cool Roof Tiles (Reduces Interior Heat by 5–8°C)',
      'Engineered MS Pergolas with Toughened Glass or Polycarbonate',
      'Heavy Concrete Bedding for Storage Tanks & Solar Collectors'
    ],
    workIncluded: [
      'Surface cleaning and slope gradient leveling',
      'Waterproofing barrier application',
      'Cool tile or vitrified outdoor slab laying with spacer joints',
      'Pergola structure fabrication and anchoring'
    ],
    faqs: [
      {
        question: 'Can terrace design help reduce top-floor summer heat?',
        answer: 'Yes, installing solar-reflective cool roof tiles over thermal insulation drastically cuts solar heat transfer into top-floor rooms.'
      }
    ]
  },
  {
    id: 'waterproofing',
    number: 9,
    slug: 'waterproofing-solutions',
    title: 'Waterproofing Solutions',
    categoryTag: 'Civil & Exterior',
    heroImage: '/assets/waterproofing-roof.jpg',
    shortDesc: 'Elastomeric polymer coatings, crack injection grouting, terrace APP membrane laying, and non-destructive bathroom seepage repair.',
    fullDesc: 'Industrial-grade waterproofing services solving persistent water seepage and dampness across Delhi NCR. We address terrace leaks, basement water ingress, sunken bathroom slabs, exterior rain penetration, and underground water tank retention using certified chemical membranes.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '5 to 10 Years Seepage-Free Warranty (backed by pond testing)',
      priceNotes: 'Prices vary by technique (e.g. chemical coating vs APP torch-on membrane vs PU injection).'
    },
    features: [
      '72-Hour Continuous Pond Testing Validation with Written Signoff',
      'Pressure Injection Grouting for Active Concrete Honeycombs',
      'Non-Destructive Bathroom Floor Waterproofing Available',
      'High Elasticity Polymers Accommodating Slab Expansion'
    ],
    supportedBrands: ['Dr. Fixit (Pidilite)', 'Fosroc', 'Sika', 'Asian Paints SmartCare'],
    workIncluded: [
      'Mechanical grinding and cleaning of concrete slab',
      'V-groove chipping of structural cracks and polymer mortar filling',
      'Application of high-build primer and multi-coat fiber-reinforced membrane',
      'Protective cementitious plaster screed overlay'
    ],
    faqs: [
      {
        question: 'Do you provide a written warranty against water seepage?',
        answer: 'Yes, all our comprehensive terrace and sunken slab waterproofing projects come with a written multi-year warranty after pond test verification.'
      }
    ]
  },
  {
    id: 'civil-construction',
    number: 10,
    slug: 'civil-construction',
    title: 'Civil Construction Contracting',
    categoryTag: 'Civil & Exterior',
    heroImage: '/assets/civil-construction-rcc.jpg',
    shortDesc: 'Turnkey structural civil contracting: earthwork, RCC framing (footings, columns, slabs), AAC block/brick masonry, and plastering.',
    fullDesc: 'Professional civil construction subcontracting for residential townships, commercial complexes, and individual multi-storey buildings in Greater Noida, Noida, Ghaziabad, and Delhi. We manage skilled labor, shuttering, rebar fabrication, concrete testing, and on-schedule structural delivery.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: 'Free Initial Drawing & BOQ Consultation',
      warranty: 'Structural Compliance as per IS 456 & NBC Codes',
      priceNotes: 'Contracted on built-up square foot rate or detailed project itemized BOQ.'
    },
    features: [
      'Structural Framing as per Approved Architectural & MEP Drawings',
      'Steel Shuttering & Vibrator Compaction for Honeycomb-Free Concrete',
      'Cube Compression Strength Testing Protocols',
      'Strict On-Site Safety Protocols & Supervised Construction'
    ],
    supportedBrands: ['Tata Tiscon', 'Jindal Steel', 'UltraTech Cement', 'Ambuja', 'ACC'],
    workIncluded: [
      'Excavation, anti-termite treatment, and PCC base',
      'Rebar cutting, bending, tying, and shuttering erection',
      'Ready-mix or site-mixed concrete pouring with vibrators',
      'Brick/AAC block masonry and internal/external double-coat plaster'
    ],
    faqs: [
      {
        question: 'Do you take both labour-only and labour-with-material civil contracts?',
        answer: 'Yes, we provide flexible subcontract models: Labour-Only with client-supplied materials, or Turnkey (Labour + Branded Raw Materials).'
      }
    ]
  },
  {
    id: 'carpentry',
    number: 11,
    slug: 'carpentry-woodwork',
    title: 'Carpentry & Modular Woodwork',
    categoryTag: 'Interior & Finishes',
    heroImage: '/assets/modular-kitchen.jpg',
    shortDesc: 'Custom modular kitchens, floor-to-ceiling wardrobes, bathroom vanity cabinets, solid wooden doors, and acoustic wall cladding.',
    fullDesc: 'High-precision interior joinery and woodwork. We craft waterproof HDHMR modular kitchens with soft-close Blum/Hettich hardware, sleek acrylic/laminate shutters, walk-in closets with integrated lighting, solid teakwood entrance frames, and flush doors.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '5 Years Termite & Delamination Warranty on Boards',
      priceNotes: 'Calculated per square foot of carcass area and selected shutter finish (Laminate, Acrylic, PU, Veneer).'
    },
    features: [
      'High-Density High Moisture Resistant (HDHMR) Action TESA Boards',
      'Soft-Close Telescopic Drawers & Concealed Hinges (Tested to 50,000 Cycles)',
      'Factory-Edge Banding with Hot-Melt Adhesive',
      'Modular Kitchen Layouts (L-Shape, U-Shape, Parallel & Island)'
    ],
    supportedBrands: ['Hettich', 'Hafele', 'Blum', 'Action TESA', 'CenturyPly', 'Greenply'],
    workIncluded: [
      'Laser site measurement and modular 3D layout drawing',
      'Precision machine carcass cutting and edge banding',
      'Hardware mounting and drawer runner alignment',
      'On-site installation and shutter alignment'
    ],
    faqs: [
      {
        question: 'What boards do you use for bathroom vanity and kitchen sink areas?',
        answer: 'We exclusively use Action TESA Boilo / HDHMR or calibrated marine-grade plywood (IS 710) designed for continuous water resistance.'
      }
    ]
  },
  {
    id: 'flooring',
    number: 12,
    slug: 'flooring-contractor',
    title: 'Luxury Flooring & Marble Polishing',
    categoryTag: 'Civil & Exterior',
    heroImage: '/assets/flooring-marble.jpg',
    shortDesc: 'Italian marble laying, mirror diamond polishing, granite staircases, engineered wooden flooring, and heavy-duty industrial epoxy.',
    fullDesc: 'Comprehensive commercial and residential flooring services. We specialize in Italian marble paper-joint laying with white cement adhesive, silicate crystallization polishing, outdoor cobblestone pavers, and high-abrasion epoxy coatings for basement parking and industrial workshops.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: '₹199 (100% Adjusted against project bill)',
      warranty: '1 Year Mirror Shine & Leveling Warranty',
      priceNotes: 'Rates structured based on stone type, slab thickness, and required polish grits.'
    },
    features: [
      'Italian Marble Precision Paper-Joint Laying',
      'Silicate & Diamond Pad 7-Stage Mirror Shine Polishing',
      'Granite Steps with Anti-Slip Bullnosing & Grooving',
      'Seamless Self-Leveling Industrial Epoxy Floors'
    ],
    supportedBrands: ['Klindex', 'Tenax', 'Bostik', 'Pidilite Epoxy', 'Kajaria'],
    workIncluded: [
      'Base slab leveling and mortar bed leveling',
      'Stone dry layout matching and chemical fixing',
      'Diamond grinding up to 3000 grit for mirror finish',
      'Silicate sealer crystallization and anti-stain buffing'
    ],
    faqs: [
      {
        question: 'Can you restore old dull marble floors without replacing them?',
        answer: 'Yes, our 7-stage diamond grinding and crystallization process removes surface scratches and restores high gloss on existing marble.'
      }
    ]
  },
  {
    id: 'complete-renovation',
    number: 13,
    slug: 'complete-renovation',
    title: 'Complete Home & Office Renovation',
    categoryTag: 'Turnkey Packages',
    heroImage: '/assets/renovation-after.jpg',
    shortDesc: 'Full turnkey house, villa, and commercial renovations from structural demolition and MEP overhaul to premium interior delivery.',
    fullDesc: 'The ultimate turnkey solution for homeowners and businesses in Noida, Greater Noida, Ghaziabad, and Delhi seeking a complete transformation. We coordinate all 14 trades under dedicated site engineers—handling demolition, debris disposal, electrical rewiring, shaft plumbing, false ceiling, painting, modular kitchen, and luxury bathrooms.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: 'Free On-Site Renovation Consultation & BOQ Estimation',
      warranty: '1 Year Comprehensive Project Workmanship Warranty',
      priceNotes: 'Detailed BOQ itemized quotation provided after site inspection and scope mapping.'
    },
    features: [
      'Single Point of Contact for All Trades (Zero Subcontractor Chaos)',
      'Milestone-Linked Payments with Daily WhatsApp Progress Reports',
      'Strict Timelines with Penalty-Backed Delivery Commitments',
      'Dust-Control Demolition & Licensed Debris Disposal'
    ],
    workIncluded: [
      'Structural safety survey and demolition of unwanted partitions',
      'Complete MEP renewal (fresh plumbing & concealed electrical)',
      'Flooring, bathroom, and kitchen tiling transformation',
      'False ceiling, modular carpentry, and luxury painting handover'
    ],
    faqs: [
      {
        question: 'Do we need to hire separate plumbers, painters, and carpenters?',
        answer: 'No. With MA Enterprises Complete Renovation, our in-house master craftsmen and site supervisors manage all trades under one single contract.'
      }
    ]
  },
  {
    id: 'residential-construction',
    number: 14,
    slug: 'residential-construction',
    title: 'Residential Construction Services',
    categoryTag: 'Turnkey Packages',
    heroImage: '/assets/luxury-villa-hero.jpg',
    shortDesc: 'Turnkey building of custom luxury villas, individual bungalows, and multi-storey builder floors from soil excavation to final occupancy.',
    fullDesc: 'Delivering dream homes for plot owners across Delhi NCR. We combine modern structural engineering with architectural elegance—managing foundation footings, boundary walls, earthquake-resistant RCC frame structures, waterproofing, designer elevations, and turnkey interior fitouts.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: 'Free Architectural & Structural Estimate Consultation',
      warranty: '10 Years Structural RCC Framework Warranty',
      priceNotes: 'Packaged based on built-up area and chosen finish level (Standard, Premium, Ultra-Luxury).'
    },
    features: [
      'Earthquake Resistant (Zone IV/V) Structural Engineering',
      'Architectural 3D Elevation Modeling & Structural Drawings',
      'Strict Building Bye-Laws & Floor Area Ratio (FAR) Compliance',
      'Comprehensive Handover with All MEP Testing Certifications'
    ],
    workIncluded: [
      'Excavation, footing casting, and plinth beam erection',
      'Column, beam, and slab casting with certified concrete',
      'Brick masonry, internal/external double plastering',
      'Full turnkey finishes including doors, windows, and paint'
    ],
    faqs: [
      {
        question: 'How long does it take to construct an individual 3-storey bungalow?',
        answer: 'Typically 9 to 12 months from excavation to turnkey interior handover, depending on weather and architectural complexity.'
      }
    ]
  },
  {
    id: 'commercial-construction',
    number: 15,
    slug: 'commercial-construction',
    title: 'Commercial Construction & Retail Fitouts',
    categoryTag: 'Turnkey Packages',
    heroImage: '/assets/commercial-office.jpg',
    shortDesc: 'Civil construction and turnkey interior fitouts for commercial complexes, corporate offices, retail showrooms, and institutional buildings.',
    fullDesc: 'Commercial construction contracting delivering high-traffic durability, strict fire-safety compliance, and rapid execution. Services include heavy commercial RCC structures, industrial epoxy flooring, wet riser hydrant networks, acoustic grid false ceilings, and corporate office glass partitions.',
    pricing: {
      startingPrice: 'Available after site inspection / BOQ',
      labourRate: 'Available after site inspection / BOQ',
      turnkeyRate: 'Available after site inspection / BOQ',
      inspectionVisit: 'Free Tender & Commercial BOQ Review',
      warranty: 'Commercial Project Handover Warranty & NBC Compliance',
      priceNotes: 'Contracted via formal commercial BOQs, item-rate tenders, or cost-plus subcontract models.'
    },
    features: [
      'NBC (National Building Code) & NFPA Life Safety Compliance',
      'Heavy-Duty MEP Infrastructure (Pump Rooms, Sub-Stations, Fire Lines)',
      'Acoustic Office Partitions & Fire-Rated Door Assemblies',
      'Rapid Turnaround Execution to Minimize Commercial Downtime'
    ],
    workIncluded: [
      'Tender drawing review and material submittals',
      'Civil structure execution, industrial flooring, and MEP risers',
      'Commercial fire fighting and electrical distribution setup',
      'Final authority inspection readiness and handover'
    ],
    faqs: [
      {
        question: 'Do you manage commercial fire fighting and pump room installations?',
        answer: 'Yes, we have deep subcontracting expertise in commercial wet risers, sprinkler matrices, booster pump manifolds, and fire brigade breeching inlets.'
      }
    ]
  }
];
