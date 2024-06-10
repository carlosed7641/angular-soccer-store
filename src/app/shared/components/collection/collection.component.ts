import { Component, Input, OnInit, inject } from '@angular/core';
import { ProductService } from '../../../product/services/product.service';
import { Collection } from '../../../product/interfaces/collections.interface';

const cachedCollections: { [key: string]: Collection | null } = {}

@Component({
  selector: 'app-collection',
  templateUrl: './collection.component.html',
  styles: ``
})
export class CollectionComponent implements OnInit {

  @Input({ required: true })
  collectionId: string = '';

  collection: Collection | null = null;

  private productService: ProductService = inject(ProductService);

  ngOnInit(): void {

    if (cachedCollections[this.collectionId]) {
      this.collection = cachedCollections[this.collectionId];
      return;
    }

    this.productService.getCollectionById(this.collectionId)
      .subscribe(collection => {
        this.collection = collection;
        cachedCollections[this.collectionId] = this.collection;
      });
  }

}
