export interface Tour {
  id: number;
  title: string;
  price: number;
  duration: number; // хоногоор
  imageUrl: string;
}

export type SortOption = 
  | 'default' 
  | 'price-asc' 
  | 'price-desc' 
  | 'duration-asc' 
  | 'duration-desc';