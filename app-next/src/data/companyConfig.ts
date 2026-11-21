export const companyConfig = {
  name: 'MA Enterprises',
  legalName: 'MA Enterprises Plumbing, Construction & Renovation Services',
  tagline: 'Premium Construction, Renovation, Interior & MEP Platform',
  // CONFIGURABLE: Temporary placeholder / configurable WhatsApp and Phone details
  // Can be updated instantly by changing this configuration object upon owner confirmation.
  phone: {
    primary: '+91 88009 84286',
    raw: '8800984286',
    display: '+91 88009 84286',
    callingUri: 'tel:+918800984286'
  },
  whatsapp: {
    // Configurable: Update number here upon owner's explicit confirmation
    url: 'https://wa.me/918800984286',
    number: '918800984286',
    defaultMessage: 'Namaste MA Enterprises, I am inquiring about construction, renovation, or MEP services in Delhi NCR.'
  },
  email: {
    official: 'maenterprises01@gmail.com',
    mailtoUri: 'mailto:maenterprises01@gmail.com',
    // Safeguard 6: Inactive until verified and approved by the owner
    isEmailNotificationActive: false
  },
  address: {
    headquarters: 'Begampur, Greater Noida, Uttar Pradesh 201306',
    operatingRegions: [
      'Noida (Sectors 1–168, Expressway, Greater Noida Link)',
      'Greater Noida (Pari Chowk, Knowledge Park, Noida Extension / Greater Noida West)',
      'Ghaziabad (Indirapuram, Vaishali, Vasundhara, Raj Nagar Extension, Crossings Republik)',
      'Delhi (East Delhi, South Delhi, Central / NCR Corridors)',
      'Adjoining Delhi NCR (Pilkhuwa, Hapur, Sahibabad)'
    ],
    // Explicit architectural restriction: Never target or include regions outside Delhi NCR
    prohibitedRegions: ['Non-NCR areas']
  },
  hours: {
    operating: 'Monday – Sunday: 8:00 AM – 8:00 PM',
    emergencyHelpline: '24/7 Available for emergency water leakage & electrical breakdowns'
  },
  social: {
    facebook: '#',
    instagram: '#',
    youtube: '#'
  }
} as const;
