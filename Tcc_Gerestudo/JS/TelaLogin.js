const senhaInput = document.getElementById("senha");
const toggleSenha = document.getElementById("toggleSenha");
const form = document.getElementById("loginForm");
const btn = document.getElementById("btnLogin");
const inputs = form.querySelectorAll("input");
const themeToggle = document.getElementById("themeToggle");
const logo = document.getElementById("logocmp");

// Mostrar / esconder senha
toggleSenha.addEventListener("click", () => {
  senhaInput.type =
    senhaInput.type === "password" ? "text" : "password";
});

// Alternar tema
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const darkMode = document.body.classList.contains("dark");

  themeToggle.textContent = darkMode ? "☀️" : "🌙";

  logo.src = darkMode
    ? "../Imagens/logocompletaclara.png"
    : "../Imagens/logocompletasemfundo.png";

  localStorage.setItem("theme", darkMode ? "dark" : "light");
});

// Carregar tema salvo
window.onload = () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
    logo.src = "../Imagens/logocompletaclara.png";
  } else {
    themeToggle.textContent = "🌙";
    logo.src = "../Imagens/logocompletasemfundo.png";
  }
};

// Ativar botão quando preencher tudo
inputs.forEach(input => {
  input.addEventListener("input", () => {
    const allFilled = [...inputs].every(
      input => input.value.trim() !== ""
    );

    btn.disabled = !allFilled;
    btn.classList.toggle("active", allFilled);
  });
});

// Submit REAL
form.addEventListener("submit", () => {
  btn.disabled = true;
});
const parametros = new URLSearchParams(window.location.search);

if (parametros.get("erro") === "1") {

  const mensagem = document.getElementById("mensagemErro");

  mensagem.textContent = "E-mail ou senha incorretos.";
  mensagem.style.display = "block";

}
inputs.forEach(input => {
  input.addEventListener("input", () => {
    document.getElementById("mensagemErro").style.display = "none";
  });
});