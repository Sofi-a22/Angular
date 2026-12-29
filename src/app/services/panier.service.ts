import { Injectable, signal } from '@angular/core';
import { Product } from '../product.model';

@Injectable({ providedIn: 'root' })
export class Panier {
  products = signal<Product[]>([]);

  updateProducts(product: Product) {
    this.products.update(items => [...items, product]);
  }
}