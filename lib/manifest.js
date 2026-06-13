(function () {
  "use strict";
  // Vinku — datos de marca. El contenido crítico vive en el HTML (funciona sin JS);
  // esto solo aporta metadata y configuración para los efectos.
  window.__BRAND__ = {
    name: "Vinku",
    tagline: "Tu mascota come bien, aunque no estés",
    domain: "vinku.cl",
    social: { instagram: "@vinku.pet", tiktok: "@vinku.pet", email: "hola@vinku.cl" },

    // Palabras del universo verbal de la marca — usadas en el marquee.
    marquee: [
      "Programar", "Controlar", "Confirmar", "Tranquilidad",
      "Rutina", "Porciones", "Horarios", "Remoto", "Conectar"
    ],

    // Endpoint del formulario (Formspree) — reemplazar antes de lanzar.
    formEndpoint: "https://formspree.io/f/REEMPLAZAR"
  };
})();
