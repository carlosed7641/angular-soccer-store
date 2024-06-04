import { Cart } from "./cart.interfaces";

export interface Profile {
  firstName: string;
  lastName: string;
  email: string;
}

export interface Shipping {
  address: string;
  city: string;
  state: string;
}

export interface Payment {
  paymentMethod: string;
}

export interface Order {
  orderId: string;
  completedSteps: number;
  profile: Profile;
  shipping: Shipping;
  payment: Payment;
  items: Cart[];
  total: number;
}
