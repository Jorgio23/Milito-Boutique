import { Component, computed, signal } from '@angular/core';
import { ProductCard } from './componets/product-card/product-card';
import { STORE } from './config/store';
import { PRODUCTS } from './data/products';
import { whatsappLink } from './utils/order';

const ALL = 'Todo';

@Component({
  imports: [ProductCard],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly store = STORE;
  protected readonly categories = [ALL, ...new Set(PRODUCTS.map((p) => p.category))];
  protected readonly selected = signal(ALL);
  protected readonly visible = computed(() =>
    this.selected() === ALL ? PRODUCTS : PRODUCTS.filter((p) => p.category === this.selected()),
  );
  protected readonly chatLink = whatsappLink(`Hola ${STORE.name}, quiero ver las prendas disponibles.`);
}
