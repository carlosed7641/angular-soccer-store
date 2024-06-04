import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-checkout-form',
  templateUrl: './checkout-form.component.html',
  styles: ``
})
export class CheckoutFormComponent {

  @Input({required: true})
  title!: string;

  @Input({required: true})
  form!: FormGroup;

  @Input({required: true})
  fields: string[] = [];

  @Output()
  submitEmitter = new EventEmitter<void>();

  private router = inject(Router);
  public previousStep: string | null = null;

  ngOnInit() {
    const path = this.router.url.split('/')[2];

    switch (path) {
      case 'profile':
       this.previousStep = 'cart';
        break;
      case 'shipping':
        this.previousStep = 'cart/profile';
        break;
    }
  }

  goToPreviuosStep() {
    this.router.navigate([`/${this.previousStep}`]);
  }


  fieldErrors(field: string): boolean {
    const control = this.form.get(field);
    if (control?.touched && control?.errors) return true;

    return false;
  }

  onSubmit() {

    if (this.form.invalid) {
      console.log('invalid form');
      this.form.markAllAsTouched();
      return;
    }


    this.submitEmitter.emit();
  }

}
