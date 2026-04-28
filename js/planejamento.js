(function () {
  const plannerForm = document.getElementById("plannerForm");
  const plannerOutput = document.getElementById("plannerOutput");

  if (!plannerForm || !plannerOutput) return;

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
