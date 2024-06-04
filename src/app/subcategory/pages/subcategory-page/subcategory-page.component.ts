import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { switchMap } from 'rxjs';
import { SubcategoriesService } from '../../../shared/services/subcategories.service';
import { ProductModule } from '../../../product/product.module';
import { Product } from '../../../product/interfaces/collections.interface';

export interface ProductResponse {
  total: number;
  products: Product[];
}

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


ngOnInit() {
  this.activatedRoute.params
  .pipe(
   switchMap(({subcategory}) => this.subcategoriesService.getProductBySubcategory(subcategory)
  ))
  .subscribe(products => this.products = products)

}

}
