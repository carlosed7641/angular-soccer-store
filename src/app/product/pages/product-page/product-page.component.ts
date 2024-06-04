import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { switchMap } from 'rxjs';
import { Product } from '../../interfaces/products.interface';
import { CartService } from '../../../cart/services/cart.service';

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


   ngOnInit() {
    this.activatedRoute.params
    .pipe(
      switchMap(({ productId }) => this.productService.getProductById(productId))
    ).subscribe((product) => {
      if (!product) {
        this.router.navigate(['/']);
      }

      this.product = product;
      this.loading = false;

    });
  }

  addToCart(quantity: string) {
    this.cartService.addToCart(this.product!, Number(quantity));
  }
}
