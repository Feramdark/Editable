// CAMBIO 0.7: datos de la celebración leídos de la invitación proporcionada.
const boda = {
  inicio: new Date("2027-02-27T16:00:00-06:00"),
  fin: new Date("2027-02-28T00:00:00-06:00"),
  lugar: "Salón Casa del Sol",
  direccion: "C. Cedro 108, Las Arboledas, Celaya, Guanajuato"
};

// CAMBIO 0.7: animación de apertura del sobre y revelado de la invitación.
const sobre = document.querySelector("#open-invitation");
const portada = document.querySelector("#opening");
const invitacion = document.querySelector("#invitation");

sobre.addEventListener("click", () => {
  sobre.classList.add("is-open");
  window.setTimeout(() => {
    portada.classList.add("is-hidden");
    invitacion.classList.add("is-visible");
    invitacion.removeAttribute("inert");
    invitacion.setAttribute("aria-hidden", "false");
    document.querySelector("#inicio").scrollIntoView({ behavior: "smooth" });
  }, 560);
});

// CAMBIO 0.7: cuenta regresiva a la fecha de la boda.
const reloj = Object.fromEntries(
  ["days", "hours", "minutes", "seconds"].map((unidad) => [
    unidad,
    document.querySelector(`[data-unit="${unidad}"]`)
  ])
);

function actualizarCuenta() {
  const faltan = Math.max(0, boda.inicio.getTime() - Date.now());
  const valores = {
    days: Math.floor(faltan / 86_400_000),
    hours: Math.floor((faltan / 3_600_000) % 24),
    minutes: Math.floor((faltan / 60_000) % 60),
    seconds: Math.floor((faltan / 1_000) % 60)
  };
  Object.entries(valores).forEach(([unidad, valor]) => {
    reloj[unidad].textContent = String(valor).padStart(2, "0");
  });
}

actualizarCuenta();
window.setInterval(actualizarCuenta, 1000);

// CAMBIO 0.7: descarga de calendario .ics sin servicio externo.
document.querySelector("#calendar-button").addEventListener("click", () => {
  const fechaICS = (fecha) => fecha.toISOString().replaceAll("-", "").replaceAll(":", "").replace(/\.\d{3}Z$/, "Z");
  const contenido = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Fernando y Sandra//Invitacion 0.6//ES",
    "BEGIN:VEVENT",
    `DTSTART:${fechaICS(boda.inicio)}`,
    `DTEND:${fechaICS(boda.fin)}`,
    "SUMMARY:Boda civil de Fernando y Sandra",
    `LOCATION:${boda.lugar}\\, ${boda.direccion}`,
    "DESCRIPTION:Celebracion de boda civil",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([contenido], { type: "text/calendar;charset=utf-8" }));
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "boda-fernando-sandra.ics";
  enlace.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// CAMBIO 0.21: el botón de dirección es opcional en esta versión de la página.
document.querySelector("#copy-address")?.addEventListener("click", async (event) => {
  const boton = event.currentTarget;
  try {
    await navigator.clipboard.writeText(boda.direccion);
    boton.textContent = "Dirección copiada";
  } catch {
    boton.textContent = boda.direccion;
  }
  window.setTimeout(() => { boton.textContent = "Copiar dirección"; }, 2400);
});

// CAMBIO 0.7: lightbox local para ampliar las fotografías entregadas en GAMA.
const lightbox = document.querySelector("#lightbox");
const imagenAmpliada = document.querySelector("#lightbox-image");
document.querySelectorAll("[data-photo]").forEach((boton) => {
  boton.addEventListener("click", () => {
    imagenAmpliada.src = boton.dataset.photo;
    lightbox.showModal();
  });
});
document.querySelector("#lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

// CAMBIO 0.12: controles manuales y puntos navegables para las fotografías de Casa del Sol.
const salonSlides = [...document.querySelectorAll(".salon-slide")];
const salonDots = [...document.querySelectorAll(".carousel-dot")];
const salonStatus = document.querySelector("#salon-carousel-status");
let activeSalonSlide = 0;

function showSalonSlide(index) {
  activeSalonSlide = (index + salonSlides.length) % salonSlides.length;
  salonSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === activeSalonSlide;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
    salonDots[slideIndex].classList.toggle("is-active", active);
    salonDots[slideIndex].setAttribute("aria-pressed", String(active));
  });
  salonStatus.textContent = `Foto del salón · ${activeSalonSlide + 1} de ${salonSlides.length}`;
}

document.querySelector("#salon-prev").addEventListener("click", () => showSalonSlide(activeSalonSlide - 1));
document.querySelector("#salon-next").addEventListener("click", () => showSalonSlide(activeSalonSlide + 1));
salonDots.forEach((dot) => {
  dot.addEventListener("click", () => showSalonSlide(Number(dot.dataset.salonSlide)));
});

// CAMBIO 0.21: el enlace identifica el pase y la respuesta queda vinculada a su ID.
const urlConfirmaciones = "https://script.google.com/macros/s/AKfycbxIk7QXWETQnWj0n9ihNvLA7WsVPTDDnz9HYoUzuZwPmtEE5ntTp-Z-z4qbVbPd3ixqEw/exec";
const formatoIdPase = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const idPase = new URLSearchParams(window.location.search).get("p") || "";
const formulario = document.querySelector("#rsvp-form");
const camposRsvp = document.querySelector("#rsvp-fields");
const asistencia = document.querySelector("#attendance");
const camposAcompanantes = document.querySelector("#companion-fields");
const nombresAcompanantes = document.querySelector("#companion-names");
const instruccionesAcompanantes = document.querySelector("#companion-instructions");
const estadoPase = document.querySelector("#pass-status");
const accesoRsvp = document.querySelector("#rsvp-access");
const respuestaRsvp = document.querySelector("#form-feedback");
const botonRsvp = formulario.querySelector('[type="submit"]');
let paseActual = null;
let respuestaEnviada = false;

// CAMBIO 0.22: el pase fija asistentes; el invitado no puede cambiar el total.
function actualizarCamposRsvp() {
  const confirma = asistencia.value === "yes";
  const cantidadNombres = paseActual && paseActual.regla === "registrar"
    ? Number(paseActual.totalAsistentes) - 1 : 0;
  const registrar = confirma && cantidadNombres > 0;
  camposAcompanantes.hidden = !registrar;
  nombresAcompanantes.disabled = !registrar;
  nombresAcompanantes.required = registrar;
  instruccionesAcompanantes.textContent = registrar
    ? `Este pase incluye ${cantidadNombres} acompañante${cantidadNombres === 1 ? "" : "s"}. Escribe exactamente ${cantidadNombres} nombre${cantidadNombres === 1 ? "" : "s"}.`
    : "";
}

async function cargarPase() {
  if (!formatoIdPase.test(idPase)) {
    estadoPase.textContent = "Abre el enlace personal que recibiste para consultar tu pase.";
    return;
  }
  estadoPase.textContent = "Consultando tu pase…";
  accesoRsvp.textContent = "Consultando tu pase…";
  try {
    const consulta = new URLSearchParams({ p: idPase });
    const resultado = await fetch(urlConfirmaciones + "?" + consulta.toString());
    const datos = await resultado.json();
    if (!resultado.ok || !datos.ok || !datos.pase) {
      throw new Error(datos.code || "server_error");
    }
    paseActual = datos.pase;
    if (!Number.isSafeInteger(Number(paseActual.totalAsistentes)) ||
        Number(paseActual.totalAsistentes) < 1 ||
        !["personal", "registrar"].includes(paseActual.regla) ||
        (paseActual.regla === "personal" && Number(paseActual.totalAsistentes) !== 1) ||
        (paseActual.regla === "registrar" && Number(paseActual.totalAsistentes) < 2)) {
      throw new Error("invalid_pass");
    }
    document.querySelector("#pass-guest-name").textContent = paseActual.nombre;
    document.querySelector("#pass-table").textContent = paseActual.mesa;
    document.querySelector("#pass-fields").hidden = false;
    estadoPase.hidden = true;
    if (datos.confirmado) {
      respuestaEnviada = true;
      accesoRsvp.textContent = "Este pase ya tiene una respuesta registrada.";
      return;
    }
    camposRsvp.disabled = false;
    accesoRsvp.hidden = true;
    actualizarCamposRsvp();
  } catch (error) {
    const mensaje = error.message === "invalid_pass"
      ? "Este enlace de pase no es válido. Solicita tu enlace personal a los anfitriones."
      : "No pudimos consultar tu pase. Intenta abrir el enlace de nuevo.";
    estadoPase.textContent = mensaje;
    accesoRsvp.textContent = mensaje;
  }
}

asistencia.addEventListener("change", actualizarCamposRsvp);

// CAMBIO 0.21: el servidor valida el ID y evita registrar respuestas repetidas.
formulario.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!paseActual || respuestaEnviada || botonRsvp.disabled || !formulario.reportValidity()) return;
  const nombre = paseActual.nombre.trim();
  const confirma = asistencia.value === "yes";
  const cantidad = confirma ? Number(paseActual.totalAsistentes) : 0;
  const nombres = nombresAcompanantes.value.split(/\r?\n/).map(n => n.trim()).filter(Boolean);
  if (!nombre || (confirma && (!Number.isSafeInteger(cantidad) || cantidad < 1))) {
    respuestaRsvp.textContent = "No pudimos validar tu pase. Vuelve a abrir el enlace personal.";
    return;
  }
  const cantidadAcompanantes = paseActual.regla === "registrar" ? cantidad - 1 : 0;
  if (confirma && (nombres.length !== cantidadAcompanantes || nombres.some(n => n.length > 100))) {
    respuestaRsvp.textContent = `Escribe exactamente ${cantidadAcompanantes} nombre${cantidadAcompanantes === 1 ? "" : "s"} de acompañantes, uno por línea.`;
    return;
  }
  const datos = new URLSearchParams({
    p: idPase,
    asistencia: confirma ? "si" : "no",
    adultos: String(cantidad),
    nombres: confirma && cantidadAcompanantes > 0 ? nombres.join("\n") : ""
  });
  botonRsvp.disabled = true;
  respuestaRsvp.textContent = "Enviando confirmación…";
  try {
    const resultado = await fetch(urlConfirmaciones, { method: "POST", body: datos });
    const registro = await resultado.json();
    if (registro.code === "already_confirmed") {
      respuestaEnviada = true;
      camposRsvp.disabled = true;
      respuestaRsvp.textContent = "Este pase ya tiene una respuesta registrada.";
      return;
    }
    if (!resultado.ok || !registro.ok) throw new Error(registro.code || "server_error");
    respuestaEnviada = true;
    camposRsvp.disabled = true;
    respuestaRsvp.textContent = confirma
      ? "¡Gracias, " + nombre + "! Tu asistencia quedó registrada."
      : "Gracias por avisarnos, " + nombre + ". Tu respuesta quedó registrada.";
  } catch (error) {
    respuestaRsvp.textContent = error.message === "invalid_companions"
      ? "Revisa los nombres de acompañantes."
      : "No pudimos verificar el registro. Vuelve a abrir el enlace para consultar su estado.";
  } finally {
    if (!respuestaEnviada) botonRsvp.disabled = false;
  }
});

cargarPase();
