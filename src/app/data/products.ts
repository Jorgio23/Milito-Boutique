export type ProductTone = 'pink' | 'blue' | 'mint' | 'butter';

export interface Product {
  /** Identificador único, sin espacios. */
  id: string;
  name: string;
  /** Las categorías del filtro se arman solas a partir de este campo. */
  category: string;
  description: string;
  /** Precio en pesos colombianos, sin puntos. */
  price: number;
  sizes: string[];
  /** Color de fondo mientras no haya foto. */
  tone: ProductTone;
  /** Ruta de la foto dentro de la carpeta public, por ejemplo 'products/body-azul.jpg'. */
  image?: string;
  available: boolean;
}

/**
 * PRODUCTOS DE EJEMPLO.
 * Reemplázalos por las prendas reales de Milito Boutique: nombre, precio, tallas y foto.
 * Para agregar una prenda, copia un bloque y cambia sus datos.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'body-manga-larga',
    name: 'Body manga larga',
    category: 'Bodies',
    description: 'Algodón suave con broches en la entrepierna para cambiar el pañal fácil.',
    price: 28900,
    sizes: ['0-3 m', '3-6 m', '6-9 m'],
    tone: 'blue',
    available: true,
  },
  {
    id: 'conjunto-dos-piezas',
    name: 'Conjunto de dos piezas',
    category: 'Conjuntos',
    description: 'Buzo y pantalón de algodón para el día a día.',
    price: 54900,
    sizes: ['3-6 m', '6-9 m', '9-12 m'],
    tone: 'mint',
    available: true,
  },
  {
    id: 'vestido-con-lazo',
    name: 'Vestido con lazo',
    category: 'Vestidos',
    description: 'Vestido ligero con lazo en la espalda para ocasiones especiales.',
    price: 62900,
    sizes: ['6-9 m', '9-12 m', '12-18 m'],
    tone: 'pink',
    available: true,
  },
  {
    id: 'pijama-enteriza',
    name: 'Pijama enteriza',
    category: 'Pijamas',
    description: 'Enterizo de felpa suave con pies, para dormir calentito.',
    price: 47900,
    sizes: ['0-3 m', '3-6 m', '6-9 m', '9-12 m'],
    tone: 'butter',
    available: true,
  },
  {
    id: 'gorro-y-manoplas',
    name: 'Gorro y manoplas',
    category: 'Accesorios',
    description: 'Set tejido de gorro y manoplas para los días fríos.',
    price: 24900,
    sizes: ['Única'],
    tone: 'pink',
    available: true,
  },
  {
    id: 'body-manga-corta',
    name: 'Body manga corta',
    category: 'Bodies',
    description: 'Body fresco de algodón para el clima cálido.',
    price: 22900,
    sizes: ['0-3 m', '3-6 m'],
    tone: 'butter',
    available: false,
  },
];
