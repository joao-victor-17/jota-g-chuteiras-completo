const mostrarFeedbackLogin = (mensagem, tipo) => {
  const box = document.getElementById('loginFeedback');
  if (!box) return;
  box.className = `feedback-msg ${tipo}`;
  box.textContent = mensagem;
};

const validarLogin = () => {
  const emailDigitado = document.getElementById('inputLogin').value.trim().toLowerCase();
  const senhaDigitada = document.getElementById('inputSenha').value;

  if (!emailDigitado || !senhaDigitada) {
    mostrarFeedbackLogin('Preencha e-mail e senha para entrar.', 'erro');
    return;
  }

  const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios') || '[]');
  const usuarioEncontrado = usuariosSalvos.find(
    (user) => (user.email || '').trim().toLowerCase() === emailDigitado && user.senha === senhaDigitada
  );

  if (usuarioEncontrado) {
    localStorage.setItem(
      'jotag_usuario_logado',
      JSON.stringify({ nome: usuarioEncontrado.nome, email: usuarioEncontrado.email })
    );
    mostrarFeedbackLogin(`Bem-vindo, ${usuarioEncontrado.nome}! Redirecionando para a loja...`, 'sucesso');
    setTimeout(() => {
      window.location.href = '../index.html';
    }, 800);
  } else {
    mostrarFeedbackLogin('E-mail ou senha incorretos.', 'erro');
  }
};
