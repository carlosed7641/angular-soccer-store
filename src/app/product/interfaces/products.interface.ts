export interface ProductResponse {
  total: number;
  products: Product[];
}

export interface Product {
  name: string;
  status: boolean;
  subcategory: Category;
  image: string;
  brand: string;
  reference: string;
  sellingPrice: number;
  listPrice: number;
  stock: number;
  description?: string;
  productId: string;
  id: string;
}

export interface Category {
  _id: string;
  name: string;
}
