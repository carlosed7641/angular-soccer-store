import { Product } from "../../product/interfaces/products.interface";

export interface Cart {
  product: Product;
  quantity: number;
}
