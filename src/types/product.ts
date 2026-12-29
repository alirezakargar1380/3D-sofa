export type ProductSpec = { label: string; value: string };

export type ProductReview = {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  fabric: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  badge?: string;
  colors: string[];
  colorNames: string[];
  sizes: string[];
  description: string;
  specs: ProductSpec[];
  reviewsList: ProductReview[];
};
