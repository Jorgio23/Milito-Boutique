import { Component, computed, signal } from '@angular/core';
import { CategoryRings, type CategoryRing } from './componets/category-rings/category-rings';
import { Hero } from './componets/hero/hero';
import { HowToOrder } from './componets/how-to-order/how-to-order';
import { ProductCard } from './componets/product-card/product-card';
import { SiteFooter } from './componets/site-footer/site-footer';
import { STORE } from './config/store';
import { PRODUCTS } from './data/products';
import { CHAT_LINK } from './utils/order';

const ALL = 'Todo';
const NAMES = [...new Set(PRODUCTS.map((p) => p.category))];

@Component({
  imports: [CategoryRings, Hero, HowToOrder, ProductCard, SiteFooter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly store = STORE;
  protected readonly chatLink = CHAT_LINK;

  /** Filtros del catálogo: "Todo" y una por categoría, cada una con su cantidad de prendas. */
  protected readonly categories = [
    { name: ALL, count: PRODUCTS.length },
    ...NAMES.map((name) => ({ name, count: PRODUCTS.filter((p) => p.category === name).length })),
  ];

  /** Los aros con foto: cada categoría muestra la primera prenda que tenga imagen. */
  protected readonly rings: CategoryRing[] = NAMES.map((name) => {
    const items = PRODUCTS.filter((p) => p.category === name);
    const cover = items.find((p) => p.image) ?? items[0];
    return { name, count: items.length, tone: cover.tone, image: cover.image };
  });

  protected readonly selected = signal(ALL);
  protected readonly visible = computed(() =>
    this.selected() === ALL ? PRODUCTS : PRODUCTS.filter((p) => p.category === this.selected()),
  );
}
