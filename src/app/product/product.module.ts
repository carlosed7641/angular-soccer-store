import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { RouterModule } from '@angular/router';
import { FeaturedBrandsComponent } from './components/featured-brands/featured-brands.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { ProductRoutingModule } from './product-routing.module';
import { FormatNamePipe } from './pipes/format-name.pipe';


@NgModule({
  declarations: [
    ProductCardComponent,
    FeaturedBrandsComponent,
    ProductPageComponent,
    FormatNamePipe
  ],
  imports: [
    CommonModule,
    RouterModule,
    ProductRoutingModule
  ],
  exports: [
    ProductCardComponent,
    FeaturedBrandsComponent,
    FormatNamePipe
  ]
})
export class ProductModule { }
