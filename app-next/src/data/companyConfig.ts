export const companyConfig = {
  name: 'MA Enterprises',
  legalName: 'MA Enterprises – Plumbing & Civil Contractor',
  contractorTitle: 'Plumbing & Civil Contractor',
  tagline: 'Build Better... Live Better... | Plumbing & Civil Contractor',
  motto: 'Your Trusted Contractor – Quality Work Our Priority',
  slogans: [
    'Build Better... Live Better...',
    'Your Trusted Contractor',
    'One Team... Multiple Solutions...',
    'Quality Work Our Priority',
    'Professional Service • Transparent Deal • Long Lasting Work'
  ],
  paymentTerms: [
    { percent: '30%', stage: 'Advance', milestone: 'Work Start', desc: 'Mobilization and initial material layout' },
    { percent: '40%', stage: 'During Work', milestone: 'Progress Phase', desc: 'Pipeline trenching, masonry/RCC casting and concealed line execution' },
    { percent: '30%', stage: 'After Completion', milestone: 'Final Handover', desc: 'Joint hydrostatic pressure testing, snag rectification and final clearance' }
  ],
  phone: {
    primary: '8800984286',
    raw: '8800984286',
    display: '8800984286',
    callingUri: 'tel:8800984286'
  },
  whatsapp: {
    url: 'https://wa.me/918800984286',
    number: '918800984286',
    display: '8800984286',
    defaultMessage: 'Hello, I would like to inquire about your professional plumbing and civil contracting services.'
  },
  email: {
    official: 'maenterprises01@gmail.com',
    mailtoUri: 'mailto:maenterprises01@gmail.com',
    isEmailNotificationActive: false
  },
  address: {
    headquarters: 'Begampur, Greater Noida, Uttar Pradesh 201306',
    workshopMasuri: 'Ghaziabad City, Masuri, Uttar Pradesh',
    operatingRegions: [
      'Ghaziabad City, Masuri (Workshop & Contracting Hub)',
      'Noida (Sectors 1–168, Expressway, Greater Noida Link)',
      'Greater Noida (Pari Chowk, Knowledge Park, Noida Extension / Greater Noida West)',
      'Ghaziabad (Indirapuram, Vaishali, Vasundhara, Raj Nagar Extension, Crossings Republik)',
      'Delhi NCR (East Delhi, South Delhi, Central / NCR Corridors)'
    ],
    prohibitedRegions: ['Non-NCR areas']
  },
  hours: {
    operating: 'Monday – Sunday: 8:00 AM – 8:00 PM',
    emergencyHelpline: 'Emergency Breakdown Visits Available (Paid Visit Type)'
  },
  colors: {
    navy: '#0B1F5C',
    blue: '#1E9BF0',
    charcoal: '#2B2B2B',
    white: '#FFFFFF',
    amberAccent: '#F59E0B'
  },
  social: {
    facebook: '#',
    instagram: '#',
    youtube: '#'
  }
} as const;
