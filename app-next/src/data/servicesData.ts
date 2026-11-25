import { ServiceItem } from '../types/service';
import { plumbingServicesData } from './plumbingServicesData';

export const servicesData: ServiceItem[] = [
  {
    id: 'plumbing',
    number: 1,
    slug: 'plumbing-services',
    title: 'Plumbing & Sanitary Solutions',
    categoryTag: 'Plumbing Services',
    heroImage: '/assets/luxury-bathroom-suite.jpg',
    shortDesc: 'Premier plumbing engineering across Noida, Greater Noida, Ghaziabad & Delhi NCR. Complete bathroom fitting, CPVC water lines, PVC drainage, and full flat plumbing packages.',
    fullDesc: 'Comprehensive commercial and residential plumbing engineering adhering to National Building Code (NBC 2016) and IS 1742 standards. From concealed CPVC pipeline networks and wall-hung toilet fittings to kitchen sink connections, drainage stack routing, and full turnkey flat plumbing packages.',
    pricing: {
      startingPrice: '₹1,500 (Plumbing Inspection) / ₹800 (Fittings)',
      labourRate: 'Itemized starting rates across all 48 official plumbing categories',
      turnkeyRate: 'Complete 2 BHK (₹45,000), 3 BHK (₹60,000), 4 BHK (₹80,000)',
      inspectionVisit: '₹1,500 Plumbing Site Inspection Visit (Separate from work bill)',
      warranty: 'Workmanship & Anti-Leakage Guarantee',
      priceNotes: 'Prices are suggested customer-facing starting prices from the official 2026 Price List. Branded fittings and materials charged separately unless included in written quotation.'
    },
    features: [
      '48 Itemized Standardized Plumbing Services from 2026 Price List',
      'CPVC Concealed & Hot/Cold Supply Piping (₹150 / Running Ft.)',
      'PVC Drainage Lines 40mm to 110mm (₹50 to ₹100 / Running Ft.)',
      'Complete Flat Plumbing Packages (Bathroom, Kitchen, 2/3/4 BHK)',
      'Pressure testing and zero-seepage laser alignment'
    ],
    supportedBrands: ['Astral', 'Ashirvad', 'Supreme', 'Jaquar', 'Kohler', 'Hindware', 'Cera', 'Grohe'],
    subServices: plumbingServicesData,
    workIncluded: [
      'Bathroom and toilet sanitary fittings (wall-hung, Western, Indian WC, diverters, mixers)',
      'Kitchen sink, mixer, drain connection, RO & washing machine lines',
      'CPVC concealed bathroom/kitchen piping, water tank & motor connections',
      'PVC drainage, floor traps, nahani traps, and rainwater downspout installation'
    ],
    faqs: [
      {
        question: 'Which areas in Delhi NCR do you serve for plumbing?',
        answer: 'We provide prompt plumbing services across Noida, Greater Noida (including Noida Extension/Greater Noida West), Ghaziabad (Indirapuram, Vaishali, Raj Nagar Extension, Masuri), and Delhi NCR.'
      },
      {
        question: 'How are materials charged?',
        answer: 'Material, branded fittings, and extra civil work are charged separately at actuals unless explicitly bundled in your written quotation.'
      },
      {
        question: 'Do you offer emergency plumbing visits?',
        answer: 'Yes, emergency visits are available at ₹3,000 as a paid priority visit type for urgent pipeline leaks or water supply disruptions.'
      }
    ]
  },
  {
    id: 'electrical',
    number: 2,
    slug: 'electrical-contractor',
    title: 'Electrical Contracting & Installations',
    categoryTag: 'Electrical Services',
    heroImage: '/assets/electrical-panels.jpg',
    shortDesc: 'Certified electrical contractors in Noida, Greater Noida, Ghaziabad & Delhi NCR. Modular switch fitting, distribution boards (DB), appliance points, LED lighting, and safety earthing.',
    fullDesc: 'Expert residential and commercial electrical work adhering strictly to Indian Standards (IS 732). Services encompass full house point installations, heavy appliance lines (AC, geyser), modular switchboard dressing, MCB distribution board installation, chemical earthing pits, and diagnostic circuit testing.',
    pricing: {
      startingPrice: '₹1,500 (Electrical Inspection) / ₹150 (Switch Fitting)',
      labourRate: 'Standardized point rates starting from ₹1,000 to ₹2,500',
      turnkeyRate: 'Complete flat wiring packages available via site inspection and scope quotation',
      inspectionVisit: '₹1,500 Electrical Site Inspection Visit (Separate from work bill)',
      warranty: '1 Year Workmanship & Electrical Safety Guarantee',
      priceNotes: 'Prices are suggested customer-facing starting rates from the official 2026 Price List. Wire, switches, plates, MCBs, DB, and fixtures charged separately unless included in written quotation.'
    },
    features: [
      '29 Itemized Certified Electrical Services from 2026 Price List',
      'Appliance Point Laying (AC ₹2,500, Geyser ₹2,200, 16A Power ₹1,800)',
      'Modular Switchboards, MCB & Distribution Board (DB) Installation',
      'Decorative Lighting, Chandeliers, Panel Lights & Ceiling Fans',
      'Conduit Pipe Work (₹80/ft) & Electrical Cable Laying (₹100/ft)'
    ],
    supportedBrands: ['Havells', 'Polycab', 'Schneider Electric', 'Legrand', 'Anchor by Panasonic', 'Philips'],
    workIncluded: [
      'Light, fan, 6A, 16A, AC, and geyser point installation',
      'Modular switch replacement, complete switchboard assembly, and MCB installation',
      'LED panel light, chandelier, exhaust fan, and decorative ceiling light installation',
      'Conduit pipe routing, heavy cable laying, earthing systems, and testing'
    ],
    faqs: [
      {
        question: 'Do you provide complete flat rewiring in Noida & Greater Noida?',
        answer: 'Yes, we execute complete flat electrical wiring based on site inspection, point counting, and an itemized scope quotation.'
      },
      {
        question: 'Are switches and wires included in point installation rates?',
        answer: 'Starting rates cover professional labour and installation. Electrical wires, modular plates, switches, and fixtures are charged separately based on client brand choice (Havells, Polycab, Legrand, etc.).'
      },
      {
        question: 'What is the charge for an electrical inspection visit?',
        answer: 'Our electrical site inspection visit is ₹1,500 (or ₹1,000 for a normal site visit), which includes technician arrival, diagnostic safety assessment, and spot scope estimation. Inspection charges remain separate from the actual work bill.'
      }
    ]
  }
];
