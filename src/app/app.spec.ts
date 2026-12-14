import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PRODUCTS } from './data/products';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Ropa suave para tu bebé');
  });

  it('shows every product and filters them by category', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-product-card').length).toBe(PRODUCTS.length);

    const chip = el.querySelectorAll<HTMLButtonElement>('button.filter')[1];
    chip.click();
    await fixture.whenStable();

    const expected = PRODUCTS.filter((p) => p.category === chip.dataset['category']).length;
    expect(el.querySelectorAll('app-product-card').length).toBe(expected);
    expect(el.querySelector('.catalog__count')?.textContent).toContain(String(expected));
  });

  it('shows how many items each filter holds', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const first = el.querySelector<HTMLButtonElement>('button.filter');
    expect(first?.dataset['category']).toBe('Todo');
    expect(first?.querySelector('.filter__count')?.textContent).toBe(String(PRODUCTS.length));
  });

  it('filters the catalog when a category ring is touched', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const ring = el.querySelectorAll<HTMLAnchorElement>('app-category-rings a.ring')[1];
    ring.addEventListener('click', (event) => event.preventDefault());
    const name = ring.querySelector('.ring__name')?.textContent?.trim();
    ring.click();
    await fixture.whenStable();

    const expected = PRODUCTS.filter((p) => p.category === name).length;
    expect(expected).toBeGreaterThan(0);
    expect(el.querySelectorAll('app-product-card').length).toBe(expected);
    expect(el.querySelector('button.filter--on')?.getAttribute('data-category')).toBe(name);
  });
});
