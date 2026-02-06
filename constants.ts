import { AnimalType, CityOption, ServiceType, Sitter, SortOption } from './types';

export const CITIES: CityOption[] = [
  { id: 'kyiv', name: 'Київ', popular: true },
  { id: 'lviv', name: 'Львів', popular: true },
  { id: 'odesa', name: 'Одеса', popular: true },
  { id: 'dnipro', name: 'Дніпро' },
  { id: 'kharkiv', name: 'Харків' },
  { id: 'vinnytsia', name: 'Вінниця' },
];

export const MOCK_SITTERS: Sitter[] = [
  {
    id: '1',
    name: 'Олена К.',
    avatarUrl: 'https://picsum.photos/seed/sitter1/150/150',
    coverImage: 'https://picsum.photos/seed/cover1/400/200',
    city: 'Київ',
    price: 350,
    rating: 4.9,
    reviewsCount: 24,
    services: [ServiceType.BOARDING, ServiceType.WALK],
    description: 'Досвідчений кінолог, люблю активні прогулянки в парку.',
    isVerified: true,
  },
  {
    id: '2',
    name: 'Максим В.',
    avatarUrl: 'https://picsum.photos/seed/sitter2/150/150',
    city: 'Київ',
    price: 250,
    rating: 4.8,
    reviewsCount: 12,
    services: [ServiceType.WALK, ServiceType.VISIT],
    description: 'Студент ветеринар, подбаю про вашого улюбленця як про свого.',
    isVerified: false,
  },
  {
    id: '3',
    name: 'Марія І.',
    avatarUrl: 'https://picsum.photos/seed/sitter3/150/150',
    coverImage: 'https://picsum.photos/seed/cover3/400/200',
    city: 'Львів',
    price: 400,
    rating: 5.0,
    reviewsCount: 56,
    services: [ServiceType.BOARDING, ServiceType.VISIT, ServiceType.WALK],
    description: 'Живу в приватному будинку, є великий двір для ігор.',
    isVerified: true,
  },
  {
    id: '4',
    name: 'Андрій С.',
    avatarUrl: 'https://picsum.photos/seed/sitter4/150/150',
    city: 'Одеса',
    price: 200,
    rating: 4.7,
    reviewsCount: 8,
    services: [ServiceType.WALK],
    description: 'Активний, відповідальний. Маю власного лабрадора.',
    isVerified: true,
  },
  {
    id: '5',
    name: 'Вікторія П.',
    avatarUrl: 'https://picsum.photos/seed/sitter5/150/150',
    city: 'Київ',
    price: 300,
    rating: 4.9,
    reviewsCount: 31,
    services: [ServiceType.BOARDING, ServiceType.VISIT],
    description: 'Обожнюю котів! Знаю особливості догляду за сфінксами.',
    isVerified: false,
  },
  {
    id: '6',
    name: 'Дмитро К.',
    avatarUrl: 'https://picsum.photos/seed/sitter6/150/150',
    city: 'Львів',
    price: 280,
    rating: 4.6,
    reviewsCount: 15,
    services: [ServiceType.WALK, ServiceType.VISIT],
    description: 'Пунктуальний та уважний до деталей.',
    isVerified: true,
  }
];

export const INITIAL_FILTERS = {
  city: 'Київ',
  animal: AnimalType.DOG,
  services: [],
  minPrice: 100,
  maxPrice: 2000,
  weight: null,
  sort: SortOption.POPULAR
};

export const WEIGHT_OPTIONS = [
  'До 5 кг',
  '5-10 кг',
  '10-20 кг',
  '20-40 кг',
  '40+ кг'
];
