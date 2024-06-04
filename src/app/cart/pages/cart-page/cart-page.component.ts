import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  templateUrl: './cart-page.component.html',
  styles: ``
})
export class CartPageComponent {

  private cartService: CartService = inject(CartService);

  get quantityItems() {
    return this.cartService.getItemsCount();
  }
}
