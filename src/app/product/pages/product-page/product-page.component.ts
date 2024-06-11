import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { of, switchMap } from 'rxjs';
import { Product } from '../../interfaces/products.interface';
import { CartService } from '../../../cart/services/cart.service';

const cachedProducts: { [key: string]: Product | null } = {};

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styles: ``
})
export class ProductPageComponent implements OnInit {

   product: Product | null = null;
  loading = true;

   private router: Router = inject(Router);
   private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
   private productService: ProductService = inject(ProductService);
   private cartService: CartService = inject(CartService);
   public producId!: string;


   ngOnInit() {
    this.activatedRoute.params
    .pipe(
      switchMap(({ productId }) => {

        if (cachedProducts[productId]) {
          this.product = cachedProducts[productId];
          this.loading = false;
          return of(null);
        }
        this.producId = productId;
        return this.productService.getProductById(productId)
      })
    ).subscribe((product) => {

      if (!product && !this.product) {
        this.router.navigate(['/']);
      }

      if (!product) {
        return;
      }

      this.product = product;
      cachedProducts[this.producId] = product;
      this.loading = false;

    });
  }

  addToCart(quantity: string) {
    this.cartService.addToCart(this.product!, Number(quantity));
  }
}
