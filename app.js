const input = document.getElementById("inputTarefa");
const btnAdd = document.getElementById("btnAdd");
const lista = document.getElementById("listaTarefas");

btnAdd.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
    const texto = input.value.trim();

    if (texto === "") return;

    const li = document.createElement("li");
    li.className = "item";

    li.innerHTML = `
        <span>${texto}</span>
        <button class="btn-remover">Remover</button>
    `;

    li.querySelector(".btn-remover").addEventListener("click", () => {
        li.remove();
    });

    lista.appendChild(li);
    input.value = "";
}
