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

Organizada en cinco pestañas: Inicio; Historia y esencia cultural; Atractivos y experiencia turística; Guía del visitante y ubicación; Referencias bibliográficas. Conserva el recorrido, las tarifas, el mapa, las recomendaciones y el contacto municipal de la primera versión. Añade introducción cultural, accesos rápidos, línea de tiempo, gastronomía, artesanía, tradición oral y un carrusel manual con ampliación de fotos.

El contenido principal está en `src/App.jsx`. Los componentes educativos, los créditos y las referencias están en `src/components/SchoolSections.jsx`. Los estilos están en `src/index.css` y `src/school.css`. Las fuentes y las licencias aparecen en la pestaña Referencias, con acceso desde el pie. Las imágenes WebP se alojan en `public/images`.

El pie compartido identifica a la Unidad Educativa Esperanza Eterna, curso 3ro BGU, paralelo B, año lectivo 2026–2027 y los cinco autores del proyecto final. Por indicación del equipo, la autoría se presenta de forma conjunta, sin roles individuales.

La navegación utiliza fragmentos de URL y permite enlaces directos, recarga y navegación atrás/adelante. Las anclas de la primera versión (por ejemplo, `#visita`) abren la pestaña correspondiente.

Información operativa revisada el **14 de diciembre de 2026**. Antes de publicar o actualizar una temporada, revisar operación, salidas y precios en [la boletería](https://ticketexito.com/events/trenalausi) enlazada por [el Municipio](https://www.alausi.gob.ec/index.php/ferrocarril.html). Las tarifas son referenciales y excluyen IVA y cargo por servicio. El contacto y su horario son municipales. No se ofrecen reservas ni envío de formularios desde esta web.

Las referencias usan APA 7, orden alfabético, sangría francesa, fechas identificables, enlaces y fechas de recuperación para contenido variable. Las obras sin fecha se identifican como “s. f.”. Se distinguen las fuentes institucionales, la prensa y las opiniones de visitantes.

**Pendiente por decisión del equipo:** seleccionar e integrar un video de YouTube y agregar su referencia y créditos. Se abordará en una siguiente revisión, según lo solicitado. Este requisito multimedia todavía no está completo.

Las opiniones son resúmenes atribuidos de reseñas públicas, con fechas y enlace. Las fotos son de archivo (2012, 2014 y 2016), con autor, fuente y licencia Creative Commons. Se conservan las licencias originales para las versiones comprimidas y sus recortes.

Google Fonts y Google Maps requieren conexión. El mapa tiene también un enlace externo para abrir las indicaciones.

## Comprobación

Con el servidor local iniciado, `npm run test:ui` ejecuta Playwright con Microsoft Edge instalado. Comprueba las cinco pestañas en seis anchos (320, 390, 768, 820, 1024 y 1440), menú móvil, accesos rápidos, créditos, enlaces de citas, navegación atrás, tarifas, rutas, carrusel, ampliación y cierre con Escape, persistencia del tema, carga de imágenes y anclas. Genera capturas locales ignoradas por Git.

```sh
npm run build
npm run test:ui
npm audit
```
