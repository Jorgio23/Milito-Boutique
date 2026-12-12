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
  protected readonly price = computed(() => formatPrice(this.product().price));
  protected readonly link = computed(() => orderLink(this.product(), this.size()));

  protected pick(size: string): void {
    this.size.set(size);
  }
}
