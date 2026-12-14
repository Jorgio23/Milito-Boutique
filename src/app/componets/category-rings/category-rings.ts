import { Component, input, output } from '@angular/core';
import type { ProductTone } from '../../data/products';

export interface CategoryRing {
  name: string;
  count: number;
  tone: ProductTone;
  /** Foto que se ve dentro del aro. */
  image?: string;
}

@Component({
  selector: 'app-category-rings',
  styleUrl: './category-rings.scss',
  templateUrl: './category-rings.html',
})
export class CategoryRings {
  readonly categories = input.required<CategoryRing[]>();
  /** Se emite con el nombre de la categoría que la persona toca. */
  readonly chosen = output<string>();
}
