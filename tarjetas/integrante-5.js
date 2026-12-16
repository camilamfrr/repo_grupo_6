// archivo del integrante 5, edita tus datos aca
window.TARJETAS.push({
  nombre: "Lautaro Aguirre",
  rol: "Backend / Investigación",
  descripcion: "Me gusta resolver lógica de negocio y recopilar información para el desarrollo del proyecto.",
  avatar: "⚡"
});

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tarjeta, .card, article, div").forEach((el) => {
    if (el.textContent.trim() === "⚡") {
      el.innerHTML = `<img src="https://github.com/SantoDevOS.png" alt="Lautaro Aguirre" style="width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;">`;
    }
  });
});