export interface Product {
  id: string;
  name: string;
  type: 'fertilizer' | 'pesticide' | 'herbicide' | 'fungicide';
  icon: string;
  amount: number;
  unit: 'kg' | 'L' | 'g';
  ratePerHectare: number;
  compatibleWith: string[];
  incompatibleWith: string[];
}

export interface Species {
  id: string;
  name: string;
  varieties: Variety[];
}

export interface Variety {
  id: string;
  name: string;
  recommendedProducts: string[];
  phenologicalStages: PhenologicalStage[];
}

export interface PhenologicalStage {
  id: string;
  name: string;
  recommendedProducts: string[];
}

export interface MixNote {
  id: string;
  date: string;
  location: string;
  hectares: number;
  tankCapacity: number;
  mixingRepetitions: number;
  species?: string;
  variety?: string;
  phenologicalStage?: string;
  products: Product[];
  audioNote?: string;
  textNote: string;
}