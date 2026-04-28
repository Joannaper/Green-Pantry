(function () {
  const recipeSearch = document.getElementById("recipeSearch");
  const searchBtn = document.getElementById("searchBtn");
  const recipeResults = document.getElementById("recipeResults");
  const categoryButtons = Array.from(document.querySelectorAll(".category-btn"));
  const selectedRecipePanel = document.getElementById("selectedRecipePanel");
  const selectedRecipeTitle = document.getElementById("selectedRecipeTitle");
  const selectedRecipeDescription = document.getElementById("selectedRecipeDescription");
  const selectedRecipeIngredients = document.getElementById("selectedRecipeIngredients");
  const selectedRecipeSteps = document.getElementById("selectedRecipeSteps");

  if (!recipeSearch || !searchBtn || !recipeResults || !categoryButtons.length) return;

  const recipes = [
    {
      nome: "Chips de Casca de Banana",
      categoria: "petiscos",
      ingredientes: ["banana", "casca", "casca de banana"],
      imagem: "https://images.unsplash.com/photo-1576116146391-9a0b2c38d34f?w=1200",
      descricao: "Petisco crocante de forno com casca de banana e especiarias.",
      ingredientesDetalhados: [
        "2 cascas de banana bem lavadas",
        "1 colher (sopa) de azeite",
        "1 pitada de sal",
        "Páprica e orégano a gosto",
      ],
      preparo: [
        "Pré-aqueça o forno a 190°C.",
        "Corte as cascas em tiras finas e misture com azeite e temperos.",
        "Espalhe em assadeira e asse por 20 minutos, mexendo na metade do tempo.",
        "Sirva crocante como petisco.",
      ],
    },
    {
      nome: "Caldo de Talos de Couve",
      categoria: "caldos-sopas",
      ingredientes: ["talos", "couve", "cebola"],
      imagem: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=1200",
      descricao: "Caldo nutritivo com talos, legumes e ervas frescas.",
      ingredientesDetalhados: [
        "1 xícara de talos de couve picados",
        "1 cenoura em cubos",
        "1/2 cebola picada",
        "1 litro de água",
      ],
      preparo: [
        "Refogue cebola, cenoura e talos com fio de azeite.",
        "Adicione água e cozinhe por 20 minutos.",
        "Bata metade no liquidificador para ganhar cremosidade.",
        "Finalize com sal e ervas frescas.",
      ],
    },
    {
      nome: "Smoothie de Frutas Maduras",
      categoria: "bebidas",
      ingredientes: ["frutas maduras", "banana", "mamao"],
      imagem: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=1200",
      descricao: "Bebida cremosa para aproveitar frutas no ponto ideal.",
      ingredientesDetalhados: [
        "1 banana madura",
        "1/2 mamão",
        "200 ml de leite ou bebida vegetal",
        "1 colher de aveia",
      ],
      preparo: [
        "Coloque todos os ingredientes no liquidificador.",
        "Bata por 1 minuto até ficar homogêneo.",
        "Ajuste a textura com mais líquido, se necessário.",
        "Sirva gelado.",
      ],
    },
    {
      nome: "Pasta de Talos com Ervas",
      categoria: "molhos-pastas",
      ingredientes: ["talos", "salsinha", "alho"],
      imagem: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200",
      descricao: "Pasta verde para torradas e sanduiches com zero desperdicio.",
      ingredientesDetalhados: [
        "1 xícara de talos (salsinha, coentro ou espinafre)",
        "1 dente de alho",
        "3 colheres (sopa) de azeite",
        "Sal e limão a gosto",
      ],
      preparo: [
        "Bata todos os ingredientes no processador.",
        "Ajuste sal e limão até equilibrar sabor.",
        "Armazene em pote fechado por até 3 dias.",
      ],
    },
    {
      nome: "Bolo de Casca de Abacaxi",
      categoria: "doces",
      ingredientes: ["casca", "abacaxi", "canela"],
      imagem: "https://images.unsplash.com/photo-1464306076886-da185f6a9d05?w=1200",
      descricao: "Doce macio com aroma tropical feito com casca de abacaxi.",
      ingredientesDetalhados: [
        "Cascas de 1 abacaxi bem higienizadas",
        "2 xícaras de farinha de trigo",
        "1 xícara de açúcar",
        "1 colher (chá) de canela",
      ],
      preparo: [
        "Ferva as cascas por 10 minutos e bata com parte da água.",
        "Misture com os demais ingredientes até formar massa lisa.",
        "Leve ao forno a 180°C por 35 minutos.",
      ],
    },
    {
      nome: "Arroz Cremoso com Talos",
      categoria: "pratos-principais",
      ingredientes: ["arroz", "talos", "cenoura"],
      imagem: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200",
      descricao: "Prato principal completo com aproveitamento integral de legumes.",
      ingredientesDetalhados: [
        "2 xícaras de arroz cozido",
        "1 xícara de talos picados",
        "1 cenoura ralada",
        "1/2 cebola picada",
      ],
      preparo: [
        "Refogue cebola, cenoura e talos em azeite.",
        "Adicione o arroz e misture por 3 minutos.",
        "Acerte o sal e finalize com ervas.",
      ],
    },
    {
      nome: "Farofa de Cascas e Sementes",
      categoria: "cascas-talos",
      ingredientes: ["cascas", "sementes", "farinha"],
      imagem: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=1200",
      descricao: "Farofa rica em fibras para acompanhar refeicoes do dia a dia.",
      ingredientesDetalhados: [
        "1 xícara de farinha de mandioca",
        "1/2 xícara de cascas picadas e secas",
        "2 colheres (sopa) de sementes torradas",
        "1 colher (sopa) de manteiga ou azeite",
      ],
      preparo: [
        "Aqueça manteiga/azeite e doure as cascas.",
        "Adicione sementes e mexa por 2 minutos.",
        "Junte a farinha, tempere e misture até ficar crocante.",
      ],
    },
  ];

  let activeCategory = "todas";

  function normalize(value) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function renderRecipes(list) {
    recipeResults.innerHTML = "";
    if (!list.length) {
      recipeResults.innerHTML =
        '<article class="card"><h3>Nenhum resultado</h3><p>Tente outro ingrediente ou categoria.</p></article>';
      return;
    }

    list.forEach(function (recipe) {
      const card = document.createElement("article");
      card.className = "card recipe-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.innerHTML =
        '<img src="' + recipe.imagem + '" alt="' + recipe.nome + '" />' +
        "<h3>" + recipe.nome + "</h3>" +
        "<p>" + recipe.descricao + "</p>" +
        '<button class="btn" type="button">Ver receita</button>';
      card.addEventListener("click", function () {
        openRecipeDetails(recipe);
      });
      card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openRecipeDetails(recipe);
        }
      });
      recipeResults.appendChild(card);
    });
  }

  function openRecipeDetails(recipe) {
    if (!selectedRecipePanel || !selectedRecipeTitle) return;
    selectedRecipeTitle.textContent = recipe.nome;
    selectedRecipeDescription.textContent = recipe.descricao;
    selectedRecipeIngredients.innerHTML = (recipe.ingredientesDetalhados || [])
      .map(function (item) {
        return "<li>" + item + "</li>";
      })
      .join("");
    selectedRecipeSteps.innerHTML = (recipe.preparo || [])
      .map(function (item) {
        return "<li>" + item + "</li>";
      })
      .join("");
    selectedRecipePanel.classList.remove("auth-hidden");
    selectedRecipePanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function applyFilter() {
    const term = normalize(recipeSearch.value.trim());
    const filtered = recipes.filter(function (recipe) {
      const categoryMatch = activeCategory === "todas" || recipe.categoria === activeCategory;
      const termMatch =
        !term ||
        normalize(recipe.nome).includes(term) ||
        recipe.ingredientes.some(function (item) {
          return normalize(item).includes(term);
        });
      return categoryMatch && termMatch;
    });
    renderRecipes(filtered);
  }

  searchBtn.addEventListener("click", applyFilter);
  recipeSearch.addEventListener("input", applyFilter);
  recipeSearch.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      applyFilter();
    }
  });

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      categoryButtons.forEach(function (item) {
        item.classList.remove("active");
      });
      button.classList.add("active");
      activeCategory = button.dataset.category || "todas";
      applyFilter();
    });
  });

  applyFilter();
})();
