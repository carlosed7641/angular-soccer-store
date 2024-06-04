import { inject } from '@angular/core'
import { CanActivateFn, Router } from '@angular/router'
import { CartService } from '../services/cart.service'
import { OrderService } from '../services/order.service';

export const CheckoutPaymentGuard: CanActivateFn = () => {

  const cartService = inject(CartService)
  const orderService = inject(OrderService)
  const router = inject(Router)


  if (cartService.getItemsCount() > 0 && orderService.orderForm.completedSteps >= 2) return true

  router.navigateByUrl('/cart')

  return false

}
