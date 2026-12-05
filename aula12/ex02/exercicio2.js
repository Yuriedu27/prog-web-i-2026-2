const num1 = document.querySelector("#num1");
const num2 = document.querySelector("#num2");
const resultado = document.querySelector("#resultado");

document.querySelector("#somar").addEventListener("click", function () {
    resultado.textContent = Number(num1.value) + Number(num2.value);
});
document.querySelector("#subtrair").addEventListener("click", function () {
    resultado.textContent = Number(num1.value) - Number(num2.value);
});
document.querySelector("#multiplicar").addEventListener("click", function () {
    resultado.textContent = Number(num1.value) * Number(num2.value);
});
document.querySelector("#dividir").addEventListener("click", function () {
    if (Number(num2.value) === 0) {
        resultado.textContent = "Erro: divisão por zero!";
    } else {
        resultado.textContent = Number(num1.value) / Number(num2.value);
    }
});