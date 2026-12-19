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

// CAMBIO 0.7: botón para copiar la dirección de Casa del Sol.
document.querySelector("#copy-address").addEventListener("click", async (event) => {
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

// CAMBIO 0.16: envío de confirmaciones a la aplicación web de Apps Script.
const urlConfirmaciones = "https://script.google.com/macros/s/AKfycbxIk7QXWETQnWj0n9ihNvLA7WsVPTDDnz9HYoUzuZwPmtEE5ntTp-Z-z4qbVbPd3ixqEw/exec";
const asistencia = document.querySelector("#attendance");
const cupoAdultos = document.querySelector("#guest-count-fields");
asistencia.addEventListener("change", () => {
  const confirma = asistencia.value === "yes";
  cupoAdultos.hidden = !confirma;
  document.querySelector("#adults").required = confirma;
});

document.querySelector("#rsvp-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formulario = event.currentTarget;
  const respuesta = document.querySelector("#form-feedback");
  if (!formulario.reportValidity()) return;
  const nombre = document.querySelector("#guest-name").value.trim();
  if (!nombre) return;
  const confirma = asistencia.value === "yes";
  const boton = formulario.querySelector('[type="submit"]');
  const datos = new URLSearchParams({
    nombre,
    asistencia: confirma ? "si" : "no",
    adultos: confirma ? document.querySelector("#adults").value : "0"
  });

  boton.disabled = true;
  respuesta.textContent = "Enviando confirmación…";
  try {
    const resultado = await fetch(urlConfirmaciones, { method: "POST", body: datos });
    const confirmacion = await resultado.json();
    if (!resultado.ok || confirmacion.ok !== true) throw new Error("Confirmación rechazada");
    respuesta.textContent = confirma
      ? `¡Gracias, ${nombre}! Tu asistencia quedó registrada.`
      : `Gracias por avisarnos, ${nombre}. Tu respuesta quedó registrada.`;
    formulario.reset();
    cupoAdultos.hidden = true;
    document.querySelector("#adults").required = false;
  } catch {
    respuesta.textContent = "No pudimos verificar el registro. Consulta antes de volver a enviarlo para evitar duplicados.";
  } finally {
    boton.disabled = false;
  }
});
