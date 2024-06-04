export interface Collection {
  title: string;
  products: Product[];
  collectionId: string;
  id: string;
}

export interface Product {
  name: string;
  status: boolean;
  subcategory: string;
  image: string;
  brand: string;
  reference: string;
  sellingPrice: number;
  listPrice: number;
  stock: number;
  description: null;
  productId: string;
}
