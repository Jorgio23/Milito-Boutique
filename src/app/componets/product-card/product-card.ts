import { Component, computed, input, linkedSignal } from '@angular/core';
import type { Product } from '../../data/products';
import { formatPrice, orderLink } from '../../utils/order';

@Component({
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
})
export class ProductCard {
  readonly product = input.required<Product>();

  /** Talla elegida. Empieza en la primera y se reinicia si cambia la prenda. */
  protected readonly size = linkedSignal(() => this.product().sizes[0] ?? '');
  /** Precio listo para mostrar, o null si la prenda no tiene precio. */
  protected readonly price = computed(() => {
    const value = this.product().price;
    return value === undefined ? null : formatPrice(value);
  });
  protected readonly link = computed(() => orderLink(this.product(), this.size()));

  protected pick(size: string): void {
    this.size.set(size);
  }
}
