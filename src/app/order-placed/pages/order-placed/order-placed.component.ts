import { Component } from '@angular/core';
import { Order } from '../../../cart/interfaces/order.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-placed',
  templateUrl: './order-placed.component.html',
  standalone: true,
  imports: [CommonModule]
})
export class OrderPlacedComponent {

   public order!: Order

    ngOnInit() {
      this.order = JSON.parse(localStorage.getItem('completed-order')!);
    }
}
