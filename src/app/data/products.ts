export type ProductTone = 'pink' | 'blue' | 'mint' | 'butter';

export interface Product {
  /** Identificador único, sin espacios. */
  id: string;
  name: string;
  /** Las categorías del filtro se arman solas a partir de este campo. */
  category: string;
  description: string;
  /** Precio en pesos colombianos, sin puntos. Si falta, la tienda muestra "Precio por WhatsApp". */
  price?: number;
  /** Tallas para elegir. Déjalo vacío ([]) si la talla se acuerda por WhatsApp. */
  sizes: string[];
  /** Color de fondo mientras no haya foto. */
  tone: ProductTone;
  /** Ruta de la foto dentro de la carpeta public, por ejemplo 'products/body-azul.jpg'. */
  image?: string;
  /** Etiqueta corta sobre la foto, por ejemplo 'Por encargo' o 'Nuevo'. */
  tag?: string;
  available: boolean;
}

/**
 * Prendas tomadas del catálogo de WhatsApp Business de Milito Boutique.
 * Faltan los precios y las tallas: agrégalos con `price: 59900` y `sizes: ['0-3 m', '3-6 m']`.
 * Para agregar una prenda nueva, copia un bloque y cambia sus datos.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'carters-osito-lila',
    name: "Carter's tres prendas, osito lila",
    category: 'Conjuntos',
    description: 'Conjunto de 3 piezas 100% algodón: buzo o chaqueta, body y pantalón.',
    sizes: [],
    tone: 'pink',
    image: 'products/carters-osito-lila.jpg',
    available: true,
  },
  {
    id: 'carters-chaqueta-rosada',
    name: "Carter's tres prendas, chaqueta rosada",
    category: 'Conjuntos',
    description: 'Conjunto de 3 piezas 100% algodón: buzo o chaqueta, body y pantalón.',
    sizes: [],
    tone: 'pink',
    image: 'products/carters-chaqueta-rosada.jpg',
    available: true,
  },
  {
    id: 'carters-chaqueta-azul',
    name: "Carter's tres prendas, chaqueta azul",
    category: 'Conjuntos',
    description: 'Conjunto de 3 piezas 100% algodón: buzo o chaqueta, body y pantalón.',
    sizes: [],
    tone: 'blue',
    image: 'products/carters-chaqueta-azul.jpg',
    available: true,
  },
  {
    id: 'carters-aviones',
    name: "Carter's tres prendas, aviones",
    category: 'Conjuntos',
    description: 'Conjunto de 3 piezas 100% algodón: buzo o chaqueta, body y pantalón.',
    sizes: [],
    tone: 'butter',
    image: 'products/carters-aviones.jpg',
    available: true,
  },
  {
    id: 'conjunto-chaleco-nino',
    name: 'Conjunto chaleco niño',
    category: 'Conjuntos',
    description: 'Conjunto importado de 3 piezas: chaleco, camisa manga larga y pantalón.',
    sizes: [],
    tone: 'butter',
    image: 'products/conjunto-chaleco-nino.jpg',
    available: true,
  },
  {
    id: 'bodys-estuche-gancho',
    name: 'Bodys en estuche o en gancho',
    category: 'Bodys',
    description:
      'Bodys estampados de manga larga o corta, en estuche de 5 o en gancho de 3. También hay pantalones.',
    sizes: [],
    tone: 'blue',
    image: 'products/bodys-estuche-gancho.jpg',
    available: true,
  },
  {
    id: 'estuche-bodys-5',
    name: 'Estuche de 5 bodys',
    category: 'Bodys',
    description: 'Bodys nacionales de algodón, de la talla 3 meses hasta 12 meses.',
    sizes: ['3 m', '6 m', '9 m', '12 m'],
    tone: 'blue',
    image: 'products/estuche-bodys-5.jpg',
    available: true,
  },
  {
    id: 'panalera-carters',
    name: "Pañalera Carter's",
    category: 'Accesorios',
    description: "Pañalera tipo morral de la marca Carter's.",
    sizes: [],
    tone: 'blue',
    image: 'products/panalera-carters.jpg',
    available: true,
  },
  {
    id: 'conjuntos-importados-por-encargo',
    name: 'Conjuntos importados por encargo',
    category: 'Conjuntos',
    description: 'Conjuntos importados que se piden por encargo. Escríbenos por WhatsApp para ver los modelos.',
    sizes: [],
    tone: 'pink',
    image: 'products/importados-vestido-guinda.jpg',
    tag: 'Por encargo',
    available: true,
  },
];
