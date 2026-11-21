export type LocationSlug =
  | 'noida'
  | 'greater-noida'
  | 'ghaziabad'
  | 'delhi';

export interface LocationHub {
  slug: LocationSlug;
  city: string;
  state: string;
  region: string;
  headline: string;
  description: string;
  featuredAreas: string[];
  serviceCoverageHighlights: string[];
  faqs: { question: string; answer: string }[];
}
