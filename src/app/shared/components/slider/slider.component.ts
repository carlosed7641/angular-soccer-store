import { Component, inject } from '@angular/core';
import { ProductService } from '../../../product/services/product.service';
import { MainBanner } from '../../../product/interfaces/main-banner.interface';

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styles: ``
})
export class SliderComponent {

  productService: ProductService = inject(ProductService);
  banner: MainBanner | null = null;

  constructor() {
    this.productService.getMainBanner()
    .subscribe((banner) => {
      this.banner = banner;
    });
  }

}
