import { Injectable, inject } from '@angular/core';
import { environmnet } from '../../../environments/environment';
import { Observable, map } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ProductResponse } from '../../subcategory/pages/subcategory-page/subcategory-page.component';

export interface Subcategory {
  name: string;
  category: Category;
  id: string;
}

export interface Category {
  _id: string;
  name: string;
}


@Injectable({ providedIn: 'root' })
export class SubcategoriesService {

  private baseUrl = environmnet.baseUrl;
  private http = inject(HttpClient);

  getSubcategories(): Observable<string[]> {
    return this.http.get<Subcategory[]>(`${this.baseUrl}/subcategories`)
      .pipe(
        map(subcategory => subcategory.map(subcategory => subcategory.name))
      )
  }

  getProductBySubcategory(name: string): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.baseUrl}/products/search/subcategory/${name}`);
  }

}
