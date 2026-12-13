import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';
import type { Product } from '../../data/products';

const product: Product = {
  id: 'body-azul',
  name: 'Body azul',
  category: 'Bodies',
  description: 'Algodón suave.',
  price: 28900,
  sizes: ['0-3 m', '3-6 m'],
  tone: 'blue',
  available: true,
};

describe('ProductCard', () => {
  let fixture: ComponentFixture<ProductCard>;

  const el = () => fixture.nativeElement as HTMLElement;
  const link = () => decodeURIComponent(el().querySelector<HTMLAnchorElement>('a.button')!.href);

  async function render(value: Product) {
    fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', value);
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProductCard] }).compileComponents();
  });

  it('asks for the first size by default and follows the size that is picked', async () => {
    await render(product);
    expect(link()).toContain('Body azul, talla 0-3 m');

    el().querySelectorAll<HTMLButtonElement>('button.size')[1].click();
    await fixture.whenStable();

    expect(link()).toContain('Body azul, talla 3-6 m');
  });

  it('asks for the price by WhatsApp and hides the sizes when the product has neither', async () => {
    await render({ ...product, price: undefined, sizes: [] });

    expect(el().textContent).toContain('Precio por WhatsApp');
    expect(el().querySelector('button.size')).toBeNull();
    expect(link()).toContain('Me confirmas el precio');
    expect(link()).not.toContain('talla');
  });

  it('does not offer an order link when the product is sold out', async () => {
    await render({ ...product, available: false });

    expect(el().querySelector('a.button')).toBeNull();
    expect(el().textContent).toContain('Agotado');
  });
});
