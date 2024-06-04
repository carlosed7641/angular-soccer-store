import { Injectable, inject } from '@angular/core';
import { environmnet } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { MainBanner } from '../interfaces/main-banner.interface';
import { Collection } from '../interfaces/collections.interface';
import { FeaturedBrand } from '../interfaces/featured-brands.interace';
import { Product, ProductResponse } from '../interfaces/products.interface';

@Injectable({ providedIn: 'root' })
export class ProductService {


  private readonly baseUrl = environmnet.baseUrl;
  private http = inject(HttpClient);


  getMainBanner(): Observable<MainBanner | null> {
    return this.http.get<MainBanner[]>(`${this.baseUrl}/main-banners`)
      .pipe(
        map((response) => response.length > 0 ? response[0] : null)
      )
  }

  getCollectionById(id: string): Observable<Collection | null> {

    return this.http.get<Collection[]>(`${this.baseUrl}/collections/${id}`)
      .pipe(
        map((collection) => collection.length > 0 ? collection[0] : null)
      )
  }

  getFeaturedBrands(): Observable<FeaturedBrand[]> {
    return this.http.get<FeaturedBrand[]>(`${this.baseUrl}/featured-brands`);
  }

  getProductById(id: string): Observable<Product | null> {
    return this.http.get<ProductResponse>(`${this.baseUrl}/products/search/productId/${id}`)
      .pipe(
        map((response) => response.total > 0 ? response.products[0] : null)
      )

  }

}
