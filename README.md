# Plantilla Web React

Esta es una plantilla de pagina web hecha con React y Vite. La interfaz esta dividida en
componentes para que puedas modificar secciones sin trabajar todo en un solo archivo.

## Archivos

- `index.html`: punto de entrada minimo. Contiene el div `#root` donde React monta la aplicacion.
- `package.json`: scripts y dependencias necesarias para correr React con Vite.
- `src/main.jsx`: monta la aplicacion React dentro de `#root`.
- `src/App.jsx`: contiene los componentes, datos editables, estado, eventos y documentacion del codigo.
- `src/styles.css`: define colores, tipografias, layout responsive, tarjetas, botones y animaciones.

## Que hace React

- Renderiza la pagina usando componentes: `Header`, `Hero`, `Services`, `Project`, `Stats`, `Pricing` y `Contact`.
- Usa `useState` para el menu movil, el boton de volver arriba, el formulario y los contadores.
- Usa `useEffect` para escuchar scroll, activar animaciones y limpiar eventos al desmontar.
- Usa arreglos de datos para crear tarjetas de servicios, precios y estadisticas con `map()`.
- Valida el formulario sin recargar la pagina.

## Como correr el proyecto

1. Instala dependencias con `npm install`.
2. Inicia el servidor con `npm run dev`.
3. Abre la URL que muestre la terminal.

## Como personalizar

1. Cambia textos, servicios, precios y estadisticas en los arreglos de `src/App.jsx`.
2. Ajusta colores en las variables `:root` de `src/styles.css`.
3. Reemplaza las imagenes de fondo por URLs propias o archivos locales.
4. Para enviar el formulario de verdad, conecta `handleSubmit` en `src/App.jsx` a un backend o servicio externo.

## Nota sobre el formulario

El formulario solo valida datos en pantalla. No envia correos ni guarda informacion porque esta plantilla
no incluye servidor. Para produccion puedes usar una API propia, Formspree, Netlify Forms u otro servicio.
