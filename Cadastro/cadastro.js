const mostrarFeedbackCadastro = (mensagem, tipo) => {
  const box = document.getElementById('cadastroFeedback');
  if (!box) return;
  box.className = `feedback-msg ${tipo}`;
  box.textContent = mensagem;
};

const cadastrarUsuario = () => {
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const senha = document.getElementById('senha').value;
  const confirmar = document.getElementById('confirmar-senha').value;

  if (!nome || !email) {
    mostrarFeedbackCadastro('Preencha nome e e-mail corretamente.', 'erro');
    return;
  }

  if (senha !== confirmar) {
    mostrarFeedbackCadastro('As senhas não coincidem.', 'erro');
    return;
  }

  const listaRecuperada = JSON.parse(localStorage.getItem('usuarios') || '[]');
  const jaExiste = listaRecuperada.some((u) => (u.email || '').toLowerCase() === email);

  if (jaExiste) {
    mostrarFeedbackCadastro('Este e-mail já está cadastrado. Faça login.', 'erro');
    return;
  }

  const novaLista = [
    ...listaRecuperada,
    {
      nome,
      email,
      senha,
      rg: document.getElementById('rg').value.trim(),
      cpf: document.getElementById('cpf').value.trim(),
      nascimento: document.getElementById('data-nascimento').value,
      rua: document.getElementById('rua').value.trim(),
      numero: document.getElementById('numero').value.trim(),
      bairro: document.getElementById('bairro').value.trim(),
      cidade: document.getElementById('cidade').value.trim(),
      estado: document.getElementById('estado').value.trim(),
      cep: document.getElementById('cep').value.trim(),
      pais: document.getElementById('pais').value.trim()
    }
  ];

  localStorage.setItem('usuarios', JSON.stringify(novaLista));
  mostrarFeedbackCadastro('Cadastro realizado com sucesso! Redirecionando para o login...', 'sucesso');
  setTimeout(() => {
    window.location.href = '../login/login.html';
  }, 1000);
};
