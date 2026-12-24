# Memoria de cambios — invitación virtual

## Historial

FECHA:20261210 - VERSION 0.5: primera maqueta navegable sin fotografías y sin envío real de respuestas. ARCHIVOS: `index.html`, `styles.css`, `app.js`, `README.md`.

FECHA:20261210 - VERSION 0.6: nueva estructura responsiva con paleta basada en FLORES.png; portada con sobre azul y sello dorado recreado en CSS; fotos personales de GAMA en marcos dobles dorados; contenido de la invitación y petición; tipografía caligráfica para nombres y serif para lectura; RSVP de demostración sin backend. ARCHIVOS: `index.html`, `css/styles.css`, `js/app.js`, `assets/flores.png`, `assets/foto-horizontal.jpg`, `assets/foto-anillo.jpg`, `README.md`.

FECHA:20261210 - VERSION 0.7: sustituida la flor por el PNG transparente actualizado y añadidas en esquinas opuestas de ambos marcos; sobre cambiado a azul #82BEFC y sello de cera sin iniciales; integrada la imagen de la familia desde GAMA; carrusel manual del salón con muestras azul, verde y rosa; reforzados tamaño, grosor y contraste solo en los tres subtítulos señalados. ARCHIVOS: `index.html`, `css/styles.css`, `js/app.js`, `assets/flores.png`, `README.md`, `memory/memoria.md`.

FECHA:20261214 - VERSION 0.8: las flores pasan de los marcos y adornos internos a un fondo fijo de baja opacidad que permanece visible durante el scroll; se aumenta la tipografía de textos informativos, navegación, controles y notas sin alterar los títulos; se actualizan versión y comentarios de los cambios. ARCHIVOS: `index.html`, `css/styles.css`, `README.md`, `memory/memoria.md`.

FECHA:20261214 - VERSION 0.9: se aumenta la opacidad de las flores fijas y se reduce la opacidad de los fondos amplios para mejorar su contraste sin oscurecer los paneles de texto. ARCHIVOS: `index.html`, `css/styles.css`, `README.md`, `memory/memoria.md`.

FECHA:20261214 - VERSION 0.10: se copia la imagen de la familia al repositorio en `src/img/nuestra_familia.png` y se actualiza la invitación para cargarla desde esa ruta local. ARCHIVOS: `index.html`, `src/img/nuestra_familia.png`, `README.md`, `memory/memoria.md`.

FECHA:20261214 - VERSION 0.11: se adapta el marco de la ilustración familiar para respetar la proporción original del archivo y mostrarla completa en todos los anchos, sin cortar la parte inferior. ARCHIVOS: `css/styles.css`, `index.html`, `README.md`, `memory/memoria.md`.

FECHA:20261214 - VERSION 0.12: se integran las tres fotos proporcionadas de Casa del Sol en el carrusel; los controles e indicadores se actualizan para anunciar fotografías y el encuadre conserva completas las imágenes verticales. ARCHIVOS: `index.html`, `css/styles.css`, `js/app.js`, `src/img/salon-montaje-nocturno.png`, `src/img/salon-montaje-diurno.png`, `src/img/salon-casa-del-sol.png`, `README.md`, `memory/memoria.md`.

FECHA:20261214 - VERSION 0.13: se centra «Boda civil» respecto al corazón del separador dorado en escritorio y móvil. ARCHIVOS: `css/styles.css`, `README.md`, `memory/memoria.md`.

FECHA:20261214 - VERSION 0.14: se aplica el fondo crema transparente de la petición a todas las secciones y se extiende la sección de información al ancho de la pantalla, conservando sus márgenes interiores. ARCHIVOS: `css/styles.css`, `README.md`, `memory/memoria.md`.

FECHA:20261214 - VERSION 0.15: se reemplazan los dos párrafos de la petición por el mensaje proporcionado sobre el hogar y el sobre. ARCHIVOS: `index.html`, `README.md`, `memory/memoria.md`.
FECHA:20261218 - VERSION 0.16: se conecta el formulario de confirmación con la aplicación web de Google Apps Script; se envían nombre, asistencia y adultos y se informa del resultado recibido. ARCHIVOS: `index.html`, `js/app.js`, `README.md`, `memory/memoria.md`.

FECHA:20261218 - VERSION 0.17: se deja el pase personal con texto genérico, se reserva espacio para el QR de la galería, se añade el código de vestimenta sin ilustración y se indica el 10 de enero como límite de confirmación. ARCHIVOS: `index.html`, `css/styles.css`, `README.md`, `memory/memoria.md`.

## Datos y decisiones de diseño

- Los nombres, fecha, sede, horario y dirección se transcribieron de `GAMA/Tipografia.png` y `GAMA/invitacion_datos.jpeg`.
- Se usan **Great Vibes** para nombres y acentos caligráficos y **Cormorant Garamond** para el resto de los textos. La muestra original está rasterizada y no incluye metadatos de fuente, así que son equivalentes visuales y no una identificación exacta.
- La paleta toma como referencia los azules, rosas, dorados, crema y verdes de `GAMA/FLORES.png`.
- La composición del sobre y los marcos se construyó con CSS. No se reutilizó la captura de ejemplo del sobre ni la imagen de referencia del marco.
- Las fotos de la maqueta se copiaron desde `GAMA/foto horizontal.jpg` y `GAMA/FOTO_ANILLO.jpg`, tal como pidió el usuario.
- La petición se transcribió de `GAMA/peticion.jpeg`; no se reutilizó su ilustración.
- La imagen familiar original se tomó de `GAMA/nuestra_familia.png`; desde la versión 0.10 se incluye en `src/img/nuestra_familia.png` para que la ruta funcione dentro del repositorio.
- El carrusel manual de Casa del Sol presenta las tres fotografías incluidas en `src/img`.

## Pendiente para una versión publicable

- Completar nombres, mesas y reglas de acompañantes en la pestaña `Pases`.
- Optimizar el peso de las fotografías para móvil.
- Verificar una confirmación y el rechazo de duplicados desde la página publicada.

FECHA:20261218 - VERSION 0.18: se conecta la galería al formulario de Google para fotos y videos, con QR local y enlace directo. El formulario guarda las cargas en una subcarpeta privada de imagenes_boda. ARCHIVOS: index.html, css/styles.css, src/img/qr-galeria.svg, README.md, memory/memoria.md.

FECHA:20261218 - VERSION 0.19: se adapta vestimenta al fondo azul con las flores originales, se incorpora la frase del ejemplo y se actualizan los colores reservados a azul, rosa pastel y crema. ARCHIVOS: index.html, css/styles.css, README.md, memory/memoria.md.

FECHA:20261223 - VERSION 0.20: se agrega la pestaña Pases a la hoja de invitados con columnas para ID, nombre, mesa, lugares reservados, regla y nombres de acompañantes, y enlace. Se revisa el Apps Script de confirmaciones; la integración de enlaces queda pendiente. ARCHIVOS: README.md, memory/memoria.md. HOJA: Lista de invitados - Sandra y Fernando, Pases!A1:G1.

FECHA:20261223 - VERSION 0.21: se personaliza el pase con nombre y mesa. Cada pase permite una respuesta sin límite de cupo; la regla permite solicitar nombres de acompañantes al invitado. Se actualizan las columnas de las hojas y se activa la versión 2 de Apps Script. Se corrige el control opcional de dirección para evitar una excepción en la página. Se verifica en navegador el rechazo de un ID inválido. Quedan pendientes la URL pública, la generación de enlaces y la prueba con un pase real. ARCHIVOS: index.html, css/styles.css, js/app.js, README.md, memory/memoria.md.

FECHA:20261223 - VERSION 0.22: se fija el total de asistentes por pase en la columna E de `Pases`; se conservan los IDs y enlaces, que pasan a la columna F. La regla `personal` exige total 1 y `registrar` exige total de 2 o más; se elimina `libres`. La página oculta el campo de nombre y el control de cantidad; registra el nombre del pase y solicita exactamente total menos uno nombres. El Apps Script documentado valida el total y los nombres en servidor. Queda pendiente actualizar y desplegar la implementación activa de Apps Script, y completar el total de cada pase existente. ARCHIVOS: index.html, css/styles.css, js/app.js, README.md, memory/memoria.md. HOJA: Lista de invitados - Sandra y Fernando, Pases!A1:F1000.
