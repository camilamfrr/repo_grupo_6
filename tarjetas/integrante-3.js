window.TARJETAS.push({
  nombre: "Patricio Anrrique",
  rol: "Backend & QA",
  descripcion: "Implemento la API y la base de datos, y valido que los cambios funcionen antes de pasarlos a develop.",
  avatar: "🎨"
});

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tarjeta, .card, article, div").forEach((el) => {
    if (el.textContent.trim() === "🎨") {
      el.innerHTML = `<img src="https://github.com/patousen.png" alt="Patricio Anrrique" style="width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;">`;
    }
  });
});