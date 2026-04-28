(function () {
  const authArea = document.getElementById("authArea");
  const plannerArea = document.getElementById("plannerArea");
  const authFeedback = document.getElementById("authFeedback");
  const welcomeUser = document.getElementById("welcomeUser");
  const showLogin = document.getElementById("showLogin");
  const showRegister = document.getElementById("showRegister");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const logoutBtn = document.getElementById("logoutBtn");
  const plannerForm = document.getElementById("plannerForm");
  const plannerOutput = document.getElementById("plannerOutput");

  if (!plannerForm || !plannerOutput || !authArea || !plannerArea) return;

  function setAuthMessage(message, color) {
    if (!authFeedback) return;
    authFeedback.textContent = message;
    authFeedback.style.color = color;
  }

  function showPlanner(user) {
    authArea.classList.add("auth-hidden");
    plannerArea.classList.remove("auth-hidden");
    if (welcomeUser) {
      welcomeUser.textContent =
        "Olá, " + user.email + " (" + (user.perfil === "empresa" ? "Empresa" : "Pessoa Física") + ")";
    }
    const perfilField = document.getElementById("perfil");
    if (perfilField) perfilField.value = user.perfil || "";
  }

  function showAuth() {
    plannerArea.classList.add("auth-hidden");
    authArea.classList.remove("auth-hidden");
  }

  function getUsers() {
    return JSON.parse(localStorage.getItem("gp_users") || "[]");
  }

  function setUsers(users) {
    localStorage.setItem("gp_users", JSON.stringify(users));
  }

  function setSession(user) {
    localStorage.setItem("gp_session", JSON.stringify(user));
  }

  function getSession() {
    return JSON.parse(localStorage.getItem("gp_session") || "null");
  }

  const currentUser = getSession();
  if (currentUser) showPlanner(currentUser);

  if (showLogin && showRegister && loginForm && registerForm) {
    showLogin.addEventListener("click", function () {
      loginForm.classList.remove("auth-hidden");
      registerForm.classList.add("auth-hidden");
    });
    showRegister.addEventListener("click", function () {
      registerForm.classList.remove("auth-hidden");
      loginForm.classList.add("auth-hidden");
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const perfil = document.getElementById("registerPerfil").value;
      const email = document.getElementById("registerEmail").value.trim().toLowerCase();
      const senha = document.getElementById("registerSenha").value;
      if (!perfil || !email || !senha) return setAuthMessage("Preencha todos os campos do cadastro.", "#b91c1c");

      const users = getUsers();
      if (users.some(function (user) { return user.email === email; })) {
        return setAuthMessage("Este email já está cadastrado.", "#b91c1c");
      }

      const newUser = { perfil: perfil, email: email, senha: senha };
      users.push(newUser);
      setUsers(users);
      setSession(newUser);
      setAuthMessage("Cadastro realizado com sucesso.", "#166534");
      showPlanner(newUser);
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const senha = document.getElementById("loginSenha").value;
      const user = getUsers().find(function (item) {
        return item.email === email && item.senha === senha;
      });
      if (!user) return setAuthMessage("Email ou senha inválidos.", "#b91c1c");
      setSession(user);
      setAuthMessage("Login realizado com sucesso.", "#166534");
      showPlanner(user);
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("gp_session");
      showAuth();
      plannerOutput.innerHTML = "";
    });
  }

  const validadeBase = {
    tomate: 5,
    banana: 4,
    alface: 3,
    arroz: 180,
    feijao: 120,
    pao: 3,
    cenoura: 12,
    leite: 5,
  };

  const receitasRapidas = {
    tomate: "Molho caseiro com tomate maduro",
    banana: "Bolo de banana com casca",
    alface: "Refogado de folhas verdes",
    pao: "Pudim de pão amanhecido",
  };

  function semAcento(valor) {
    return valor
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function gerarLista(pessoas, frequencia) {
    const fator = frequencia === "quinzenal" ? 2 : 1;
    return [
      "Arroz: " + Math.ceil(1 * pessoas * fator) + " kg",
      "Feijão: " + Math.ceil(0.5 * pessoas * fator) + " kg",
      "Legumes variados: " + Math.ceil(2 * pessoas * fator) + " kg",
      "Frutas: " + Math.ceil(1.5 * pessoas * fator) + " kg",
      "Folhas: " + Math.ceil(1 * pessoas * fator) + " maços",
    ];
  }

  plannerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const perfil = document.getElementById("perfil").value;
    const pessoas = Number(document.getElementById("pessoas").value);
    const habitos = document.getElementById("habitos").value;
    const frequencia = document.getElementById("frequencia").value;
    const estoque = document
      .getElementById("estoque")
      .value.split(",")
      .map(function (item) {
        return semAcento(item.trim());
      })
      .filter(Boolean);

    if (!perfil || !pessoas || !habitos || !frequencia) {
      plannerOutput.innerHTML = "<p>Preencha todos os campos obrigatórios.</p>";
      return;
    }

    const lista = gerarLista(pessoas, frequencia);
    const alertas = estoque
      .map(function (item) {
        return { item: item, dias: validadeBase[item] };
      })
      .filter(function (item) {
        return item.dias && item.dias <= 5;
      });

    const receitas = alertas
      .map(function (item) {
        return receitasRapidas[item.item];
      })
      .filter(Boolean);

    const substituicoes =
      habitos === "onivoro"
        ? "<li>Carne bovina -> leguminosas 2x por semana para reduzir impacto ambiental.</li>"
        : "<li>Prefira produtos locais e da estação para reduzir emissões de transporte.</li>";

    plannerOutput.innerHTML =
      "<h3>Resultado do planejamento</h3>" +
      "<p><strong>Perfil:</strong> " + (perfil === "empresa" ? "Empresa" : "Pessoa Física") + "</p>" +
      "<h4>Lista de compras inteligente</h4>" +
      "<ul>" + lista.map(function (item) { return "<li>" + item + "</li>"; }).join("") + "</ul>" +
      "<h4>Substituições sustentáveis</h4><ul>" + substituicoes + "</ul>" +
      "<h4>Alertas de validade</h4>" +
      (alertas.length
        ? "<ul>" + alertas.map(function (item) { return "<li>" + item.item + " pode vencer em " + item.dias + " dias.</li>"; }).join("") + "</ul>"
        : "<p>Nenhum item próximo do vencimento informado.</p>") +
      "<h4>Sugestões de receitas com itens próximos de vencer</h4>" +
      (receitas.length
        ? "<ul>" + receitas.map(function (item) { return "<li>" + item + "</li>"; }).join("") + "</ul>"
        : "<p>Sem sugestões com base no estoque informado.</p>") +
      "<h4>Dicas de armazenamento personalizadas</h4>" +
      "<ul><li>Use o método PEPS: primeiro que entra, primeiro que sai.</li><li>Congele porções prontas para evitar descarte.</li><li>Identifique recipientes com data de abertura.</li></ul>";
  });
})();
