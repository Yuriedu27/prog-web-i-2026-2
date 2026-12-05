let contador = 0;
const texto = document.querySelector("#contador");

document.querySelector("#adicionar").addEventListener("click", function () {
    contador++;
    texto.textContent = "Cliques: " + contador;
});
document.querySelector("#zerar").addEventListener("click", function () {
    contador = 0;
    texto.textContent = "Cliques: " + contador;
});