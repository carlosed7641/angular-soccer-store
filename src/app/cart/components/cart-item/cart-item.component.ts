import { Component, Input, inject } from '@angular/core';
import { Cart } from '../../interfaces/cart.interfaces';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.component.html',
  styles: ``
})
export class CartItemComponent {

  @Input({ required: true })
  item!: Cart;

  private router: Router = inject(Router);
  private cartService: CartService = inject(CartService);

  redirectToProduct() {
    this.router.navigate([this.item.product.name, 'p', this.item.product.productId]);
  }

  removeItem() {
    this.cartService.removeProduct(this.item.product.productId);
  }

  updateQuantity(quantity: string) {
    this.cartService.addToCart(this.item.product, +quantity - this.item.quantity);
  }
}
