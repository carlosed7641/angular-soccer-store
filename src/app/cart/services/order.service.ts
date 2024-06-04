import { Injectable, inject } from '@angular/core';
import { Cart } from '../interfaces/cart.interfaces';
import { Order, Profile, Shipping } from '../interfaces/order.interface';


const INITIAL_ORDER = {
  orderId: '',
  completedSteps: 0,
  profile: {
    firstName: '',
    lastName: '',
    email: ''
  },
  shipping: {
    address: '',
    city: '',
    state: ''
  },
  payment: {
    paymentMethod: ''
  },
  items: [],
  total: 0
}


@Injectable({providedIn: 'root'})
export class OrderService {

  private order: Order = INITIAL_ORDER

  constructor() {

    const order = localStorage.getItem('order');

    if (order) {
      this.order = JSON.parse(order);
    } else {
      this.orderId = String(Math.floor(Math.random() * 1000));
    }
  }

  saveToLocalStorage() {
    localStorage.setItem('order', JSON.stringify(this.order));
  }

  get orderForm() {
    return this.order;
  }

  set orderId(orderId: string) {
    this.order.orderId = orderId;
    this.saveToLocalStorage();
  }

  set items(items: Cart[]) {
    this.order.items = items;
    this.saveToLocalStorage();
  }

  set profile(profile: Profile) {
    this.order.profile = profile;
    this.saveToLocalStorage();
  }

  set completedSteps(steps: number) {
    this.order.completedSteps = steps;
    this.saveToLocalStorage();
  }

  set shipping(shipping: Shipping) {
    this.order.shipping = shipping;
    this.saveToLocalStorage();
  }

  set payment(payment: { paymentMethod: string }) {
    this.order.payment = payment;
    this.saveToLocalStorage();
  }

  set total (total: number) {
    this.order.total = total;
    this.saveToLocalStorage();
  }

  resetOrder() {
    this.order = INITIAL_ORDER
  }

}
