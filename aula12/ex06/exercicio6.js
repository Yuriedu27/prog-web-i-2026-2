const luzes = document.querySelectorAll(".luz");
let indice = 0;

document.querySelector("#proximo").addEventListener("click", function () {
    luzes.forEach(function (luz) {
        luz.classList.remove("acesa");
    });
    indice = (indice + 1) % luzes.length;
    luzes[indice].classList.add("acesa");
});