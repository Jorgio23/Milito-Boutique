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

    const expected = PRODUCTS.filter((p) => p.category === chip.textContent?.trim()).length;
    expect(el.querySelectorAll('app-product-card').length).toBe(expected);
  });
});
