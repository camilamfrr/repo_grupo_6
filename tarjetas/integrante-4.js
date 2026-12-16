// archivo del integrante 4, edita tus datos aca
window.TARJETAS.push({
  nombre: "Ramiro Mouro",
  rol: "Base de datos SQL",
  descripcion: "Me encargo principalmente de diseñar, construir, mantener y optimizar la estructura y codigo de la base de datos.",
  avatar: "🛢️"
});

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tarjeta, .card, article, div").forEach((el) => {
    if (el.textContent.trim() === "🛢️") {
      el.innerHTML = `<img src="https://github.com/Rarx7.png" alt="Ramiro Mouro" style="width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;">`;
    }
  });
});