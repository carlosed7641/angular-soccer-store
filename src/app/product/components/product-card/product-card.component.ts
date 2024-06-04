import { Component, Input, inject } from '@angular/core';
import { Product } from '../../interfaces/collections.interface';
import { animate, style, transition, trigger } from '@angular/animations';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
  animations: [
    trigger('fade', [
      transition('void => active', [
        style({ opacity: 0 }),
        animate(800, style({ opacity: 1 }))
      ]),
      transition('* => void', [
        animate(8000, style({ opacity: 0 }))
      ])
    ])
  ]
})
export class ProductCardComponent {


  @Input()
  product!: Product;

  private router: Router = inject(Router);

  loadAnimationState!: string;

  loading = true;

  ngOnInit() {
    this.loadAnimationState = 'active';
  }

  redirectToProduct() {
    this.router.navigate([this.product.name, 'p', this.product.productId]);
  }

}
