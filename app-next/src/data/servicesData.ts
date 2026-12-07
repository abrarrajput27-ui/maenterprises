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
  }
];
