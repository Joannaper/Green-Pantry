(function () {
  const recipes = [
    { nome: "Bolo de Casca de Banana", ingredientes: ["casca de banana", "banana"] },
    { nome: "Farofa de Talos", ingredientes: ["talos", "couve", "cenoura"] },
    { nome: "Pudim de Pão Amanhecido", ingredientes: ["pão amanhecido", "pao amanhecido", "pão"] },
    { nome: "Chips de Casca de Batata", ingredientes: ["casca de batata", "batata"] },
  ];

  const searchInput = document.getElementById("recipeSearch");
  const searchBtn = document.getElementById("searchBtn");
  const results = document.getElementById("recipeResults");

  function renderResults(list) {
    if (!results) return;
    results.innerHTML = "";

    if (!list.length) {
      results.innerHTML = '<article class="card"><p>Nenhuma receita encontrada para este ingrediente.</p></article>';
      return;
    }

    list.forEach(function (recipe) {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = "<h3>" + recipe.nome + "</h3><p>Ingredientes-chave: " + recipe.ingredientes.join(", ") + ".</p>";
      results.appendChild(card);
    });
  }

  function filterRecipes() {
    if (!searchInput) return;
    const term = searchInput.value.trim().toLowerCase();
    if (!term) {
      renderResults([]);
      return;
    }

    const filtered = recipes.filter(function (recipe) {
      return recipe.ingredientes.some(function (item) {
        return item.includes(term);
      });
    });
    renderResults(filtered);
  }

  if (searchBtn) searchBtn.addEventListener("click", filterRecipes);
  if (searchInput) {
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        filterRecipes();
      }
    });
  }

  const wasteCanvas = document.getElementById("wasteChart");
  const chainCanvas = document.getElementById("chainChart");
  if (window.Chart && wasteCanvas) {
    new window.Chart(wasteCanvas, {
      type: "bar",
      data: {
        labels: ["Brasil", "Mundo"],
        datasets: [
          {
            label: "Milhões de toneladas/ano",
            data: [27, 931],
            backgroundColor: ["#3D6B47", "#264653"],
          },
        ],
      },
      options: { responsive: true, plugins: { legend: { display: false } } },
    });
  }

  if (window.Chart && chainCanvas) {
    new window.Chart(chainCanvas, {
      type: "doughnut",
      data: {
        labels: ["Produção", "Transporte", "Varejo", "Consumo doméstico"],
        datasets: [
          {
            data: [24, 13, 17, 46],
            backgroundColor: ["#3D6B47", "#4f9860", "#264653", "#E76F51"],
          },
        ],
      },
      options: { responsive: true },
    });
  }
})();
