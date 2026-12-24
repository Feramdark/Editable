# Versiones

- **0.6:** invitación responsiva con gama floral, fotografías personales en marcos dobles, sobre animado y RSVP de demostración.
- **0.7:** flores actualizadas en esquinas diagonales, sobre #82BEFC con sello liso, imagen familiar, carrusel temporal del salón y subtítulos más legibles.
- **0.8:** flores como fondo fijo visible durante el scroll, marcos fotográficos despejados y textos informativos más grandes sin cambiar los títulos.
- **0.9:** flores de fondo con más contraste y visibles sobre los fondos de color.
- **0.10:** fotografía familiar incluida en `src/img` y enlazada desde la invitación.
- **0.11:** la imagen familiar conserva su proporción completa en móvil y escritorio, sin recortar personajes.
- **0.12:** se agregan tres fotos de Casa del Sol al carrusel, que conserva las imágenes verticales completas.
- **0.13:** «Boda civil» queda centrado bajo el corazón del separador dorado.
- **0.14:** todas las secciones comparten el fondo crema transparente de la petición.
- **0.15:** se actualiza el mensaje de la petición para solicitar una muestra de cariño con un sobre.
- **0.16:** el formulario envía las confirmaciones a Google Apps Script y muestra el resultado del registro.
- **0.17:** pase sin datos personales, espacio para galería, código de vestimenta y fecha límite de confirmación.

- **0.18:** galería conectada al formulario de carga de Google y QR local con enlace directo. Los archivos se guardan en una carpeta privada de Drive.

- **0.19:** vestimenta con fondo azul, flores originales, frase del ejemplo y colores reservados azul, rosa pastel y crema.

- **0.20:** se prepara la pestaña `Pases` en la lista de invitados. La conexión de los enlaces personalizados sigue pendiente.

- **0.21:** pases personalizados con nombre y mesa, acompañantes según cada pase y una sola confirmación.

- **0.22:** cupo total fijo por pase; pases `personal` o `registrar`, con validación de nombres en servidor.

## Pases personalizados

La versión 0.22 consulta el pase por su ID y registra una sola respuesta con el total autorizado configurado en la hoja. En `Pases`, usa A `ID` (lo crea el script), B `Nombre en el pase`, C `Mesa`, D `Regla`, E `Total asistentes` y F `Enlace` (lo crea el script). El total incluye al invitado principal. Usa `personal` con total 1; usa `registrar` con total de 2 o más. Para `registrar`, el invitado debe escribir exactamente total menos uno nombres de acompañantes. El nombre se toma del pase y no se puede editar en el formulario.

La implementación activa de Apps Script debe actualizarse para devolver y validar `totalAsistentes` antes de que la página 0.22 pueda confirmar respuestas. Los IDs y enlaces existentes se conservan. Completa el nuevo total para cada pase antes de ejecutar `generarEnlaces`.

### Publicación y generación de enlaces

1. Publica el contenido de esta carpeta en GitHub Pages y copia la URL HTTPS de la invitación.
2. En el proyecto de Apps Script de confirmaciones, abre **Configuración del proyecto → Propiedades del script**. Crea `URL_INVITACION` con la URL publicada, sin parámetros ni fragmento.
3. Completa nombre, mesa, regla y total de asistentes en la pestaña `Pases`. En Apps Script ejecuta `generarEnlaces` desde el editor y autoriza el acceso a las hojas si Google lo solicita.
4. Comparte el enlace de la columna F de cada pase. Ejecuta `generarEnlaces` nuevamente cuando agregues pases.
5. Para actualizar el código web del script, abre **Implementar → Gestionar implementaciones**, edita la implementación existente y selecciona una nueva versión. Conserva su URL para que coincida con `js/app.js`.

Las respuestas anteriores permanecen en la hoja de confirmaciones. Las nuevas incluyen el ID del pase en F y los acompañantes en G. El enlace permite consultar el pase a quien lo posea.

### Código de Apps Script

Este código se conserva para recuperar la integración. Al restaurarlo, sustituye los dos identificadores de ejemplo por los de tus hojas privadas.

```javascript
// CAMBIO 0.22: consulta el cupo total del pase y registra una sola respuesta por identificador.
const PASES_ID = "ID_HOJA_DE_PASES";
const CONFIRMACIONES_ID = "ID_HOJA_DE_CONFIRMACIONES";
const FORMATO_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// CAMBIO 0.22: la consulta devuelve los datos autorizados del pase solicitado.
function doGet(e) {
  try {
    const id = String((e && e.parameter && e.parameter.p) || "");
    const pase = buscarPase(id);
    if (!pase) return responder({ ok: false, code: "invalid_pass" });
    return responder({
      ok: true,
      pase: {
        nombre: pase.nombre,
        mesa: pase.mesa,
        regla: pase.regla,
        totalAsistentes: pase.totalAsistentes
      },
      confirmado: yaConfirmado(id)
    });
  } catch (error) {
    return responder({ ok: false, code: "server_error" });
  }
}

// CAMBIO 0.21: el bloqueo protege la comprobación y el registro ante envíos simultáneos.
function doPost(e) {
  const datos = (e && e.parameter) || {};
  const id = String(datos.p || "");
  const asistencia = String(datos.asistencia || "");
  const adultos = asistencia === "si" ? Number(datos.adultos) : 0;
  const nombres = String(datos.nombres || "").trim();
  if (!FORMATO_ID.test(id) ||
      !["si", "no"].includes(asistencia) ||
      !Number.isSafeInteger(adultos) ||
      (asistencia === "si" && adultos < 1) || (asistencia === "no" && adultos !== 0) ||
      nombres.length > 10000) {
    return responder({ ok: false, code: "invalid_data" });
  }

  const bloqueo = LockService.getScriptLock();
  try {
    bloqueo.waitLock(10000);
    const pase = buscarPase(id);
    if (!pase) return responder({ ok: false, code: "invalid_pass" });
    if (yaConfirmado(id)) return responder({ ok: false, code: "already_confirmed" });
    const nombre = pase.nombre;

    // CAMBIO 0.22: el servidor fija el total y exige el número exacto de nombres.
    if (asistencia === "si" && adultos !== pase.totalAsistentes) {
      return responder({ ok: false, code: "invalid_attendee_count" });
    }
    const lista = pase.regla === "registrar" && asistencia === "si"
      ? nombres.split(/\r?\n/).map(n => n.trim()).filter(Boolean) : [];
    const cantidadAcompanantes = asistencia === "si" && pase.regla === "registrar"
      ? pase.totalAsistentes - 1 : 0;
    if (lista.some(n => n.length > 100) || lista.length !== cantidadAcompanantes) {
      return responder({ ok: false, code: "invalid_companions" });
    }
    const hoja = SpreadsheetApp.openById(CONFIRMACIONES_ID).getSheetByName("Hoja 1");
    const fila = Math.max(2, hoja.getLastRow() + 1);
    hoja.getRange(fila, 2, 1, 6).setValues([[
      new Date(), textoSeguro(nombre), asistencia === "si" ? "Si" : "No",
      adultos, id, textoSeguro(lista.join("\n"))
    ]]);
    SpreadsheetApp.flush();
    return responder({ ok: true });
  } catch (error) {
    return responder({ ok: false, code: "server_error" });
  } finally {
    if (bloqueo.hasLock()) bloqueo.releaseLock();
  }
}

// CAMBIO 0.22: se valida el ID, la regla y el total fijo desde la hoja privada.
function buscarPase(id) {
  if (!FORMATO_ID.test(id)) return null;
  const hoja = SpreadsheetApp.openById(PASES_ID).getSheetByName("Pases");
  const ultima = hoja.getLastRow();
  if (ultima < 2) return null;
  const filas = hoja.getRange(2, 1, ultima - 1, 5).getDisplayValues();
  const coincidencias = filas.filter(fila => fila[0].trim() === id);
  if (coincidencias.length !== 1) return null;
  const fila = coincidencias[0];
  const nombre = fila[1].trim();
  const mesa = fila[2].trim();
  const regla = fila[3].trim().toLowerCase();
  const totalAsistentes = Number(fila[4]);
  if (!nombre || nombre.length > 100 || !mesa || !Number.isSafeInteger(totalAsistentes) || totalAsistentes < 1 ||
      (regla === "personal" && totalAsistentes !== 1) ||
      (regla === "registrar" && totalAsistentes < 2) ||
      !["personal", "registrar"].includes(regla)) return null;
  return { nombre, mesa, regla, totalAsistentes };
}

function yaConfirmado(id) {
  const hoja = SpreadsheetApp.openById(CONFIRMACIONES_ID).getSheetByName("Hoja 1");
  const ultima = hoja.getLastRow();
  return ultima >= 2 && hoja.getRange(2, 6, ultima - 1, 1)
    .getDisplayValues().some(fila => fila[0].trim() === id);
}

// CAMBIO 0.22: genera o conserva IDs y escribe enlaces en F tras validar el cupo fijo.
function generarEnlaces() {
  const url = (PropertiesService.getScriptProperties().getProperty("URL_INVITACION") || "").trim();
  if (!/^https:\/\/[A-Za-z0-9.-]+(?::\d+)?(?:\/[^?#\s]*)?$/.test(url)) {
    throw new Error("Configura URL_INVITACION con la URL HTTPS publicada, sin parámetros ni fragmento.");
  }
  const bloqueo = LockService.getScriptLock();
  try {
    bloqueo.waitLock(10000);
    const hoja = SpreadsheetApp.openById(PASES_ID).getSheetByName("Pases");
    const ultima = hoja.getLastRow();
    if (ultima < 2) return;
    const filas = hoja.getRange(2, 1, ultima - 1, 5).getDisplayValues();
    const usados = new Set();
    filas.forEach((fila, i) => {
      const id = fila[0].trim();
      if (id && (!FORMATO_ID.test(id) || usados.has(id))) {
        throw new Error("ID inválido o repetido en la fila " + (i + 2));
      }
      if (id) usados.add(id);
    });
    const salidas = filas.map((fila, i) => {
      const nombre = fila[1].trim();
      const mesa = fila[2].trim();
      const regla = fila[3].trim().toLowerCase();
      const totalAsistentes = Number(fila[4]);
      if (!nombre && !mesa && !regla && !fila[0].trim() && !fila[4].trim()) return ["", ""];
      if (!nombre || !mesa || !Number.isSafeInteger(totalAsistentes) || totalAsistentes < 1 ||
          (regla === "personal" && totalAsistentes !== 1) ||
          (regla === "registrar" && totalAsistentes < 2) ||
          !["personal", "registrar"].includes(regla)) {
        throw new Error("Revisa nombre, mesa, regla y total de asistentes en la fila " + (i + 2));
      }
      let id = fila[0].trim();
      if (!id) {
        do { id = Utilities.getUuid().toLowerCase(); } while (usados.has(id));
        usados.add(id);
      }
      return [id, url + "?p=" + id];
    });
    hoja.getRange(2, 1, salidas.length, 1).setValues(salidas.map(fila => [fila[0]]));
    hoja.getRange(2, 6, salidas.length, 1).setValues(salidas.map(fila => [fila[1]]));
    SpreadsheetApp.flush();
  } finally {
    if (bloqueo.hasLock()) bloqueo.releaseLock();
  }
}

// CAMBIO 0.21: se evita que los nombres se interpreten como fórmulas en Sheets.
function textoSeguro(valor) {
  return /^[=+\-@]/.test(valor) ? "'" + valor : valor;
}

function responder(datos) {
  return ContentService.createTextOutput(JSON.stringify(datos))
    .setMimeType(ContentService.MimeType.JSON);
}
```

