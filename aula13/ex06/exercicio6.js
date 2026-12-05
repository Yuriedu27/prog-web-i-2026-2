const precos = [25.90, 48.00, 13.50, 99.90, 7.80];

const novosPrecos = precos.map(function (preco) {
    return preco * 1.15;
});

console.log("Preços antigos:", precos);
console.log("Preços reajustados:", novosPrecos);