import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OrderService } from '../../services/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styles: ``
})
export class ProfilePageComponent implements OnInit {

    private fb: FormBuilder = inject(FormBuilder);
    private orderService: OrderService = inject(OrderService);
    private router: Router = inject(Router);

    public fields: string[] = []

    public profileForm: FormGroup = this.fb.group({
        firstName: [this.orderService.orderForm.profile.firstName, [Validators.required, Validators.minLength(3)]],
        lastName: [this.orderService.orderForm.profile.lastName, [Validators.required, Validators.minLength(3)]],
        email: [this.orderService.orderForm.profile.email, [Validators.required, Validators.email]]
    });

    ngOnInit(): void {
      this.fields = Object.keys(this.profileForm.controls);
    }

    onSubmit() {

        this.orderService.profile = this.profileForm.value;

        if (this.orderService.orderForm.completedSteps < 1) {
          this.orderService.completedSteps = 1;
        }
        this.router.navigate(['/cart/shipping']);
    }

}
