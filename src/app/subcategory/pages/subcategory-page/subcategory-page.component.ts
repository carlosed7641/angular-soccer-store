import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { of, switchMap } from 'rxjs';
import { SubcategoriesService, Subcategory } from '../../../shared/services/subcategories.service';
import { ProductModule } from '../../../product/product.module';
import { Product } from '../../../product/interfaces/collections.interface';

export interface ProductResponse {
  total: number;
  products: Product[];
}

const cachedProducts: { [key: string]: ProductResponse | null } = {}

@Component({
  standalone: true,
  imports: [ProductModule],
  templateUrl: './subcategory-page.component.html',
  styleUrl: './subcategory-page.component.css'
})
export class SubcategoryPageComponent {

private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
private subcategoriesService: SubcategoriesService = inject(SubcategoriesService);
public products: ProductResponse | null = null;
public subcategory!: string;


ngOnInit() {
  // console.log('SubcategoryPageComponent initialized', cachedProducts);
  this.activatedRoute.params
  .pipe(
   switchMap(({subcategory}) => {
    if (cachedProducts[subcategory]) {
      this.products = cachedProducts[subcategory];
      return of(null);
    }
    this.subcategory = subcategory;
    return this.subcategoriesService.getProductBySubcategory(subcategory)
   }
  ))
  .subscribe(products => {
    if (products) {
      cachedProducts[this.subcategory] = products;
      this.products = products;
    }
  })

}

}
