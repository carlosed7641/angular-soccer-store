import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './shared/pages/home-page/home-page.component';
import { OrderPlacedGuard } from './order-placed/guards/order-placede.guard';

const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
  },
  {
    path: ':subcategory',
    loadComponent: () => import('./subcategory/pages/subcategory-page/subcategory-page.component').then(m => m.SubcategoryPageComponent)
  },
  {
    path: ':name/p/:productId',
    loadChildren: () => import('./product/product.module').then(m => m.ProductModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./cart/cart.module').then(m => m.CartModule)
  },
  {
    path: 'order-placed',
    canActivate: [OrderPlacedGuard],
    loadComponent: ()=> import('./order-placed/pages/order-placed/order-placed.component').then(m => m.OrderPlacedComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
