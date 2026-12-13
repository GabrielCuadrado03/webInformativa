# Nariz del Diablo — guía del ferrocarril

Web informativa en español sobre el recorrido Alausí–Sibambe–Alausí. Adaptada desde el portafolio DO, con React, Vite, Tailwind y Lucide.

## Ejecutar

Requiere Node.js compatible con Vite 8 (20.19+ o 22.12+).

```sh
npm ci
npm run dev
```

Abrir http://127.0.0.1:5173. Para generar la versión de producción: `npm run build`. Vercel usa el comando de compilación y el directorio `dist`.

## Contenido y mantenimiento

Incluye historia, recorrido, atractivos, actividades, galería con ampliación, horarios, selector de tarifas, mapa interactivo, rutas por ciudad de origen, recomendaciones, opiniones atribuidas, preguntas frecuentes y contacto municipal.

El contenido está en `src/App.jsx`; estilos y adaptaciones de pantalla en `src/index.css`. Las fuentes enlazadas y las licencias de las imágenes están disponibles en el pie de la web. Las imágenes WebP se alojan en `public/images`.

Información revisada el **12 de diciembre de 2026**. Antes de publicar o actualizar una temporada, revisar operación, salidas y precios en [la boletería](https://ticketexito.com/events/trenalausi) enlazada por [el Municipio](https://www.alausi.gob.ec/index.php/ferrocarril.html). Las tarifas son referenciales y excluyen IVA y cargo por servicio. El contacto y su horario son municipales. No se ofrecen reservas ni envío de formularios desde esta web.

Las opiniones son resúmenes atribuidos de reseñas públicas, con fechas y enlace. Las fotos son de archivo (2012, 2014 y 2016), con autor, fuente y licencia Creative Commons. Se conservan las licencias originales para las versiones comprimidas y sus recortes.

Google Fonts y Google Maps requieren conexión. El mapa tiene también un enlace externo para abrir las indicaciones.

## Comprobación

Con el servidor local iniciado, `npm run test:ui` ejecuta Playwright con Microsoft Edge instalado. Comprueba cuatro anchos de pantalla (320, 390, 768 y 1440), menú móvil, tarifas, enlaces de ruta, ampliación de imágenes y cierre con Escape, persistencia del tema, carga de imágenes y anclas. Genera capturas locales ignoradas por Git.

```sh
npm run build
npm run test:ui
npm audit
```
