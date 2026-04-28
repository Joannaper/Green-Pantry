(function () {
  // Fecha menu se a tela voltar para desktop
  const media = window.matchMedia("(min-width: 769px)");
  const nav = document.getElementById("mainNav");
  const menuToggle = document.getElementById("menuToggle");

  function handleDesktopView(e) {
    if (!nav || !menuToggle) return;
    if (e.matches) {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  if (media.addEventListener) {
    media.addEventListener("change", handleDesktopView);
  } else {
    media.addListener(handleDesktopView);
  }
})();