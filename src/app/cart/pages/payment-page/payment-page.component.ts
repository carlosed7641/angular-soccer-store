import { Component, inject } from '@angular/core';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-payment-page',
  templateUrl: './payment-page.component.html',
  styles: ``
})
export class PaymentPageComponent {

    public paymentMethods: string[] = ['Tarjeta de Crédito', 'PSE', 'Efectivo'];
    private orderService: OrderService = inject(OrderService);

    get selectedPaymentMethod() {
      return this.orderService.orderForm.payment.paymentMethod
    }

    selectPaymentMethod(paymentMethod: string) {
        this.orderService.payment = {
            paymentMethod
        }

        this.orderService.completedSteps = 3;
    }
}
