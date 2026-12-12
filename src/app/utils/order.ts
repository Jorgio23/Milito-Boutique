import { STORE } from '../config/store';
import type { Product } from '../data/products';

const priceFormat = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

/** 28900 -> "$ 28.900" */
export function formatPrice(value: number): string {
  return priceFormat.format(value);
}

/** Enlace que abre el chat de WhatsApp de la tienda con el mensaje ya escrito. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Enlace de pedido para una prenda y una talla. */
export function orderLink(product: Pick<Product, 'name' | 'price'>, size: string): string {
  const sizePart = size ? `, talla ${size}` : '';
  const message =
    `Hola ${STORE.name}, quiero pedir: ${product.name}${sizePart} ` +
    `(${formatPrice(product.price)}). ¿Está disponible?`;
  return whatsappLink(message);
}
