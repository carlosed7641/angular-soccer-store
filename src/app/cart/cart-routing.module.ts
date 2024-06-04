import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CartPageComponent } from './pages/cart-page/cart-page.component';
import { ProfilePageComponent } from './pages/profile-page/profile-page.component';
import { CheckoutPageComponent } from './pages/checkout-page/checkout-page.component';
import { CheckoutProfileGuard } from './guards/checkout-profile.guard';
import { ShippingPageComponent } from './pages/shipping-page/shipping-page.component';
import { CheckoutShippingGuard } from './guards/checkout-shipping.guard';
import { PaymentPageComponent } from './pages/payment-page/payment-page.component';
import { CheckoutPaymentGuard } from './guards/checkout-payment.guard';

const routes: Routes = [
  {
    path: '',
    component: CartPageComponent,
    children: [
      {
        path: '',
        component: CheckoutPageComponent
      },
      {
        path: 'profile',
        component: ProfilePageComponent,
        canActivate: [CheckoutProfileGuard]
      },
      {
        path: 'shipping',
        component: ShippingPageComponent,
        canActivate: [CheckoutShippingGuard]
      },
      {
        path: 'payment',
        component: PaymentPageComponent,
        canActivate: [CheckoutPaymentGuard]
      },

      {
        path: '**',
        redirectTo: ''
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CartRoutingModule { }
