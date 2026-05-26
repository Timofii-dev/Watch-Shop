export interface WatchSpecs {
  caseMaterial: string;
  caseDiameter: string;
  thickness: string;
  glass: string;
  movement: string;
  waterResistance: string;
  powerReserve: string;
  strapMaterial: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  commentEn: string;
  commentUk: string;
}

export type DialColor = 'emerald' | 'blue' | 'black' | 'skeleton';
export type CaseMaterial = 'steel' | 'rose_gold' | 'black_carbon';
export type StrapMaterial = 'steel' | 'leather' | 'rubber';

export interface Watch {
  id: string;
  name: string;
  brand: string;
  collection: string;
  price: number; // in UAH
  rating: number;
  reviewsCount: number;
  featured: boolean;
  newArrival: boolean;
  
  // Multilingual content
  taglineEn: string;
  taglineUk: string;
  descriptionEn: string;
  descriptionUk: string;
  
  // Customization options (defaults)
  defaultDial: DialColor;
  defaultCase: CaseMaterial;
  defaultStrap: StrapMaterial;
  
  // Specifications
  image: string;
  specs: WatchSpecs;
  reviews: Review[];
}

export interface CartItem {
  watch: Watch;
  quantity: number;
  selectedDial: DialColor;
  selectedCase: CaseMaterial;
  selectedStrap: StrapMaterial;
}

export type Language = 'en' | 'uk';
