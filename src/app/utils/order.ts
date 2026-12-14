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

/** Enlace al chat de la tienda para quien quiere ver las prendas o preguntar algo. */
export const CHAT_LINK = whatsappLink(`Hola ${STORE.name}, quiero ver las prendas disponibles.`);

/** Enlace de pedido para una prenda y una talla. Sin precio, el mensaje lo pregunta. */
export function orderLink(product: Pick<Product, 'name' | 'price'>, size: string): string {
  const sizePart = size ? `, talla ${size}` : '';
  const hasPrice = product.price !== undefined;
  const pricePart = hasPrice ? ` (${formatPrice(product.price as number)})` : '';
  const question = hasPrice ? '¿Está disponible?' : '¿Me confirmas el precio y si está disponible?';
  return whatsappLink(`Hola ${STORE.name}, quiero pedir: ${product.name}${sizePart}${pricePart}. ${question}`);
}
