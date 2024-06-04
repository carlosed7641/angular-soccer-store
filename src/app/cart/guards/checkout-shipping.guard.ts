import { inject } from '@angular/core'
import { CanActivateFn, Router } from '@angular/router'
import { CartService } from '../services/cart.service'
import { OrderService } from '../services/order.service';

export const CheckoutShippingGuard: CanActivateFn = () => {

  const cartService = inject(CartService)
  const orderService = inject(OrderService)
  const router = inject(Router)


  if (cartService.getItemsCount() > 0 && orderService.orderForm.completedSteps >= 1) return true

  router.navigateByUrl('/cart')

  return false

}
