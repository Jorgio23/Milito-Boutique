import { formatPrice, orderLink, whatsappLink } from './order';

describe('order', () => {
  it('formats prices in Colombian pesos', () => {
    expect(formatPrice(28900)).toMatch(/28\.900/);
  });

  it('builds a wa.me link with the store number', () => {
    expect(whatsappLink('Hola')).toBe('https://wa.me/573238452622?text=Hola');
  });

  it('writes the product, size and price in the message', () => {
    const url = new URL(orderLink({ name: 'Body manga larga', price: 28900 }, '3-6 m'));
    const text = url.searchParams.get('text') ?? '';

    expect(url.origin + url.pathname).toBe('https://wa.me/573238452622');
    expect(text).toContain('Body manga larga');
    expect(text).toContain('talla 3-6 m');
    expect(text).toMatch(/28\.900/);
  });

  it('asks for the price when the product has none', () => {
    const url = new URL(orderLink({ name: 'Pañalera' }, ''));
    const text = url.searchParams.get('text') ?? '';

    expect(text).toContain('Pañalera');
    expect(text).not.toContain('talla');
    expect(text).toContain('Me confirmas el precio');
  });
});
