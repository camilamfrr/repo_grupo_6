// archivo del integrante 7, edita tus datos aca
window.TARJETAS.push({
  nombre: "Gimenez Franco",
  rol: "Frontend",
  descripcion: "Me encargo principalmente de la parte visual, el diseño responsive y las interacciones de la interfaz.",
  avatar: "🆙"
});

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tarjeta, .card, article, div").forEach((el) => {
    if (el.textContent.trim() === "🆙") {
      el.innerHTML = `<img src="https://github.com/Ifrancolabs.png" alt="Patricio Anrrique" style="width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;">`;
    }
  });
});