/** Datos generales de la tienda. Cambia aquí el número de WhatsApp y los enlaces. */
export const STORE = {
  name: 'Milito Boutique',
  /** WhatsApp con código de país, sin "+" ni espacios (Colombia = 57). */
  whatsappNumber: '573238452622',
  /** Cómo se muestra el número en la página. */
  whatsappDisplay: '+57 323 845 2622',
  tiktokUrl: 'https://www.tiktok.com/@militoboutique17',
  tiktokHandle: '@militoboutique17',
  /**
   * Muestra un aviso de "vista previa" arriba de la página.
   * Ponlo en false cuando ya estén las prendas y precios reales.
   */
  previewNotice: false as boolean,
} as const;
