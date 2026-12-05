const texto = document.querySelector("#texto");
document.querySelector("#botao").addEventListener("click", function () {
    texto.classList.toggle("oculto");
});