import { inject } from '@angular/core'
import { CanActivateFn, Router } from '@angular/router'

export const OrderPlacedGuard: CanActivateFn = () => {

  const router = inject(Router)

  if (localStorage.getItem('completed-order')) return true

  router.navigateByUrl('/')

  return false

}
