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

Página continua organizada en cinco apartados: Inicio; Historia y esencia cultural; Atractivos y experiencia turística; Guía del visitante y ubicación; Referencias bibliográficas. Todos están visibles al bajar. El menú fijo permite saltar a cada apartado y resalta el que se está leyendo. Conserva el recorrido, las tarifas, el mapa, las recomendaciones y el contacto municipal. Incluye introducción cultural, accesos rápidos, línea de tiempo, gastronomía, artesanía, tradición oral, carrusel manual y video incrustado después de la galería.

El contenido principal está en `src/App.jsx`. Los componentes educativos, el video, los créditos y las referencias están en `src/components/SchoolSections.jsx`. Los estilos están en `src/index.css` y `src/school.css`. Las fuentes y las licencias aparecen en el apartado Referencias, con acceso desde el pie. Las imágenes WebP se alojan en `public/images`.

El pie compartido identifica a la Unidad Educativa Esperanza Eterna, curso 3ro BGU, paralelo B, año lectivo 2026–2027 y los cinco autores del proyecto final. Por indicación del equipo, la autoría se presenta de forma conjunta, sin roles individuales.

La navegación utiliza anclas nativas con desplazamiento suave, respetando la preferencia de movimiento reducido. Permite enlaces directos, recarga y navegación atrás/adelante. Las anclas anteriores (por ejemplo, `#visita`) se conservan. `#video` lleva al reproductor y `#ref-video` a su referencia APA.

Información operativa revisada el **14 de diciembre de 2026**. Antes de publicar o actualizar una temporada, revisar operación, salidas y precios en [la boletería](https://ticketexito.com/events/trenalausi) enlazada por [el Municipio](https://www.alausi.gob.ec/index.php/ferrocarril.html). Las tarifas son referenciales y excluyen IVA y cargo por servicio. El contacto y su horario son municipales. No se ofrecen reservas ni envío de formularios desde esta web.

Las referencias usan APA 7, orden alfabético, sangría francesa, fechas identificables, enlaces y fechas de recuperación para contenido variable. Las obras sin fecha se identifican como “s. f.”. Se distinguen las fuentes institucionales, la prensa y las opiniones de visitantes.

**Video integrado:** recorrido Alausí–Sibambe del canal SUCU, publicado el 8 de febrero de 2026 (24 min 23 s), ID `wwplpqDfvP4`. La portada local inicia la carga del reproductor de `youtube-nocookie.com` únicamente cuando el visitante pulsa reproducir. Desde ese gesto se solicita la reproducción, con controles, pantalla completa y reproducción dentro de la página en móvil. El iframe declara `strict-origin-when-cross-origin` para enviar el referente que YouTube necesita. El enlace “Ver en YouTube” permanece disponible. Se incluye autoría y referencia APA. La portada fotográfica de 2018 tiene su crédito y licencia CC BY 2.0 independientes del video.

Las opiniones son resúmenes atribuidos de reseñas públicas, con fechas y enlace. Las fotos son de archivo (2012, 2014, 2016 y 2018), con autor, fuente y licencia Creative Commons. Se conservan las licencias originales para las versiones comprimidas y sus recortes.

Google Fonts, Google Maps y YouTube requieren conexión. El mapa tiene también un enlace externo para abrir las indicaciones. La reproducción puede depender de la disponibilidad y restricciones de YouTube.

## Comprobación

Con el servidor local iniciado, `npm run test:ui` ejecuta Playwright con Microsoft Edge instalado. Comprueba los cinco apartados visibles en seis anchos (320, 390, 768, 820, 1024 y 1440), indicador de sección al bajar, menú móvil, accesos rápidos, créditos, citas, tarifas, rutas, carrusel, ampliación, tema y carga del reproductor al pulsar. Esta prueba intercepta el iframe para no depender de YouTube. `npm run test:video` realiza una comprobación adicional por red: abre el reproductor real y exige que el video esté reproduciéndose y avance más de un segundo. Ambas generan capturas locales ignoradas por Git.

```sh
npm run build
npm run test:ui
npm run test:video
npm audit
```
