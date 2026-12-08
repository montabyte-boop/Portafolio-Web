document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("menu-principal");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  const modal = document.getElementById("modal-proyecto");
  const btnAbrirModal = document.getElementById("abrir-modal-proyecto");
  const btnCerrarModal = document.getElementById("cerrar-modal-btn");
  const btnCerrarPie = document.getElementById("cerrar-modal-pie");
  const fondoModal = document.getElementById("cerrar-modal-fondo");

  const abrirModal = () => {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (btnCerrarModal) btnCerrarModal.focus();
  };

  const cerrarModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (btnAbrirModal) btnAbrirModal.focus();
  };

  if (btnAbrirModal) btnAbrirModal.addEventListener("click", abrirModal);
  if (btnCerrarModal) btnCerrarModal.addEventListener("click", cerrarModal);
  if (btnCerrarPie) btnCerrarPie.addEventListener("click", cerrarModal);
  if (fondoModal) fondoModal.addEventListener("click", cerrarModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      cerrarModal();
    }
  });

  const form = document.getElementById("formulario-contacto");
  const inputNombre = document.getElementById("nombre");
  const inputCorreo = document.getElementById("correo");
  const inputMensaje = document.getElementById("mensaje");
  const errorNombre = document.getElementById("error-nombre");
  const errorCorreo = document.getElementById("error-correo");
  const errorMensaje = document.getElementById("error-mensaje");
  const estadoFormulario = document.getElementById("estado-formulario");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let esValido = true;

      errorNombre.textContent = "";
      errorCorreo.textContent = "";
      errorMensaje.textContent = "";
      estadoFormulario.textContent = "";
      estadoFormulario.className = "form-feedback";

      const nombre = inputNombre.value.trim();
      const correo = inputCorreo.value.trim();
      const mensaje = inputMensaje.value.trim();

      if (nombre.length < 3) {
        errorNombre.textContent = "Por favor ingresa tu nombre completo (mínimo 3 caracteres).";
        esValido = false;
      }

      if (!emailRegex.test(correo)) {
        errorCorreo.textContent = "Por favor ingresa un correo electrónico válido.";
        esValido = false;
      }

      if (mensaje.length < 15) {
        errorMensaje.textContent = "Por favor escribe un mensaje de al menos 15 caracteres.";
        esValido = false;
      }

      if (!esValido) {
        estadoFormulario.textContent = "Revisa los campos marcados antes de continuar.";
        estadoFormulario.classList.add("is-error");
        return;
      }

      const asunto = encodeURIComponent(`Contacto desde Portafolio Web — ${nombre}`);
      const cuerpo = encodeURIComponent(`Nombre: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`);
      estadoFormulario.textContent = "Datos validados correctamente. Abriendo tu cliente de correo para enviar el mensaje...";
      estadoFormulario.classList.add("is-success");

      window.location.href = `mailto:garciamonta8@gmail.com?subject=${asunto}&body=${cuerpo}`;
      form.reset();
    });
  }
});
