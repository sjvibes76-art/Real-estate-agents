export type CurrencyCode = 'USD' | 'PKR' | 'EUR' | 'GBP';
export type AreaUnit = 'Sq Ft' | 'Marla' | 'Kanal';
export type ListingStatus = 'For Sale' | 'For Rent';
export type PropertyCategory = 'Villa' | 'Penthouse' | 'Townhouse' | 'Estate' | 'Apartment' | 'Commercial';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'area-desc';

export type PageRoute =
  | 'home'
  | 'properties'
  | 'property-detail'
  | 'services'
  | 'about'
  | 'neighborhoods'
  | 'testimonials'
  | 'blog'
  | 'blog-detail'
  | 'tools'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface FloorPlanRoom {
  name: string;
  dimensions: string;
  level: 'Ground' | 'Upper';
}

export interface PropertyListing {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  status: ListingStatus;
  featured: boolean;
  isNew: boolean;
  category: PropertyCategory;
  priceUSD: number; // Base price in USD (or monthly rent if For Rent)
  neighborhood: string;
  city: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  lotSqFt?: number;
  yearBuilt: number;
  parkingSpaces: number;
  images: string[];
  description: string;
  amenities: string[];
  floorPlanRooms: FloorPlanRoom[];
  walkScore: number;
  nearbyHighlights: { label: string; distance: string }[];
  listedDate: string;
}

export interface PropertyFilters {
  query: string;
  status: 'All' | ListingStatus;
  category: 'All' | PropertyCategory;
  neighborhood: string;
  minPriceUSD: number | null;
  maxPriceUSD: number | null;
  minBedrooms: number;
  minBathrooms: number;
  minAreaSqFt: number | null;
  savedOnly: boolean;
}

export interface Neighborhood {
  id: string;
  name: string;
  city: string;
  tagline: string;
  summary: string;
  avgPriceUSD: number;
  priceTrend: string;
  avgAreaSqFt: number;
  image: string;
  amenities: string[];
  schoolRating: string;
  commuteNote: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  transactionType: string;
  propertyTitle: string;
  rating: number;
  quote: string;
  beforeAfterNote: string;
}

export interface SoldProperty {
  id: string;
  title: string;
  neighborhood: string;
  soldPriceUSD: number;
  daysOnMarket: number;
  saleToAskRatio: string;
  image: string;
  yearSold: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'Buying Tips' | 'Selling Tips' | 'Market Updates' | 'Investment Guides';
  publishedDate: string;
  readTimeMinutes: number;
  author: string;
  authorTitle: string;
  excerpt: string;
  image: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  license: string;
  specialty: string;
  experienceYears: number;
  bio: string;
  email: string;
  image?: string;
}

export interface FAQItem {
  id: string;
  category: 'Buying' | 'Selling' | 'Renting' | 'Investment';
  question: string;
  answer: string;
}
