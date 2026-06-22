const themeToggle = document.getElementById("themeToggle");
const logo = document.getElementById("logocmp");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const darkMode = document.body.classList.contains("dark");

  themeToggle.textContent = darkMode ? "☀️" : "🌙";

  logo.src = darkMode
    ? "logocompletaclara.png"
    : "logocompletasemfundo.png";

  localStorage.setItem("theme", darkMode ? "dark" : "light");
});

window.onload = () => {
  const savedTheme = localStorage.getItem("theme");

  if(savedTheme === "dark"){
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
    logo.src = "../Imagens/logocompletaclara.png";
  }
};