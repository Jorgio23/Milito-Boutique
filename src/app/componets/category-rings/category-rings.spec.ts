import { TestBed } from '@angular/core/testing';
import { CategoryRings, type CategoryRing } from './category-rings';

const RINGS: CategoryRing[] = [
  { name: 'Conjuntos', count: 5, tone: 'pink', image: 'products/a.jpg' },
  { name: 'Accesorios', count: 1, tone: 'blue' },
];

describe('CategoryRings', () => {
  function setup() {
    const fixture = TestBed.createComponent(CategoryRings);
    fixture.componentRef.setInput('categories', RINGS);
    return fixture;
  }

  it('shows one link per category with its count', async () => {
    const fixture = setup();
    await fixture.whenStable();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('a.ring');
    expect(links.length).toBe(2);
    expect(links[0].textContent).toContain('Conjuntos');
    expect(links[0].textContent).toContain('5 prendas');
    expect(links[1].textContent).toContain('1 prenda');
    expect(links[1].textContent).not.toContain('1 prendas');
  });

  it('only draws a photo when the category has one', async () => {
    const fixture = setup();
    await fixture.whenStable();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('a.ring');
    expect(links[0].querySelector('img')).not.toBeNull();
    expect(links[1].querySelector('img')).toBeNull();
  });

  it('tells which category was touched', async () => {
    const fixture = setup();
    await fixture.whenStable();
    const chosen: string[] = [];
    fixture.componentInstance.chosen.subscribe((name) => chosen.push(name));
    const second = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('a.ring')[1];
    second.addEventListener('click', (event) => event.preventDefault());
    second.click();
    expect(chosen).toEqual(['Accesorios']);
  });
});
