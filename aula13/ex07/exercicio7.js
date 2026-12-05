const estoque = [
    { nome: "Milho", qtd: 50 },
    { nome: "Soja", qtd: 0 },
    { nome: "Café", qtd: 12 },
    { nome: "Feijão", qtd: 0 },
    { nome: "Arroz", qtd: 30 }
];

const disponiveis = estoque.filter(function (item) {
    return item.qtd > 0;
});

console.log(disponiveis);