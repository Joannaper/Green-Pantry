(function () {
  function normalize(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  async function loadPartials() {
    const headerSlot = document.getElementById("header-slot");
    const footerSlot = document.getElementById("footer-slot");
    if (headerSlot) {
      const header = await fetch("header.html").then(function (r) { return r.text(); });
      headerSlot.innerHTML = header;
      initMenu();
      const page = document.body.dataset.page;
      const activeLink = headerSlot.querySelector('[data-nav="' + page + '"]');
      if (activeLink) activeLink.classList.add("active");
    }
    if (footerSlot) {
      const footer = await fetch("footer.html").then(function (r) { return r.text(); });
      footerSlot.innerHTML = footer;
    }
  }

  function initMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    if (!menuToggle || !nav) return;
    menuToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initRecipePage() {
    var searchInput = document.getElementById("recipeSearch");
    var searchBtn = document.getElementById("searchBtn");
    var results = document.getElementById("recipeResults");
    var selectedPanel = document.getElementById("selectedRecipePanel");
    if (!searchInput || !searchBtn || !results || !selectedPanel) return;

    var recipes = [
      { nome: "Bolinho de arroz com talos", categoria: "salgadas", ingredientes: ["arroz", "talos", "sobra de legumes"], descricao: "Aproveita arroz e legumes já cozidos.", passos: ["Misture arroz, talos picados e ovo.", "Acerte o sal e adicione farinha até dar liga.", "Modele e asse por 25 minutos."] },
      { nome: "Creme de cascas de abóbora", categoria: "sopas", ingredientes: ["abobora", "cascas", "cebola"], descricao: "Creme leve feito com cascas e temperos simples.", passos: ["Refogue cebola com cascas higienizadas.", "Adicione água e cozinhe até amaciar.", "Bata, ajuste temperos e sirva."] },
      { nome: "Torrada de pão amanhecido com pasta verde", categoria: "lanches", ingredientes: ["pao amanhecido", "talos", "salsinha"], descricao: "Lanche rápido com pão e folhas sobrando.", passos: ["Fatie e asse o pão amanhecido.", "Bata talos, salsinha, azeite e limão.", "Cubra as torradas e finalize com sementes."] },
      { nome: "Refogado de sobras da geladeira", categoria: "salgadas", ingredientes: ["sobras", "legumes", "arroz"], descricao: "Receita coringa para final de semana.", passos: ["Separe sobras de legumes e arroz.", "Refogue alho/cebola e adicione os ingredientes.", "Finalize com ervas e sirva quente."] },
      { nome: "Sopa de pão com tomate maduro", categoria: "sopas", ingredientes: ["pao amanhecido", "tomate", "sobras"], descricao: "Sopa encorpada para aproveitar pão e tomate maduros.", passos: ["Refogue alho e tomate.", "Adicione caldo e cubos de pão.", "Cozinhe até engrossar e finalize com ervas."] },
      { nome: "Panqueca de casca de banana", categoria: "lanches", ingredientes: ["casca de banana", "banana", "aveia"], descricao: "Panqueca doce para café da manhã sem desperdício.", passos: ["Bata casca higienizada com banana e aveia.", "Aqueça frigideira e despeje porções.", "Doure dos dois lados e sirva."] },
      { nome: "Arroz de forno com legumes", categoria: "salgadas", ingredientes: ["arroz", "legumes", "queijo"], descricao: "Reaproveite arroz pronto em um prato completo.", passos: ["Misture arroz cozido, legumes e molho.", "Transfira para refratário e cubra com queijo.", "Asse até gratinar."] }
    ];

    var activeCategory = "todas";
    var categoryButtons = Array.prototype.slice.call(document.querySelectorAll(".category-btn"));

    function render(list) {
      results.innerHTML = "";
      if (!list.length) {
        results.innerHTML = '<article class="card"><h3>Nenhuma receita encontrada</h3><p>Tente outro ingrediente ou categoria.</p></article>';
        selectedPanel.classList.add("auth-hidden");
        return;
      }
      list.forEach(function (recipe) {
        var card = document.createElement("article");
        card.className = "card recipe-card";
        card.innerHTML = "<h3>" + recipe.nome + "</h3><p>" + recipe.descricao + "</p><button class='btn' type='button'>Ver passo a passo</button>";
        card.querySelector("button").addEventListener("click", function () { selectRecipe(recipe); });
        results.appendChild(card);
      });
    }

    function selectRecipe(recipe) {
      document.getElementById("selectedRecipeTitle").textContent = recipe.nome;
      document.getElementById("selectedRecipeDescription").textContent = recipe.descricao;
      document.getElementById("selectedRecipeIngredients").innerHTML = recipe.ingredientes.map(function (i) { return "<li>" + i + "</li>"; }).join("");
      document.getElementById("selectedRecipeSteps").innerHTML = recipe.passos.map(function (i) { return "<li>" + i + "</li>"; }).join("");
      results.classList.add("hidden");
      selectedPanel.classList.remove("auth-hidden");
      selectedPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    var backBtn = document.getElementById("backToRecipesBtn");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        selectedPanel.classList.add("auth-hidden");
        results.classList.remove("hidden");
      });
    }

    function applyFilter() {
      var term = normalize(searchInput.value);
      var filtered = recipes.filter(function (recipe) {
        var byCategory = activeCategory === "todas" || recipe.categoria === activeCategory;
        var byTerm = !term || normalize(recipe.nome).indexOf(term) >= 0 || recipe.ingredientes.some(function (i) { return normalize(i).indexOf(term) >= 0; });
        return byCategory && byTerm;
      });
      selectedPanel.classList.add("auth-hidden");
      results.classList.remove("hidden");
      render(filtered);
    }

    searchBtn.addEventListener("click", applyFilter);
    searchInput.addEventListener("input", applyFilter);
    searchInput.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); applyFilter(); } });
    categoryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        categoryButtons.forEach(function (b) { b.classList.remove("active"); });
        button.classList.add("active");
        activeCategory = button.dataset.category || "todas";
        applyFilter();
      });
    });
    applyFilter();
  }

  function initStoragePage() {
    var input = document.getElementById("storageInput");
    var btn = document.getElementById("storageBtn");
    var output = document.getElementById("storageOutput");
    if (!input || !btn || !output) return;

    var base = {
      "folhas": {
        dica: "Guarde folhas secas em pote com papel-toalha, sem umidade.",
        correto: "5 a 7 dias",
        incorreto: "2 a 3 dias"
      },
      "folhas verdes": {
        dica: "Guarde folhas secas em pote com papel-toalha, sem umidade.",
        correto: "5 a 7 dias",
        incorreto: "2 a 3 dias"
      },
      "pao": {
        dica: "Fatie e congele em porções; descongele somente o necessário.",
        correto: "30 a 90 dias (congelado)",
        incorreto: "2 a 4 dias em temperatura ambiente"
      },
      "pao frances": {
        dica: "Congele logo após esfriar para manter textura.",
        correto: "30 dias (congelado)",
        incorreto: "1 a 2 dias"
      },
      "tomate": {
        dica: "Mantenha fora da geladeira até amadurecer; depois, refrigere.",
        correto: "5 a 7 dias",
        incorreto: "2 a 3 dias quando muito maduro em temperatura ambiente"
      },
      "tomates": {
        dica: "Mantenha fora da geladeira até amadurecer; depois, refrigere.",
        correto: "5 a 7 dias",
        incorreto: "2 a 3 dias quando muito maduro em temperatura ambiente"
      },
      "legumes": {
        dica: "Armazene em gaveta ventilada, separados por tipo e umidade.",
        correto: "7 a 14 dias (depende do legume)",
        incorreto: "3 a 6 dias"
      }
    };

    btn.addEventListener("click", function () {
      var food = normalize(input.value);
      if (!food) {
        output.textContent = "Digite um alimento para receber as dicas.";
        return;
      }
      var info = base[food];
      if (!info) {
        output.innerHTML =
          "<strong>Dica de armazenamento:</strong> use recipiente hermético, etiqueta de data e método PEPS." +
          "<br /><strong>Duração média (armazenado corretamente):</strong> varia entre 4 e 10 dias." +
          "<br /><strong>Duração média (armazenado de outra forma):</strong> 1 a 4 dias.";
        return;
      }
      output.innerHTML =
        "<strong>Dica de armazenamento:</strong> " + info.dica +
        "<br /><strong>Duração média (armazenado corretamente):</strong> " + info.correto +
        "<br /><strong>Duração média (armazenado de outra forma):</strong> " + info.incorreto + ".";
    });
  }

  function initContactForm() {
    var form = document.getElementById("contactForm");
    var feedback = document.getElementById("formFeedback");
    if (!form || !feedback) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nome = form.nome.value.trim();
      var email = form.email.value.trim();
      var mensagem = form.mensagem.value.trim();
      if (!nome || !email || !mensagem) {
        feedback.textContent = "Preencha todos os campos.";
        return;
      }
      feedback.textContent = "Mensagem enviada com sucesso!";
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadPartials().then(function () {
      initRecipePage();
      initStoragePage();
      initContactForm();
    });
  });
})();
