// archivo del pm, edita tus datos aca sin tocar el resto
window.TARJETAS.push({
  nombre: "Camila Ferro",
  rol: "PM · Coordinación y Merges",
  descripcion: "Creé el repo del grupo, armé develop y reviso los Pull Requests del equipo.",
  avatar: "🌟",
  esPM: true
});

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".integrante").forEach((card) => {
    const nombre = card.querySelector("h3");
    const avatar = card.querySelector(".avatar");
    if (nombre && avatar && nombre.textContent.trim() === "Camila Ferro") {
      avatar.innerHTML = `<img src="https://github.com/camilamfrr.png" alt="Camila Ferro" style="width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;">`;
    }
  });
});
