function renderizarLista(array, seletorUl) {
    const lista = document.querySelector(seletorUl);
    lista.innerHTML = "";

    array.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });
}

const frutas = ["Maçã", "Banana", "Uva"];
const animais = ["Cachorro", "Gato", "Leão"];

renderizarLista(frutas, "#listaFrutas");
renderizarLista(animais, "#listaAnimais");
