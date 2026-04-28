(function () {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();

    if (!nome || !email || !mensagem) {
      feedback.textContent = "Preencha todos os campos.";
      feedback.style.color = "#b91c1c";
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      feedback.textContent = "Digite um e-mail válido.";
      feedback.style.color = "#b91c1c";
      return;
    }

    feedback.textContent = "Mensagem enviada com sucesso!";
    feedback.style.color = "#166534";
    form.reset();
  });
})();