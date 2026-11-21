export type ServiceCategoryId =
  | 'tile-installation'
  | 'painting'
  | 'electrical'
  | 'plumbing'
  | 'interior-design'
  | 'home-decor'
  | 'false-ceiling'
  | 'roof-terrace'
  | 'waterproofing'
  | 'civil-construction'
  | 'carpentry'
  | 'flooring'
  | 'complete-renovation'
  | 'residential-construction'
  | 'commercial-construction';

export interface RateCard {
  startingPrice: string;
  labourRate: string;
  turnkeyRate: string;
  inspectionVisit: string;
  warranty: string;
  priceNotes?: string;
}

export interface PlumbingSubService {
  id: number;
  title: string;
  tag: string;
  img: string;
  desc: string;
  pricing: {
    starting: string;
    labour: string;
    turnkey: string;
    visit: string;
    warranty: string;
  };
  specs: Record<string, string>;
}

export interface ServiceItem {
  id: ServiceCategoryId;
  number: number;
  slug: string;
  title: string;
  categoryTag: string;
  heroImage: string;
  shortDesc: string;
  fullDesc: string;
  pricing: RateCard;
  features: string[];
  supportedBrands?: string[];
  subServices?: PlumbingSubService[];
  workIncluded: string[];
  faqs: { question: string; answer: string }[];
}
