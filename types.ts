export enum ServiceType {
  BOARDING = 'Перетримка',
  WALK = 'Прогулянка',
  VISIT = 'Домашній візит'
}

export enum AnimalType {
  DOG = 'Собаки',
  CAT = 'Коти'
}

export enum SortOption {
  POPULAR = 'За популярністю',
  PRICE_LOW = 'Від дешевих',
  PRICE_HIGH = 'Від дорогих',
  RATING = 'За рейтингом'
}

export interface Sitter {
  id: string;
  name: string;
  avatarUrl: string;
  city: string;
  price: number;
  rating: number;
  reviewsCount: number;
  services: ServiceType[];
  description: string;
  isVerified: boolean;
  coverImage?: string;
}

export interface FilterState {
  city: string;
  animal: AnimalType | null;
  services: ServiceType[];
  minPrice: number;
  maxPrice: number;
  weight: string | null;
  sort: SortOption;
}

export interface CityOption {
  id: string;
  name: string;
  popular?: boolean;
}