const API_BASE_URL = 'https://esteticacare-1.onrender.com';
async function apiRequest(path, method, body) {
  const res = await fetch(API_BASE_URL + path, { method: method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error('Erro no servidor');
  return res.json().catch(() => ({}));
}function mostrarMensagem() {
  document.getElementById("agendamento").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("formAgendamento").addEventListener("submit", async function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone")?.value || "";
  const procedimento = document.getElementById("procedimento")?.value || "";
  const data = document.getElementById("data")?.value || "";

  const mensagemEl = document.getElementById("mensagem");
  mensagemEl.textContent = "Enviando...";

  try {
    if (typeof API_BASE_URL !== 'undefined') {
      await apiRequest('/api/agendamentos', 'POST', { nome, telefone, procedimento, data });
    }
    mensagemEl.textContent = nome + ", seu agendamento foi registrado com sucesso!";
    mensagemEl.style.color = "green";
    this.reset();
  } catch (error) {
    mensagemEl.textContent = "Erro ao agendar: " + error.message;
    mensagemEl.style.color = "orange";
  }
});
