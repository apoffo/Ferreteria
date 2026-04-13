export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  description: string;
  isPromotion?: boolean;
}

export type Category = 'Todas' | 'Herramientas' | 'Pintura' | 'Electricidad' | 'Construcción' | 'Plomería';
