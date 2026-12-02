
  const formCadastro = document.getElementById("formCadastro");
const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const mensagem = document.getElementById("mensagem");

formCadastro.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const nomeDigitado = inputNome.value.trim();
  const emailDigitado = inputEmail.value.trim();

  if (nomeDigitado === "" || emailDigitado === "") {
    mensagem.textContent = "Por favor, preencha nome e e-mail.";
    return;
  }
  mensagem.textContent = `parabéns, você foi cadastrado, ${nomeDigitado}!`;
  formCadastro.reset(); 
})
