import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OrderService } from '../../services/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shipping-page',
  templateUrl: './shipping-page.component.html',
  styles: ``
})
export class ShippingPageComponent implements OnInit {

  private fb: FormBuilder = inject(FormBuilder);
  private orderService: OrderService = inject(OrderService);
  private router: Router = inject(Router);

  public fields: string[] = []

  public shippingForm: FormGroup = this.fb.group({
      address: [this.orderService.orderForm.shipping.address, [Validators.required, Validators.minLength(5)]],
      city: [this.orderService.orderForm.shipping.city, [Validators.required, Validators.minLength(3)]],
      state: [this.orderService.orderForm.shipping.state, [Validators.required,Validators.minLength(3)]]
  });

  ngOnInit(): void {
    this.fields = Object.keys(this.shippingForm.controls);
  }

  onSubmit() {

      this.orderService.shipping = this.shippingForm.value;

      if (this.orderService.orderForm.completedSteps < 2) {
        this.orderService.completedSteps = 2;
      }
      this.router.navigate(['/cart/payment']);
  }

}
