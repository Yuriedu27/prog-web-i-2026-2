const campo = document.querySelector("#tarefa");
const lista = document.querySelector("#lista");
const aviso = document.querySelector("#aviso");

document.querySelector("#adicionar").addEventListener("click", function () {
    if (campo.value.trim() === "") {
        aviso.textContent = "Digite uma tarefa!";
        return;
    }
    const novoItem = document.createElement("li");
    novoItem.textContent = campo.value;
    lista.appendChild(novoItem);
    campo.value = "";
    aviso.textContent = "";
});