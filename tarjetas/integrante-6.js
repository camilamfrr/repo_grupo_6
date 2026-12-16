// archivo del integrante 2, edita tus datos aca
window.TARJETAS.push({
  nombre: "Lucas D'amico",
  rol: "investigacion/BDD",
  descripcion: "hago investigaciones sobre herramientas que podemos utilizar para el proyecto, observo, aprendo y ayudo en el pueso que se  precise. Mayormente BDD ",
  avatar: "🎼"
});

window.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".tarjeta, .card, article, div").forEach((el) => {

    if (el.textContent.trim() === "🎼") {

      el.innerHTML = `<img src="https://github.com/Lucas-1806.png" alt="Lucas D'amico" style="width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;">`;

    }

  });

});




