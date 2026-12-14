# Memoria de cambios — invitación virtual

## Historial

FECHA:20261210 - VERSION 0.5: primera maqueta navegable sin fotografías y sin envío real de respuestas. ARCHIVOS: `index.html`, `styles.css`, `app.js`, `README.md`.

FECHA:20261210 - VERSION 0.6: nueva estructura responsiva con paleta basada en FLORES.png; portada con sobre azul y sello dorado recreado en CSS; fotos personales de GAMA en marcos dobles dorados; contenido de la invitación y petición; tipografía caligráfica para nombres y serif para lectura; RSVP de demostración sin backend. ARCHIVOS: `index.html`, `css/styles.css`, `js/app.js`, `assets/flores.png`, `assets/foto-horizontal.jpg`, `assets/foto-anillo.jpg`, `README.md`.

FECHA:20261210 - VERSION 0.7: sustituida la flor por el PNG transparente actualizado y añadidas en esquinas opuestas de ambos marcos; sobre cambiado a azul #82BEFC y sello de cera sin iniciales; integrada la imagen de la familia desde GAMA; carrusel manual del salón con muestras azul, verde y rosa; reforzados tamaño, grosor y contraste solo en los tres subtítulos señalados. ARCHIVOS: `index.html`, `css/styles.css`, `js/app.js`, `assets/flores.png`, `README.md`, `memory/memoria.md`.

## Datos y decisiones de diseño

- Los nombres, fecha, sede, horario y dirección se transcribieron de `GAMA/Tipografia.png` y `GAMA/invitacion_datos.jpeg`.
- Se usan **Great Vibes** para nombres y acentos caligráficos y **Cormorant Garamond** para el resto de los textos. La muestra original está rasterizada y no incluye metadatos de fuente, así que son equivalentes visuales y no una identificación exacta.
- La paleta toma como referencia los azules, rosas, dorados, crema y verdes de `GAMA/FLORES.png`.
- La composición del sobre y los marcos se construyó con CSS. No se reutilizó la captura de ejemplo del sobre ni la imagen de referencia del marco.
- Las fotos de la maqueta se copiaron desde `GAMA/foto horizontal.jpg` y `GAMA/FOTO_ANILLO.jpg`, tal como pidió el usuario.
- La petición se transcribió de `GAMA/peticion.jpeg`; no se reutilizó su ilustración.
- La imagen de familia se referencia con `../../GAMA/nuestra_familia.png` para respetar la arquitectura existente sin duplicar ni crear un archivo de imagen nuevo.
- El carrusel de Casa del Sol es manual y temporal: solo presenta bloques sólidos azul, verde y rosa para sustituir por fotos del salón después.

## Pendiente para una versión publicable

- Confirmar cupos por invitación, número de mesa, fecha límite de RSVP y cualquier ajuste al mensaje.
- Optimizar el peso de las fotografías para móvil.
- Conectar el RSVP a un backend y una hoja privada; validar nombre y cupo del pase en servidor.
