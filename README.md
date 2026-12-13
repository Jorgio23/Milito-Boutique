# Milito Boutique

Catálogo de ropa de bebé. No tiene pasarela de pagos: cada prenda lleva a WhatsApp con el pedido ya escrito.

## Cómo editar la tienda

- **Prendas, precios y tallas:** `src/app/data/products.ts`. Para agregar una prenda, copia un bloque y cambia sus datos. Las categorías del filtro se arman solas. Si una prenda no tiene `price`, la tienda muestra "Precio por WhatsApp"; si no tiene tallas (`sizes: []`), no muestra el selector de talla.
- **Fotos de las prendas:** guárdalas en `public/products/` y pon la ruta en el campo `image` (por ejemplo `'products/body-azul.jpg'`). Sin foto se muestra la mascota.
- **Número de WhatsApp, TikTok:** `src/app/config/store.ts`.
- **Logo y mascota:** `public/brand/`.

## Publicar en GitHub Pages

La tienda se publica sola con GitHub Actions (`.github/workflows/deploy.yml`) cada vez que se actualiza la rama `main`.

1. En GitHub abre el repositorio, entra a **Settings → Pages** y en **Source** elige **GitHub Actions**.
2. Une la rama de trabajo a `main` (con un Pull Request). Al terminar la pestaña **Actions**, la tienda queda en `https://jorgio23.github.io/Milito-Boutique/`.
3. Cuando las prendas y precios sean reales, pon `previewNotice` en `false` en `src/app/config/store.ts` para quitar el aviso de vista previa.

GitHub Pages gratis solo publica repositorios públicos. Si el repositorio es privado, hace falta un plan de pago de GitHub.

## Proyecto Angular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
