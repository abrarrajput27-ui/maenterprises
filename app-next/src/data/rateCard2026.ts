import { SingleRateItem, VisitChargeItem } from '../types/service';

export const visitAndInspectionCharges: VisitChargeItem[] = [
  {
    id: 'visit-normal',
    title: 'Normal Site Visit',
    price: '₹1,000',
    description: 'On-site technician visit for general physical site assessment, scope inspection, and preliminary estimation.',
    badge: 'Standard',
    image: '/assets/hero-plumber-hd.jpg'
  },
  {
    id: 'visit-plumbing',
    title: 'Plumbing Site Inspection',
    price: '₹1,500',
    description: 'Specialized plumbing engineering inspection, water pressure line diagnostics, fixture assessment, and spot scope estimation.',
    badge: 'Plumbing',
    image: '/assets/hd-pressure-test.jpg'
  },
  {
    id: 'visit-electrical',
    title: 'Electrical Site Inspection',
    price: '₹1,500',
    description: 'Certified electrical assessment, distribution board (DB) inspection, wiring health check, and circuit load evaluation.',
    badge: 'Electrical',
    image: '/assets/electrician-service-hd.jpg'
  },
  {
    id: 'visit-combined',
    title: 'Plumbing + Electrical Inspection',
    price: '₹2,500',
    description: 'Comprehensive dual-specialization inspection covering full MEP diagnostics for homes, apartments, villas, or commercial units.',
    badge: 'Dual Specialization',
    image: '/assets/about-building-hd.jpg'
  },
  {
    id: 'visit-leakage',
    title: 'Leakage Inspection',
    price: '₹2,000',
    description: 'Diagnostic seepage and hidden pipe leakage investigation using pressure testing and water supply line diagnostics.',
    badge: 'Diagnostic',
    image: '/assets/hd-leak-repair.jpg'
  },
  {
    id: 'visit-emergency',
    title: 'Emergency Visit',
    price: '₹3,000',
    description: 'Paid priority breakdown response for critical water pipe bursts or electrical failure. (Paid visit type; subject to technician dispatch availability).',
    badge: 'Priority Dispatch',
    image: '/assets/electrical-breaker-box.jpg',
    notes: 'Paid priority visit type. Does not imply 24/7 or guaranteed response time.'
  },
  {
    id: 'visit-detailed-estimate',
    title: 'Detailed Site Inspection + Estimate',
    price: '₹3,500',
    description: 'Comprehensive physical measurement, line drawings/BOQ preparation, and itemized quotation for full flat/villa projects.',
    badge: 'Comprehensive',
    image: '/assets/hd-labour-material.jpg'
  },
  {
    id: 'visit-outstation',
    title: 'Outstation Site Visit',
    price: 'Starting ₹5,000',
    description: 'Specialized technical survey outside the standard Noida, Greater Noida, and Ghaziabad corridor. Distance-based logistics apply.',
    image: '/assets/hd-building-plumbing.jpg',
    notes: 'Starting price varies based on travel distance and travel duration.'
  }
];

export interface ContractorIndicativeRate {
  id: string;
  name: string;
  rateRange: string;
  unit: string;
  category: string;
  description: string;
  image: string;
  badge?: string;
}

export const contractorIndicativeRates: ContractorIndicativeRate[] = [
  {
    id: 'indicative-plumbing-point',
    name: 'Plumbing Point',
    rateRange: '₹700 – 1,200',
    unit: 'Per Point',
    category: 'Plumbing Work',
    description: 'Hot & cold CPVC/UPVC water supply point installation with pressure-tested concealment in wall chase.',
    image: '/assets/contractor-plumbing-work.jpg',
    badge: 'Standard'
  },
  {
    id: 'indicative-bathroom-plumbing',
    name: 'Bathroom Plumbing',
    rateRange: '₹15,000 – 25,000',
    unit: 'Per Bath',
    category: 'Plumbing Work',
    description: 'Complete turnkey bathroom plumbing including sanitaryware, concealed diverters, WC cistern & drainage trap.',
    image: '/assets/luxury-bathroom-suite.jpg',
    badge: 'Turnkey'
  },
  {
    id: 'indicative-sewer-pipeline',
    name: 'Sewer Pipe Line',
    rateRange: '₹350 – 650',
    unit: 'Per Meter',
    category: 'Sewer Line Work',
    description: 'Underground heavy-duty SWR sewer main line laying in excavated trench with standard gradient leveling.',
    image: '/assets/contractor-sewer-line.jpg',
    badge: 'Underground'
  },
  {
    id: 'indicative-drain-pipeline',
    name: 'Drain Pipe Line',
    rateRange: '₹350 – 650',
    unit: 'Per Meter',
    category: 'Drain Line Work',
    description: 'Storm water, surface runoff and grey water drain pipeline laying with watertight joint connections.',
    image: '/assets/contractor-drain-line.jpg',
    badge: 'Drainage'
  },
  {
    id: 'indicative-water-pipeline',
    name: 'Water Pipeline',
    rateRange: '₹250 – 450',
    unit: 'Per Meter',
    category: 'Water Pipeline Work',
    description: 'Main incoming and distribution water supply pipeline laying in trench with hydrostatic pressure testing.',
    image: '/assets/contractor-water-pipeline.jpg',
    badge: 'Water Supply'
  },
  {
    id: 'indicative-brick-chamber',
    name: 'Brick Chamber',
    rateRange: '₹5,000 – 9,000',
    unit: 'Per No.',
    category: 'Brick Chamber Work',
    description: 'First-class red brick masonry inspection chamber with smooth cement plaster, benching, and cast iron / SFRC cover frame.',
    image: '/assets/contractor-brick-chamber.jpg',
    badge: 'Masonry'
  },
  {
    id: 'indicative-rcc-chamber',
    name: 'RCC Chamber',
    rateRange: '₹7,000 – 12,000',
    unit: 'Per No.',
    category: 'RCC Chamber Work',
    description: 'Reinforced cement concrete (RCC) heavy-duty inspection manhole chamber, cast-in-situ or precast with heavy traffic load rating.',
    image: '/assets/contractor-rcc-chamber.jpg',
    badge: 'Heavy Duty'
  }
];

export const contractorCoreServices = [
  {
    id: 'core-plumbing',
    title: 'Plumbing Work',
    rate: '₹700 – 1,200 / Point',
    image: '/assets/contractor-plumbing-work.jpg',
    desc: 'Sanitary fittings, diverters, commodes, vanity basins and CPVC concealed pipelines with zero-leak testing.'
  },
  {
    id: 'core-sewer',
    title: 'Sewer Line Work',
    rate: '₹350 – 650 / Meter',
    image: '/assets/contractor-sewer-line.jpg',
    desc: 'External underground sewer main pipeline trench excavation, slope leveling and connection to municipal mains.'
  },
  {
    id: 'core-drain',
    title: 'Drain Line Work',
    rate: '₹350 – 650 / Meter',
    image: '/assets/contractor-drain-line.jpg',
    desc: 'Heavy-duty storm water, rainwater harvesting and wastewater drainage trench installation.'
  },
  {
    id: 'core-rcc',
    title: 'RCC Chamber Work',
    rate: '₹7,000 – 12,000 / No.',
    image: '/assets/contractor-rcc-chamber.jpg',
    desc: 'Reinforced cement concrete heavy inspection manholes engineered for driveways, basements and commercial loads.'
  },
  {
    id: 'core-brick',
    title: 'Brick Chamber Work',
    rate: '₹5,000 – 9,000 / No.',
    image: '/assets/contractor-brick-chamber.jpg',
    desc: 'Custom brick masonry inspection pits with waterproof cement rendering, haunching and sealed cover frames.'
  },
  {
    id: 'core-water',
    title: 'Water Pipeline Work',
    rate: '₹250 – 450 / Meter',
    image: '/assets/contractor-water-pipeline.jpg',
    desc: 'External trench water pipelines, pump room rising mains, overhead tank supply and booster pressure lines.'
  },
  {
    id: 'core-electrical',
    title: 'Electrical Work',
    rate: '₹150 – 1,800 / Point',
    image: '/assets/contractor-electrical-work.jpg',
    desc: 'Certified conduit copper wiring, modular switchboards, MCB distribution board installation and earthing.'
  }
];

export const all77Services: SingleRateItem[] = [
  {
    id: 'civil-plumb-point',
    name: 'Plumbing Point Installation',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 700,
    priceFormatted: '₹700 – 1,200',
    unit: 'Per Point',
    description: 'Hot & cold CPVC/UPVC water supply point installation with pressure-tested concealment in wall chase.',
    image: '/assets/contractor-plumbing-work.jpg'
  },
  {
    id: 'civil-sewer-line',
    name: 'Sewer Pipe Line Installation',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 350,
    priceFormatted: '₹350 – 650',
    unit: 'Per Meter',
    description: 'Underground heavy-duty SWR sewer main line laying in excavated trench with standard gradient leveling.',
    image: '/assets/contractor-sewer-line.jpg'
  },
  {
    id: 'civil-drain-line',
    name: 'Drain Pipe Line Work',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 350,
    priceFormatted: '₹350 – 650',
    unit: 'Per Meter',
    description: 'Storm water, surface runoff and grey water drain pipeline laying with watertight joint connections.',
    image: '/assets/contractor-drain-line.jpg'
  },
  {
    id: 'civil-water-pipeline',
    name: 'Water Pipeline Work',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 250,
    priceFormatted: '₹250 – 450',
    unit: 'Per Meter',
    description: 'Main incoming and distribution water supply pipeline laying in trench with hydrostatic pressure testing.',
    image: '/assets/contractor-water-pipeline.jpg'
  },
  {
    id: 'civil-brick-chamber',
    name: 'Brick Chamber Masonry Work',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 5000,
    priceFormatted: '₹5,000 – 9,000',
    unit: 'Per No.',
    description: 'First-class red brick masonry inspection chamber with smooth cement plaster, benching, and cover frame.',
    image: '/assets/contractor-brick-chamber.jpg'
  },
  {
    id: 'civil-rcc-chamber',
    name: 'RCC Chamber Work (Heavy Duty)',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 7000,
    priceFormatted: '₹7,000 – 12,000',
    unit: 'Per No.',
    description: 'Precast or cast-in-situ reinforced cement concrete inspection chamber engineered for heavy traffic.',
    image: '/assets/contractor-rcc-chamber.jpg'
  },
  {
    id: 'civil-bathroom-turnkey',
    name: 'Bathroom Plumbing (Turnkey)',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 15000,
    priceFormatted: '₹15,000 – 25,000',
    unit: 'Per Bath',
    description: 'Complete turnkey bathroom plumbing including sanitaryware, concealed diverters, WC cistern & drainage trap.',
    image: '/assets/luxury-bathroom-suite.jpg'
  },
  {
    id: 'plumb-bath-sada',
    name: 'Bathroom Sada Fitting',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 8000,
    priceFormatted: '₹8,000',
    unit: 'starting price',
    description: 'Standard bathroom sanitaryware and tap installation including bib cocks, angle valves, shower rose, and waste couplings.',
    image: '/assets/hd-sanitary-fittings.jpg'
  },
  {
    id: 'plumb-bath-premium',
    name: 'Bathroom Premium Fitting',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 12000,
    priceFormatted: '₹12,000',
    unit: 'starting price',
    description: 'Luxury bathroom fixture installation for branded concealed diverters, thermostatic mixers, rain showers, and designer counters.',
    image: '/assets/luxury-bathroom-suite.jpg'
  },
  {
    id: 'plumb-cpvc-concealed-bath',
    name: 'CPVC Concealed Bathroom Fitting',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 9000,
    priceFormatted: '₹9,000',
    unit: 'starting price',
    description: 'Complete concealed CPVC pipeline routing within wall chases for hot and cold water points, including hydrostatic pressure testing.',
    image: '/assets/hd-plumbing-pipes.jpg'
  },
  {
    id: 'plumb-shower-install',
    name: 'Shower Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Ceiling or wall-mounted shower arm, showerhead, and flange mounting with leak-proof Teflon thread sealing.',
    image: '/assets/hd-shower-diverter-clean.jpg'
  },
  {
    id: 'plumb-wall-mixer',
    name: 'Wall Mixer Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 1000,
    priceFormatted: '₹1,000',
    unit: 'starting price',
    description: 'Dual hot-cold wall mixer mounting with precision center-to-center brass crank alignment and flange fitting.',
    image: '/assets/hd-shower-diverter-clean.jpg'
  },
  {
    id: 'plumb-diverter-2in1',
    name: '2-in-1 Diverter Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Concealed 2-in-1 diverter valve installation controlling overhead shower and spout output from a single cartridge.',
    image: '/assets/hd-shower-diverter-clean.jpg'
  },
  {
    id: 'plumb-diverter-3in1',
    name: '3-in-1 Diverter Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 1800,
    priceFormatted: '₹1,800',
    unit: 'starting price',
    description: 'Concealed 3-way diverter valve setup routing flow across overhead shower, hand shower, and bath tub/bucket spout.',
    image: '/assets/hd-shower-diverter-clean.jpg'
  },
  {
    id: 'plumb-diverter-4in1',
    name: '4-in-1 Diverter Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'High-end multi-function thermostatic diverter body installation for luxury shower panels and body jets.',
    image: '/assets/hd-shower-diverter-clean.jpg'
  },
  {
    id: 'plumb-hand-shower',
    name: 'Hand Shower Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 600,
    priceFormatted: '₹600',
    unit: 'starting price',
    description: 'Wall bracket mounting, flexible chrome hose connection, and water flow test for hand shower wand.',
    image: '/assets/hd-sanitary-fittings.jpg'
  },
  {
    id: 'plumb-health-faucet',
    name: 'Health Faucet Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Bidet spray wall hook mounting, stainless steel braided hose hookup to angle valve, and trigger leak testing.',
    image: '/assets/hd-toilet-flush.jpg'
  },
  {
    id: 'plumb-geyser-install',
    name: 'Geyser Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'Heavy anchor bolt wall mounting for 10L–25L storage or instant water heaters, inlet/outlet hookup, and safety valve fitting.',
    image: '/assets/hd-solar-hotwater.jpg'
  },
  {
    id: 'plumb-geyser-conn',
    name: 'Geyser Hot-Cold Connection',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Connection of braided stainless steel connection pipes from geyser to concealed CPVC hot and cold wall ports.',
    image: '/assets/hd-solar-hotwater.jpg'
  },
  {
    id: 'plumb-angle-valve',
    name: 'Angle Valve Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 300,
    priceFormatted: '₹300',
    unit: 'starting price',
    description: 'Quarter-turn chrome brass angle cock mounting for wash basins, geysers, and flush tanks with wall flanges.',
    image: '/assets/hd-sanitary-fittings.jpg'
  },
  {
    id: 'plumb-western-wc',
    name: 'Western WC Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'Floor-mounted European water closet (EWC) alignment, wax ring/gasket seating, floor bolting, and silicone sealing.',
    image: '/assets/hd-toilet-flush.jpg'
  },
  {
    id: 'plumb-wallhung-wc',
    name: 'Wall Hung WC Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 3000,
    priceFormatted: '₹3,000',
    unit: 'starting price',
    description: 'Mounting wall-hung toilet pan on concealed chair bracket, waste pipe gasket fitting, and weight-bearing torque check.',
    image: '/assets/hd-toilet-flush.jpg'
  },
  {
    id: 'plumb-indian-wc',
    name: 'Indian WC Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 1800,
    priceFormatted: '₹1,800',
    unit: 'starting price',
    description: 'Traditional Orissa pan / squatting pan leveling, P-trap connection, bedding cement mortar base, and joint sealing.',
    image: '/assets/hd-toilet-flush.jpg'
  },
  {
    id: 'plumb-flush-tank',
    name: 'Flush Tank Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 1200,
    priceFormatted: '₹1,200',
    unit: 'starting price',
    description: 'External PVC dual-flush cistern mounting, inlet siphon valve adjustment, and overflow level calibration.',
    image: '/assets/hd-toilet-flush.jpg'
  },
  {
    id: 'plumb-flush-plate',
    name: 'Flush Plate Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Concealed cistern actuator plate calibration, pneumatic rod engagement, and front trim plate click-fit mounting.',
    image: '/assets/hd-toilet-flush.jpg'
  },
  {
    id: 'plumb-jet-spray',
    name: 'Jet Spray Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Toilet seat-mounted bidet jet nozzle positioning, internal angle cock connection, and spray pressure adjustment.',
    image: '/assets/hd-toilet-flush.jpg'
  },
  {
    id: 'plumb-toilet-accessories',
    name: 'Toilet Accessories Fitting',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Precision drilling and mounting of towel rod, soap dish, toilet paper holder, robe hook, and glass shelf set.',
    image: '/assets/hd-sanitary-fittings.jpg'
  },
  {
    id: 'plumb-kitchen-sink',
    name: 'Kitchen Sink Installation',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'Stainless steel or quartz sink mounting into granite countertop, silicone water-tight sealing, and bracket anchoring.',
    image: '/assets/hd-kitchen-sink.jpg'
  },
  {
    id: 'plumb-sink-mixer',
    name: 'Kitchen Sink Mixer Installation',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Table-mounted or wall-mounted 360-degree swivel spout sink mixer installation with hot and cold braided connections.',
    image: '/assets/hd-kitchen-sink.jpg'
  },
  {
    id: 'plumb-sink-cock',
    name: 'Sink Cock Installation',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 600,
    priceFormatted: '₹600',
    unit: 'starting price',
    description: 'Single-lever swan neck or bib-type kitchen tap installation with Teflon seating and aerator flow check.',
    image: '/assets/hd-kitchen-sink.jpg'
  },
  {
    id: 'plumb-bottle-trap',
    name: 'Bottle Trap Installation',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Odor-sealed brass or PVC bottle trap assembly connecting sink/basin waste coupling to drainage wall outlet.',
    image: '/assets/hd-wash-basin.jpg'
  },
  {
    id: 'plumb-kitchen-drain',
    name: 'Kitchen Drain Connection',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 1000,
    priceFormatted: '₹1,000',
    unit: 'starting price',
    description: 'Rigid 40mm/50mm PVC waste line routing from sink waste bowl into floor drain or kitchen vertical stack.',
    image: '/assets/hd-kitchen-sink.jpg'
  },
  {
    id: 'plumb-ro-conn',
    name: 'RO Connection',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Feed-water diverter valve tapping from inlet line, 1/4-inch push-fit tubing, and drain line clamp hookup for RO purifier.',
    image: '/assets/hd-ro-filtration.jpg'
  },
  {
    id: 'plumb-washing-conn',
    name: 'Washing Machine Connection',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Dedicated washing machine tap bib installation, inlet pressure hose coupling, and drain pipe trap insertion.',
    image: '/assets/hd-pipe-repair.jpg'
  },
  {
    id: 'plumb-cpvc-concealed-work',
    name: 'CPVC Concealed Bathroom Work',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 9000,
    priceFormatted: '₹9,000',
    unit: 'starting price',
    description: 'Wall groove chasing, CPVC SDR 11 pipe cutting, solvent welding, clamping, and complete mortar plastering.',
    image: '/assets/hd-water-supply.jpg'
  },
  {
    id: 'plumb-cpvc-kitchen',
    name: 'CPVC Kitchen Pipeline',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 4000,
    priceFormatted: '₹4,000',
    unit: 'starting price',
    description: 'Dedicated cold and hot water line routing for kitchen sink, geyser point, and water purifier supply.',
    image: '/assets/hd-plumbing-pipes.jpg'
  },
  {
    id: 'plumb-cpvc-main-supply',
    name: 'CPVC Main Supply Line',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 150,
    priceFormatted: '₹150',
    unit: 'Running Ft.',
    description: 'High-capacity main header line laying (1-inch to 1.5-inch CPVC) from terrace tank down to flat manifold valves.',
    image: '/assets/hd-pressure-test.jpg'
  },
  {
    id: 'plumb-cpvc-hot-water',
    name: 'CPVC Hot Water Line',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 150,
    priceFormatted: '₹150',
    unit: 'Running Ft.',
    description: 'Thermal-expansion grade CPVC hot water pipeline routing from geyser outlet to shower and basin mixers.',
    image: '/assets/hd-water-supply.jpg'
  },
  {
    id: 'plumb-water-tank-conn',
    name: 'Water Tank Connection',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'Tank nipple fitting, ball valve installation, air-release vent pipe, overflow line, and bottom washout drain setup.',
    image: '/assets/hd-water-tank.jpg'
  },
  {
    id: 'plumb-motor-pipeline',
    name: 'Motor Pipeline Connection',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 2500,
    priceFormatted: '₹2,500',
    unit: 'starting price',
    description: 'Suction and delivery line connection for submersible or mono-block booster pump with non-return valve (NRV).',
    image: '/assets/hd-sump-pump.jpg'
  },
  {
    id: 'plumb-valve-install',
    name: 'Valve Installation',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Full-bore brass or CPVC ball valve installation for branch isolation, maintenance shutoff, and flow control.',
    image: '/assets/hd-leak-repair.jpg'
  },
  {
    id: 'plumb-drainage-110mm',
    name: '110mm PVC Drainage',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 100,
    priceFormatted: '₹100',
    unit: 'Running Ft.',
    description: 'Heavy-duty 110mm SWR PVC soil waste pipe laying with rubber ring socket joints and galvanized wall bracket clamping.',
    image: '/assets/hd-drainage-sewer.jpg'
  },
  {
    id: 'plumb-drainage-75mm',
    name: '75mm PVC Drainage',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 80,
    priceFormatted: '₹80',
    unit: 'Running Ft.',
    description: '75mm PVC waste water drainage pipe laying for bathroom floor wastes, wash basins, and kitchen sink stacks.',
    image: '/assets/hd-drainage-sewer.jpg'
  },
  {
    id: 'plumb-drainage-50mm',
    name: '50mm PVC Drainage',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 60,
    priceFormatted: '₹60',
    unit: 'Running Ft.',
    description: '50mm PVC secondary branch pipe routing for sink drains, bathtub outlets, and washing machine waste points.',
    image: '/assets/hd-drainage-sewer.jpg'
  },
  {
    id: 'plumb-drainage-40mm',
    name: '40mm PVC Drainage',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 50,
    priceFormatted: '₹50',
    unit: 'Running Ft.',
    description: '40mm compact PVC waste pipe connection for countertop wash basin wastes and air conditioner condensate drains.',
    image: '/assets/hd-drainage-sewer.jpg'
  },
  {
    id: 'plumb-floor-trap',
    name: 'Floor Trap Installation',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Multi-inlet floor trap installation with water-seal barrier to prevent sewer gases and pest entry into bathrooms.',
    image: '/assets/hd-drainage-sewer.jpg'
  },
  {
    id: 'plumb-nahani-trap',
    name: 'Nahani Trap Installation',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Self-cleansing deep water-seal nahani trap embedding with stainless steel grating for shower and bathroom floors.',
    image: '/assets/hd-drainage-sewer.jpg'
  },
  {
    id: 'plumb-basin-waste',
    name: 'Basin Waste Connection',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Pop-up or click-clack brass waste coupling mounting into basin, washer sealing, and PVC flexible extension connection.',
    image: '/assets/hd-wash-basin-luxury.jpg'
  },
  {
    id: 'plumb-rainwater-pipe',
    name: 'Rainwater Pipe Installation',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 80,
    priceFormatted: '₹80',
    unit: 'Running Ft.',
    description: 'UV-resistant PVC rainwater downspout installation with leaf guards, balloon grates, and secure masonry holdfasts.',
    image: '/assets/hd-rainwater.jpg'
  },
  {
    id: 'plumb-pkg-bathroom',
    name: 'Complete Bathroom Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 15000,
    priceFormatted: '₹15,000',
    unit: 'starting price',
    description: 'Turnkey bathroom plumbing overhaul including CPVC hot-cold lines, drainage lines, diverter, WC, basin, and all fittings.',
    image: '/assets/luxury-bathroom-suite.jpg'
  },
  {
    id: 'plumb-pkg-toilet',
    name: 'Complete Toilet Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 8000,
    priceFormatted: '₹8,000',
    unit: 'starting price',
    description: 'Complete toilet pipeline installation including Western/Indian commode mounting, cistern connection, and jet spray line.',
    image: '/assets/hd-toilet-flush.jpg'
  },
  {
    id: 'plumb-pkg-kitchen',
    name: 'Complete Kitchen Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 7000,
    priceFormatted: '₹7,000',
    unit: 'starting price',
    description: 'Comprehensive kitchen plumbing: sink fitting, hot-cold mixer piping, RO supply line, and grease-resistant waste line.',
    image: '/assets/hd-kitchen-sink.jpg'
  },
  {
    id: 'plumb-pkg-2bhk',
    name: 'Complete 2 BHK Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 45000,
    priceFormatted: '₹45,000',
    unit: 'starting price',
    description: 'End-to-end 2 BHK flat plumbing: 2 bathrooms, 1 kitchen, balcony washing points, main line header, and pressure testing.',
    image: '/assets/hd-building-plumbing.jpg'
  },
  {
    id: 'plumb-pkg-3bhk',
    name: 'Complete 3 BHK Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 60000,
    priceFormatted: '₹60,000',
    unit: 'starting price',
    description: 'Turnkey 3 BHK plumbing execution: 3 full bathrooms, modular kitchen line, utility balcony, and individual isolation valves.',
    image: '/assets/hd-building-plumbing.jpg'
  },
  {
    id: 'plumb-pkg-4bhk',
    name: 'Complete 4 BHK Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 80000,
    priceFormatted: '₹80,000',
    unit: 'starting price',
    description: 'Complete luxury 4 BHK plumbing contracting: 4 bathrooms, powder room, kitchen, servant toilet, and dual terrace lines.',
    image: '/assets/hd-labour-material.jpg'
  },
  {
    id: 'elec-light-point',
    name: 'Light Point Installation',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Ceiling or wall light point wiring using 1.5 sq mm copper wire in concealed PVC conduit with modular switch termination.',
    image: '/assets/electrician-service-hd.jpg'
  },
  {
    id: 'elec-fan-point',
    name: 'Fan Point Installation',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 1600,
    priceFormatted: '₹1,600',
    unit: 'starting price',
    description: 'Ceiling fan point wiring including fan box anchor hookup, step regulator wiring, and safety earthing.',
    image: '/assets/electrician-service-hd.jpg'
  },
  {
    id: 'elec-6a-socket',
    name: '6A Socket Point',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 1300,
    priceFormatted: '₹1,300',
    unit: 'starting price',
    description: 'Standard 6 Ampere convenient socket point wiring for mobile chargers, table lamps, and entertainment units.',
    image: '/assets/electrical-switch-lighting.jpg'
  },
  {
    id: 'elec-16a-power-socket',
    name: '16A Power Socket Point',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 1800,
    priceFormatted: '₹1,800',
    unit: 'starting price',
    description: 'Heavy-duty 16A power socket wiring with 2.5 sq mm / 4.0 sq mm copper wire for microwaves, heaters, and irons.',
    image: '/assets/electrical-switch-lighting.jpg'
  },
  {
    id: 'elec-ac-point',
    name: 'AC Point Installation',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 2500,
    priceFormatted: '₹2,500',
    unit: 'starting price',
    description: 'Dedicated split/window AC point with 4.0 sq mm FRLS copper wire, 25A modular starter switch, and direct MCB run.',
    image: '/assets/electrical-wiring-hd.jpg'
  },
  {
    id: 'elec-geyser-point',
    name: 'Geyser Point Installation',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 2200,
    priceFormatted: '₹2,200',
    unit: 'starting price',
    description: 'Dedicated water heater power circuit with moisture-proof 16A/25A switch-socket and independent earth wire return.',
    image: '/assets/electrical-wiring-hd.jpg'
  },
  {
    id: 'elec-exhaust-point',
    name: 'Exhaust Fan Point',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Kitchen or bathroom exhaust fan electrical point wiring connected to switchboard with proper louvre clearance.',
    image: '/assets/electrician-service-hd.jpg'
  },
  {
    id: 'elec-tv-point',
    name: 'TV Point',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 1400,
    priceFormatted: '₹1,400',
    unit: 'starting price',
    description: 'Concealed coaxial RG6 / HDMI cable conduit routing and 6A power supply socket behind wall-mounted LED TV.',
    image: '/assets/electrician-service-hd.jpg'
  },
  {
    id: 'elec-door-bell-point',
    name: 'Door Bell Point',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 1000,
    priceFormatted: '₹1,000',
    unit: 'starting price',
    description: 'Main entrance bell push button wiring to internal chime bell location with 1.0 sq mm copper wire.',
    image: '/assets/electrician-service-hd.jpg'
  },
  {
    id: 'elec-twoway-switch-point',
    name: 'Two-Way Switch Point',
    category: 'Point & Appliance Installation',
    serviceType: 'electrical',
    startingPrice: 1800,
    priceFormatted: '₹1,800',
    unit: 'starting price',
    description: 'Staircase or bedside dual-control 2-way switch circuit wiring allowing light control from two independent positions.',
    image: '/assets/electrical-switch-lighting.jpg'
  },
  {
    id: 'elec-modular-switch-fitting',
    name: 'Modular Switch Replacement / Fitting',
    category: 'Modular Switches & Distribution Board',
    serviceType: 'electrical',
    startingPrice: 150,
    priceFormatted: '₹150',
    unit: 'starting price',
    description: 'Safe replacement and terminal tightening of modular 6A/16A switch mechanism onto existing plate grid.',
    image: '/assets/electrical-switch-lighting.jpg'
  },
  {
    id: 'elec-modular-socket-fitting',
    name: 'Modular Socket Fitting',
    category: 'Modular Switches & Distribution Board',
    serviceType: 'electrical',
    startingPrice: 200,
    priceFormatted: '₹200',
    unit: 'starting price',
    description: 'Installation and phase-neutral-earth polarity verification of 6A/16A child-shuttered modular socket.',
    image: '/assets/electrical-switch-lighting.jpg'
  },
  {
    id: 'elec-switch-board-fitting',
    name: 'Complete Switch Board Fitting',
    category: 'Modular Switches & Distribution Board',
    serviceType: 'electrical',
    startingPrice: 1800,
    priceFormatted: '₹1,800',
    unit: 'starting price',
    description: 'Complete assembly of 4-module to 12-module board including base plate, switches, regulators, and click-on cover plate.',
    image: '/assets/electrical-switch-lighting.jpg'
  },
  {
    id: 'elec-main-switch-install',
    name: 'Main Switch Installation',
    category: 'Modular Switches & Distribution Board',
    serviceType: 'electrical',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Heavy-duty 32A/63A double-pole or 4-pole main isolator switch mounting and meter-inlet cable termination.',
    image: '/assets/electrical-breaker-box.jpg'
  },
  {
    id: 'elec-mcb-install',
    name: 'MCB Installation',
    category: 'Modular Switches & Distribution Board',
    serviceType: 'electrical',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Single-pole (SP) or double-pole (DP) miniature circuit breaker mounting on DIN-rail with calibrated overload rating.',
    image: '/assets/electrical-breaker-box.jpg'
  },
  {
    id: 'elec-db-install',
    name: 'Distribution Board (DB) Installation',
    category: 'Modular Switches & Distribution Board',
    serviceType: 'electrical',
    startingPrice: 4000,
    priceFormatted: '₹4,000',
    unit: 'starting price',
    description: 'Concealed or surface mounting of 4-way to 12-way double-door distribution enclosure with earth busbar grounding.',
    image: '/assets/electrical-panels.jpg'
  },
  {
    id: 'elec-db-wiring-work',
    name: 'DB Wiring Work',
    category: 'Modular Switches & Distribution Board',
    serviceType: 'electrical',
    startingPrice: 2500,
    priceFormatted: '₹2,500',
    unit: 'starting price',
    description: 'Complete circuit segregation, comb busbar dressing, neutral link wiring, and circuit labeling inside DB.',
    image: '/assets/electrical-breaker-box.jpg'
  },
  {
    id: 'elec-led-panel-install',
    name: 'LED / Panel Light Installation',
    category: 'Lighting & Special Installation',
    serviceType: 'electrical',
    startingPrice: 350,
    priceFormatted: '₹350',
    unit: 'starting price',
    description: 'Recessed false ceiling spring clamp mounting or surface circular/square LED panel light fitting with driver connection.',
    image: '/assets/false-ceiling-lighting.jpg'
  },
  {
    id: 'elec-ceiling-fan-install',
    name: 'Ceiling Fan Installation',
    category: 'Lighting & Special Installation',
    serviceType: 'electrical',
    startingPrice: 900,
    priceFormatted: '₹900',
    unit: 'starting price',
    description: 'Downrod assembly, blade pitch balance, shackle bolt safety pin locking, and speed regulator test run.',
    image: '/assets/electrician-service-hd.jpg'
  },
  {
    id: 'elec-exhaust-fan-install',
    name: 'Exhaust Fan Installation',
    category: 'Lighting & Special Installation',
    serviceType: 'electrical',
    startingPrice: 700,
    priceFormatted: '₹700',
    unit: 'starting price',
    description: 'Wall or window circular opening exhaust fan mounting, vibration-free tightening, and safety grill fitting.',
    image: '/assets/electrician-service-hd.jpg'
  },
  {
    id: 'elec-fancy-light-install',
    name: 'Fancy Light Installation',
    category: 'Lighting & Special Installation',
    serviceType: 'electrical',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Designer wall sconce, picture light, or bracket light mounting with concealed wiring and level alignment.',
    image: '/assets/false-ceiling-lighting.jpg'
  },
  {
    id: 'elec-chandelier-install',
    name: 'Chandelier Installation',
    category: 'Lighting & Special Installation',
    serviceType: 'electrical',
    startingPrice: 4000,
    priceFormatted: '₹4,000',
    unit: 'starting price',
    description: 'Heavy anchor hook installation, crystal/metal frame suspension, multi-bulb wiring, and weight load verification.',
    image: '/assets/false-ceiling-lighting.jpg'
  },
  {
    id: 'elec-decorative-ceiling-work',
    name: 'Decorative Ceiling Light Work',
    category: 'Lighting & Special Installation',
    serviceType: 'electrical',
    startingPrice: 2500,
    priceFormatted: '₹2,500',
    unit: 'starting price',
    description: 'Concealed LED strip / COB warm white cove light laying inside POP false ceiling grooves with driver hookup.',
    image: '/assets/false-ceiling-lighting.jpg'
  },
  {
    id: 'elec-mirror-light-install',
    name: 'Mirror Light Installation',
    category: 'Lighting & Special Installation',
    serviceType: 'electrical',
    startingPrice: 600,
    priceFormatted: '₹600',
    unit: 'starting price',
    description: 'Bathroom vanity mirror top or backlit LED mirror electrical connection with waterproof junction enclosure.',
    image: '/assets/false-ceiling-lighting.jpg'
  },
  {
    id: 'elec-conduit-pipe-work',
    name: 'Conduit Pipe Work',
    category: 'Wiring & Electrical Services',
    serviceType: 'electrical',
    startingPrice: 80,
    priceFormatted: '₹80',
    unit: 'Running Ft.',
    description: 'Wall groove chasing, heavy-duty medium mechanical stress PVC conduit pipe embedding, and GI junction box fixing.',
    image: '/assets/electrical-earthing-conduit.jpg'
  },
  {
    id: 'elec-cable-laying',
    name: 'Electrical Cable Laying',
    category: 'Wiring & Electrical Services',
    serviceType: 'electrical',
    startingPrice: 100,
    priceFormatted: '₹100',
    unit: 'Running Ft.',
    description: 'Multi-strand flame-retardant low-smoke (FRLS) copper wire pulling through conduits using nylon fish tape.',
    image: '/assets/electrical-wiring-hd.jpg'
  },
  {
    id: 'elec-earthing-work',
    name: 'Earthing Work',
    category: 'Wiring & Electrical Services',
    serviceType: 'electrical',
    startingPrice: 4500,
    priceFormatted: '₹4,500',
    unit: 'starting price',
    description: 'Chemical earthing electrode pit excavation, carbon backfill compound treatment, and copper earth strip bonding to IS 3043.',
    image: '/assets/electrical-earthing-conduit.jpg'
  },
  {
    id: 'elec-testing-checking',
    name: 'Electrical Testing & Checking',
    category: 'Wiring & Electrical Services',
    serviceType: 'electrical',
    startingPrice: 3000,
    priceFormatted: '₹3,000',
    unit: 'starting price',
    description: 'Megger insulation resistance testing, loop impedance check, neutral leakage detection, and voltage stability check.',
    image: '/assets/about-building-hd.jpg'
  },
  {
    id: 'elec-repair-visit',
    name: 'Electrical Repair Visit',
    category: 'Wiring & Electrical Services',
    serviceType: 'electrical',
    startingPrice: 1200,
    priceFormatted: '₹1,200',
    unit: 'starting price',
    description: 'Certified electrician visit for spot diagnostic troubleshooting of tripping MCBs, sparking switchboards, or short circuits.',
    image: '/assets/electrician-service-hd.jpg'
  },
];

export const plumbingServicesList = all77Services.filter((s) => s.serviceType === 'plumbing');
export const electricalServicesList = all77Services.filter((s) => s.serviceType === 'electrical');
