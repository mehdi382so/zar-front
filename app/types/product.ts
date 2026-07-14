export interface ProductAttribute {
  key: string;
  value: string;
}


export interface Product {
  code: string;
  title: string;
  description: string;
  views_count: number;
  image: string;
  attributes: ProductAttribute[];
}
