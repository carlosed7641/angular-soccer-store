import { Component, inject } from '@angular/core';
import { CartService } from '../../../cart/services/cart.service';
import { SubcategoriesService } from '../../services/subcategories.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styles: ``
})
export class HeaderComponent {

    private cartService: CartService = inject(CartService);
    private subcategoriesService: SubcategoriesService = inject(SubcategoriesService);
    public subcategories: string[] = [];

    get cartItemsCount(): number {
      return this.cartService.getItemsCount();
    }

    constructor() {
      this.subcategoriesService.getSubcategories()
      .subscribe(subcategories => {
        this.subcategories = subcategories;
      });
    }
}
