const catalogo = [
    { nome: "Milho", ativo: true },
    { nome: "Soja", ativo: false },
    { nome: "Café", ativo: true },
    { nome: "Trigo", ativo: false }
];

const produtosAtivos = catalogo
    .filter(item => item.ativo === true)
    .map(item => item.nome.toUpperCase());

console.log(produtosAtivos);