import { Component, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Panier } from '../services/panier.service';
import { Product } from '../product.model';

@Component({
  selector: 'app-catalogue',
  imports: [ProductCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss'
})
export class Catalogue {
  panier = inject(Panier);

  products: Product[] = [
    { id: 1, name: 'Clavier', price: 200 },
    { id: 2, name: 'Souris', price: 100 }
  ];

  ajout(product: Product) {
    this.panier.updateProducts(product);
  }
}