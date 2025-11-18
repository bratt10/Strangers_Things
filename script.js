const btn = document.getElementById("invertBtn");
let audio = new Audio("https://www.myinstants.com/media/sounds/stranger-things.mp3");

btn.addEventListener("click", () => {
    document.body.classList.toggle("upside-down");

    // Reproduce sonido
    audio.currentTime = 0;
    audio.play();

    // Texto del botón
    btn.textContent = 
        document.body.classList.contains("upside-down")
        ? "Salir del Upside Down"
        : "Entrar al Upside Down";

    // efecto flash glitch
    flashScreen();
});

// Función efecto glitch rápido
function flashScreen() {
    const flash = document.createElement("div");
    flash.style.position = "fixed";
    flash.style.top = 0;
    flash.style.left = 0;
    flash.style.width = "100%";
    flash.style.height = "100%";
    flash.style.background = "rgba(255,0,0,0.2)";
    flash.style.zIndex = 9999;
    flash.style.pointerEvents = "none";
    flash.style.animation = "flash .15s ease";

    document.body.appendChild(flash);

    setTimeout(() => flash.remove(), 150);
}
