// Archivo del PM
window.TARJETAS.push({
  nombre: "Erik Robles",
  rol: "PM · Coordinación y Desarrollo",
<<<<<<< Updated upstream
  descripcion: "Organizo las tareas del equipo, coordino el desarrollo del proyecto integrador y superviso la integración del código.",
  avatar: "💻",
=======
  descripcion: "Organizo las tareas del equipo, coordino el desarrollo del proyecto y superviso la integración del código.",
  avatar: "🧭",
>>>>>>> Stashed changes
  esPM: true
});

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tarjeta, .card, article, div").forEach((el) => {
    if (el.textContent.trim() === "🧭") {
      el.innerHTML = `<img src="https://github.com/erikroblesdev-ctrl.png" alt="Erik Robles" style="width:44px;height:44px;border-radius:50%;object-fit:cover;display:block;">`;
    }
  });
});