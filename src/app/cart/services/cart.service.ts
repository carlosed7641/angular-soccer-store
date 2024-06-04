import { Injectable, inject } from '@angular/core';
import { Product } from '../../product/interfaces/products.interface';
import { Cart } from '../interfaces/cart.interfaces';
import { OrderService } from './order.service';

@Injectable({ providedIn: 'root' })
export class CartService {

  private cart: Cart[] = [];

  private orderService: OrderService = inject(OrderService);

  constructor() {
    this.loadCart();
    this.orderService.total = this.getTotal();
    this.orderService.items = this.cart;
    this.saveOrderToLocalStorage();
  }

  addToCart(product: Product, quantity: number) {

    const index = this.cart.findIndex(({ product: p }) => p.id === product.id);

    if (index !== -1) {
      this.cart[index].quantity += quantity;
      this.orderService.items = this.cart;
      this.orderService.total = this.getTotal();
      this.saveOrderToLocalStorage();
      this.saveToLocalStorage();
      return
    }

    this.cart = [...this.cart, { product, quantity }];

    this.orderService.items = this.cart;
    this.orderService.total = this.getTotal();
    this.saveOrderToLocalStorage();
    this.saveToLocalStorage();
  }

  get order() {
    return this.orderService.orderForm
  }

  getCart() {
    return this.cart;
  }

  getTotal() {
    return this.cart.reduce((acc, { product, quantity }) => acc + (product.sellingPrice * quantity), 0);
  }

  getItemsCount() {
    return this.cart.reduce((acc, { quantity }) => acc + quantity, 0);
  }

  saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  saveOrderToLocalStorage() {
    localStorage.setItem('order', JSON.stringify(this.order));
  }

  loadCart() {
    const cart = localStorage.getItem('cart');
    if (cart) {
      this.cart = JSON.parse(cart);
    }
  }

  removeProduct(productId: string) {
    this.cart = this.cart.filter(({ product }) => product.productId !== productId);

    this.orderService.items = this.cart;
    this.orderService.total = this.getTotal();
    this.saveOrderToLocalStorage();
    this.saveToLocalStorage();
  }

  emptyCart() {
    this.cart = []
  }

}
