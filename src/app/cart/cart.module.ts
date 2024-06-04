import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartPageComponent } from './pages/cart-page/cart-page.component';
import { CartRoutingModule } from './cart-routing.module';
import { CartListComponent } from './components/cart-list/cart-list.component';
import { CartItemComponent } from './components/cart-item/cart-item.component';
import { RouterModule } from '@angular/router';
import { CartSummaryComponent } from './components/cart-summary/cart-summary.component';
import { ProfilePageComponent } from './pages/profile-page/profile-page.component';
import { CheckoutPageComponent } from './pages/checkout-page/checkout-page.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FormatFieldNamePipe } from './pipes/field-name.pipe';
import { CheckoutFormComponent } from './components/checkout-form/checkout-form.component';
import { ShippingPageComponent } from './pages/shipping-page/shipping-page.component';
import { PaymentPageComponent } from './pages/payment-page/payment-page.component';



@NgModule({
  declarations: [
    CartPageComponent,
    CartListComponent,
    CartItemComponent,
    CartSummaryComponent,
    ProfilePageComponent,
    CheckoutPageComponent,
    CheckoutFormComponent,
    FormatFieldNamePipe,
    ShippingPageComponent,
    PaymentPageComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    CartRoutingModule,
    ReactiveFormsModule
  ]
})
export class CartModule { }
