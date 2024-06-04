import { inject } from '@angular/core'
import { CanActivateFn, Router } from '@angular/router'
import { CartService } from '../services/cart.service'

export const CheckoutProfileGuard: CanActivateFn = () => {

  const cartService = inject(CartService)
  const router = inject(Router)

  if (cartService.getItemsCount() > 0) return true

  router.navigateByUrl('/cart')

  return false

}
