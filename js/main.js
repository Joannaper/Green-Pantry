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

(function () {
  const recipes = [
    { nome: "Chips de casca de banana", termos: ["banana", "casca de banana", "casca"] },
    { nome: "Caldo de talos de couve", termos: ["talos", "couve", "talo"] },
    { nome: "Bolo de casca de abacaxi", termos: ["abacaxi", "casca de abacaxi", "casca"] },
    { nome: "Farofa de pão amanhecido", termos: ["pao", "pão", "pão amanhecido"] },
  ];

  const searchInput = document.getElementById("homeRecipeSearch");
  const searchBtn = document.getElementById("homeRecipeBtn");
  const results = document.getElementById("homeRecipeResults");

  function normalize(value) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function render(items) {
    if (!results) return;
    results.innerHTML = "";
    if (!items.length) {
      results.innerHTML = '<article class="card"><p>Nenhuma receita encontrada para este ingrediente.</p></article>';
      return;
    }

    items.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = "<h3>" + item.nome + "</h3><p><span class='pill'>Aproveitamento integral</span></p>";
      results.appendChild(card);
    });
  }

  function runSearch() {
    if (!searchInput) return;
    const term = normalize(searchInput.value.trim());
    if (!term) return;
    const filtered = recipes.filter(function (recipe) {
      return recipe.termos.some(function (item) {
        return item.includes(term);
      });
    });
    render(filtered);
  }

  if (searchBtn) searchBtn.addEventListener("click", runSearch);
  if (searchInput) {
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        runSearch();
      }
    });
  }
})();