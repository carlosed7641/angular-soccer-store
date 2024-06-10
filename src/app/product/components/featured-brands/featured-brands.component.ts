import { Component, OnInit, inject } from '@angular/core';
import { FeaturedBrand } from '../../interfaces/featured-brands.interace';
import { ProductService } from '../../services/product.service';

const cachedBrands: { [key: string]: FeaturedBrand[] | null } = {}

@Component({
  selector: 'app-featured-brands',
  templateUrl: './featured-brands.component.html',
  styleUrl: './featured-brands.component.css'
})
export class FeaturedBrandsComponent implements OnInit {


  brands: FeaturedBrand[] = [];

  private productService: ProductService =  inject(ProductService);

  ngOnInit(): void {

    if (cachedBrands['featured-brands']) {
      this.brands = cachedBrands['featured-brands'];
      return;
    }
    this.productService.getFeaturedBrands()
    .subscribe(brands => {
      this.brands = brands;
      cachedBrands['featured-brands'] = this.brands;
    });
  }


}
