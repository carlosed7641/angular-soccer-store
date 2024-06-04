import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-list',
  templateUrl: './cart-list.component.html',
  styles: ``
})
export class CartListComponent {

  private cartService: CartService = inject(CartService);

  get cart() {
    return this.cartService.getCart();
  }
}
