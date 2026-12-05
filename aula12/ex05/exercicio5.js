const numero = document.querySelector("#numero");
const resultado = document.querySelector("#resultado");

document.querySelector("#verificar").addEventListener("click", function () {
    if (numero.value === "") {
        resultado.textContent = "Digite um número primeiro.";
    } else if (Number(numero.value) % 2 === 0) {
        resultado.textContent = "Número par";
    } else {
        resultado.textContent = "Número ímpar";
    }
});