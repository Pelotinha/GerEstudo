// ====================
// MODO CLARO / ESCURO
// ====================

const themeToggle = document.getElementById("themeToggle");

// Recupera o tema salvo
const temaSalvo = localStorage.getItem("tema");

// Aplica o tema salvo ao carregar a página
if (temaSalvo === "claro") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙";
} else {
    themeToggle.textContent = "☀️";
}

// Evento do botão
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("tema", "claro");
        themeToggle.textContent = "🌙";

    } else {

        localStorage.setItem("tema", "escuro");
        themeToggle.textContent = "☀️";

    }

});


// ====================
// CRIAR ROTINA
// ====================

const botao = document.getElementById("adicionar");
const lista = document.getElementById("listaRotina");

botao.addEventListener("click", () => {

    const materia = document.getElementById("materia").value;
    const dia = document.getElementById("dia").value;
    const inicio = document.getElementById("inicio").value;
    const fim = document.getElementById("fim").value;
    const objetivo = document.getElementById("objetivo").value;

    if (
        materia === "" ||
        dia === "Selecione o dia" ||
        inicio === "" ||
        fim === ""
    ) {
        alert("Preencha todos os campos obrigatórios.");
        return;
    }

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <div class="info">

            <h3>${materia}</h3>

            <p>
                ${dia} • ${inicio} - ${fim}
            </p>

            <p>${objetivo}</p>

        </div>

        <button class="remover">Remover</button>
    `;

    card.querySelector(".remover").addEventListener("click", () => {
        card.remove();
    });

    lista.appendChild(card);

    // Limpa os campos
    document.getElementById("materia").value = "";
    document.getElementById("dia").selectedIndex = 0;
    document.getElementById("inicio").value = "";
    document.getElementById("fim").value = "";
    document.getElementById("objetivo").value = "";
});