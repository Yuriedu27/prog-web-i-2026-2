let segundos = 0;
let intervalo = null;
const tempo = document.querySelector("#tempo");

function atualizarTempo() {
    const minutos = Math.floor(segundos / 60);
    const resto = segundos % 60;
    tempo.textContent = String(minutos).padStart(2, "0") + ":" +
        String(resto).padStart(2, "0");
}

document.querySelector("#iniciar").addEventListener("click", function () {
    if (intervalo === null) {
        intervalo = setInterval(function () {
            segundos++;
            atualizarTempo();
        }, 1000);
    }
});
document.querySelector("#pausar").addEventListener("click", function () {
    clearInterval(intervalo);
    intervalo = null;
});
document.querySelector("#zerar").addEventListener("click", function () {
    clearInterval(intervalo);
    intervalo = null;
    segundos = 0;
    atualizarTempo();
});