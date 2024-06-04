import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { OrderService } from '../../services/order.service';

const steps = ['profile', 'shipping', 'payment'];

@Component({
  selector: 'app-cart-summary',
  templateUrl: './cart-summary.component.html',
  styles: ``
})
export class CartSummaryComponent {

  private cartService: CartService = inject(CartService);
  private orderService: OrderService = inject(OrderService);
  private router: Router = inject(Router);


  get total() {
    return this.cartService.getTotal();
  }

  get itemsCount() {
    return this.cartService.getItemsCount();
  }

  get isCartPage() {
    return this.router.url === '/cart';
  }

  get isOrderFinished() {
    return this.orderService.orderForm.completedSteps === 3 && this.router.url.split('/')[2] === 'payment';
  }

  setOrder() {
    //this.orderService.setOrder();
    localStorage.setItem('completed-order', JSON.stringify(this.orderService.orderForm))
    localStorage.removeItem('order')
    localStorage.removeItem('cart')

    this.cartService.emptyCart()
    this.orderService.resetOrder()


    this.router.navigate(['/order-placed']);
  }

}
